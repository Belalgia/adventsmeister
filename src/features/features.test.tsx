import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { installCopyProtection } from '../app/copyProtection.ts';
import { emptyDoorProgress, emptyProgress, type DoorProgress } from '../core/storage/progressSchema.ts';
import type { ChallengeDefinition, ChallengeProps, DoorDefinition } from '../domain/types.ts';
import { isSoundEnabled, setSoundEnabled } from '../services/sound/soundSettings.ts';
import type { ProgressApi } from '../state/useProgress.ts';
import { createTestVault, TEST_PAYLOAD, TEST_USER_CODE } from '../test/testVault.ts';
import { AccessScreen } from './access/AccessScreen.tsx';
import { CalendarScreen } from './calendar/CalendarScreen.tsx';
import { DoorTile } from './calendar/DoorTile.tsx';
import { ChallengeScreen } from './challenge/ChallengeScreen.tsx';
import { DoorScreen } from './door/DoorScreen.tsx';

function fakeProgress(overrides: Partial<ProgressApi> = {}, door = emptyDoorProgress()): ProgressApi {
  return {
    state: emptyProgress(),
    door: () => door,
    solveKey: vi.fn(),
    solveChallenge: vi.fn(),
    failChallenge: vi.fn(),
    saveCheckpoint: vi.fn(),
    saveFinaleNotes: vi.fn(),
    reset: vi.fn(),
    ...overrides,
  };
}

describe('AccessScreen', () => {
  it('shows an error for a wrong code and unlocks with the right one', async () => {
    const vault = await createTestVault();
    const onUnlocked = vi.fn();
    render(<AccessScreen vault={vault} onUnlocked={onUnlocked} />);
    const input = screen.getByLabelText('Zugangscode');

    await userEvent.type(input, '0000');
    await userEvent.click(screen.getByRole('button', { name: 'Öffnen' }));
    expect(await screen.findByText('Der Code passt nicht.')).toBeInTheDocument();
    expect(onUnlocked).not.toHaveBeenCalled();

    await userEvent.clear(input);
    await userEvent.type(input, TEST_USER_CODE);
    await userEvent.click(screen.getByRole('button', { name: 'Öffnen' }));
    await waitFor(() => expect(onUnlocked).toHaveBeenCalledWith({ role: 'user', payload: TEST_PAYLOAD }), {
      timeout: 3000,
    });
  });
});

describe('DoorTile', () => {
  it('does not open a locked door', async () => {
    const onOpen = vi.fn();
    render(<DoorTile number={5} state="locked" onOpen={onOpen} />);
    await userEvent.click(screen.getByRole('button', { name: 'Tür 5, noch verschlossen' }));
    expect(onOpen).not.toHaveBeenCalled();
  });

  it('opens a reachable door and reports its position', async () => {
    const onOpen = vi.fn();
    render(<DoorTile number={3} state="today" onOpen={onOpen} />);
    await userEvent.click(screen.getByRole('button', { name: 'Tür 3, heute' }));
    expect(onOpen).toHaveBeenCalledWith(3, expect.any(Object));
  });
});

const TEST_DOOR: DoorDefinition = {
  number: 1,
  entryKey: { kind: 'text', prompt: '21, 34, 55, 89, ?', acceptedAnswers: ['144'], inputMode: 'numeric' },
  challengeId: 'memory',
  reward: { kind: 'fragment', labels: ['Z4'], text: 'Z4: 1 1' },
};

const SESSION = { role: 'user' as const, payload: TEST_PAYLOAD };
const CONTEXT = { recipientName: TEST_PAYLOAD.recipientName, padlockCode: TEST_PAYLOAD.padlockCode };

describe('DoorScreen', () => {
  it('keeps the door closed on a wrong key and opens it on the right one', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const progress = fakeProgress();
    render(<DoorScreen door={TEST_DOOR} session={SESSION} progress={progress} origin={null} onBack={vi.fn()} />);
    const input = screen.getByLabelText('Dein Schlüssel');

    fireEvent.change(input, { target: { value: '12' } });
    fireEvent.click(screen.getByRole('button', { name: 'Aufschließen' }));
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(progress.solveKey).not.toHaveBeenCalled();

    fireEvent.change(input, { target: { value: '144' } });
    fireEvent.click(screen.getByRole('button', { name: 'Aufschließen' }));
    await act(async () => {
      vi.advanceTimersByTime(2000);
    });
    expect(progress.solveKey).toHaveBeenCalledWith(1);
    vi.useRealTimers();
  });

  it('shows only the kept result for a solved door', () => {
    const progress = fakeProgress({}, { keySolved: true, challengeSolved: true, lastFailedAt: null, checkpoint: 0 });
    render(<DoorScreen door={TEST_DOOR} session={SESSION} progress={progress} origin={null} onBack={vi.fn()} />);
    expect(screen.getByText('Z4: 1 1')).toBeInTheDocument();
    expect(screen.queryByLabelText('Dein Schlüssel')).not.toBeInTheDocument();
  });

  it('shows the golden letters behind a solved door 24, never the digits', () => {
    const progress = fakeProgress({}, { keySolved: true, challengeSolved: true, lastFailedAt: null, checkpoint: 0 });
    const door: DoorDefinition = { ...TEST_DOOR, number: 24, challengeId: 'adventure', reward: { kind: 'padlockCode' } };
    render(<DoorScreen door={door} session={SESSION} progress={progress} origin={null} onBack={vi.fn()} />);
    // 4711 becomes D G A A (1 = A, 2 = B, …); the digits themselves never appear.
    expect(screen.getByText('DGAA')).toBeInTheDocument();
    expect(screen.queryByText(TEST_PAYLOAD.padlockCode)).not.toBeInTheDocument();
  });
});

function FakeGame({ onSolved, onFailed }: ChallengeProps) {
  return (
    <div>
      <button type="button" onClick={onSolved}>
        win
      </button>
      <button
        type="button"
        onClick={() => {
          onFailed();
          onFailed();
        }}
      >
        lose
      </button>
    </div>
  );
}

const RULED_CHALLENGE: ChallengeDefinition = {
  id: 'fake',
  title: 'Testspiel',
  howTo: 'So geht es.',
  rule: 'Nur ein Fehler.',
  Component: FakeGame,
};

describe('ChallengeScreen', () => {
  it('asks to confirm the rule before the game starts', async () => {
    const progress = fakeProgress({}, { keySolved: true, challengeSolved: false, lastFailedAt: null, checkpoint: 0 });
    render(
      <ChallengeScreen
        doorNumber={2}
        challenge={RULED_CHALLENGE}
        role="user"
        progress={progress}
        reward={{ isPadlockCode: false, value: 'S7: 1 3 4' }}
        context={CONTEXT}
        onBack={vi.fn()}
      />,
    );
    expect(screen.queryByRole('button', { name: 'win' })).not.toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Verstanden, los geht’s' }));
    await userEvent.click(screen.getByRole('button', { name: 'win' }));
    expect(progress.solveChallenge).toHaveBeenCalledTimes(1);
    expect(screen.getByText('S7: 1 3 4')).toBeInTheDocument();
  });

  it('records a failure once and shows the cooldown afterwards', async () => {
    const progress = fakeProgress({}, { keySolved: true, challengeSolved: false, lastFailedAt: null, checkpoint: 0 });
    const { rerender } = render(
      <ChallengeScreen
        doorNumber={2}
        challenge={RULED_CHALLENGE}
        role="user"
        progress={progress}
        reward={{ isPadlockCode: false, value: 'x' }}
        context={CONTEXT}
        onBack={vi.fn()}
      />,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Verstanden, los geht’s' }));
    await userEvent.click(screen.getByRole('button', { name: 'lose' }));
    expect(progress.failChallenge).toHaveBeenCalledTimes(1);
    expect(screen.getByText('Leider nicht')).toBeInTheDocument();

    const cooling = fakeProgress({}, { keySolved: true, challengeSolved: false, lastFailedAt: Date.now(), checkpoint: 0 });
    rerender(
      <ChallengeScreen
        key="again"
        doorNumber={2}
        challenge={RULED_CHALLENGE}
        role="user"
        progress={cooling}
        reward={{ isPadlockCode: false, value: 'x' }}
        context={CONTEXT}
        onBack={vi.fn()}
      />,
    );
    expect(screen.getByText('Der letzte Versuch hat nicht geklappt.')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'win' })).not.toBeInTheDocument();
  });
});

describe('copy protection', () => {
  it('blocks the context menu except on selectable elements', () => {
    const remove = installCopyProtection();
    document.body.innerHTML = '<p id="plain">text</p><span id="fragment" class="selectable">Z1: 5</span>';
    const blocked = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    document.getElementById('plain')?.dispatchEvent(blocked);
    expect(blocked.defaultPrevented).toBe(true);

    const allowed = new MouseEvent('contextmenu', { bubbles: true, cancelable: true });
    document.getElementById('fragment')?.dispatchEvent(allowed);
    expect(allowed.defaultPrevented).toBe(false);
    remove();
  });
});

describe('DoorScreen with real progress', () => {
  it('keeps the reward dialog open after the challenge is won', async () => {
    const { useProgress } = await import('../state/useProgress.ts');
    const data = new Map<string, string>([
      [
        'adventsmeister:progress:user',
        JSON.stringify({
          // A save from the first version: proves the migration keeps the progress.
          schemaVersion: 1,
          doors: { 'door-19': { keySolved: true, challengeSolved: false, lastFailedAt: null } },
          finaleNotes: { cells: [], clues: {} },
        }),
      ],
    ]);
    const storage = { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => data.set(key, value) };
    const door: DoorDefinition = {
      ...TEST_DOOR,
      number: 19,
      challengeId: 'circuit',
      reward: { kind: 'fragment', labels: ['Z11'], text: 'Z11: 11' },
    };

    function Harness() {
      const progress = useProgress('user', storage);
      return <DoorScreen door={door} session={SESSION} progress={progress} origin={null} onBack={vi.fn()} />;
    }

    render(<Harness />);
    await userEvent.click(screen.getByRole('button', { name: 'Verstanden, los geht’s' }));
    for (const name of ['A', 'C', 'D', 'E']) {
      await userEvent.click(screen.getByRole('button', { name: `Schalter ${name}` }));
    }
    await userEvent.click(screen.getByRole('button', { name: /Strom einschalten/ }));
    expect(await screen.findByText('Geschafft!', {}, { timeout: 2000 })).toBeInTheDocument();
    expect(screen.getByText('Z11: 11')).toBeInTheDocument();
    expect(JSON.parse(data.get('adventsmeister:progress:user') ?? '{}').doors['door-19'].challengeSolved).toBe(true);
  });
});

describe('door 24 adventure', () => {
  const adventureProps = {
    onSolved: vi.fn(),
    onFailed: vi.fn(),
    onCheckpoint: vi.fn(),
    context: { recipientName: 'Anna', padlockCode: '7125' },
  };

  it('shows the letters of finished acts and continues at the next act', async () => {
    const { AdventureChallenge } = await import('../challenges/adventure/AdventureChallenge.tsx');
    // 2 + 3 games solved: acts 1 and 2 are done.
    render(<AdventureChallenge {...adventureProps} checkpoint={5} />);
    expect(screen.getByLabelText('Goldene Buchstaben: G A ? ?')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Weiter: Die Werkstatt' })).toBeInTheDocument();
  });

  it('continues a half-finished act at the explanation of the next game', async () => {
    const { AdventureChallenge } = await import('../challenges/adventure/AdventureChallenge.tsx');
    render(<AdventureChallenge {...adventureProps} checkpoint={1} />);
    await userEvent.click(screen.getByRole('button', { name: 'Weiter: Die Befreiung' }));
    expect(screen.getByText(/ordentliche Reihe durch/)).toBeInTheDocument();
  });

  it('starts the story and talks to the player by name', async () => {
    const { AdventureChallenge } = await import('../challenges/adventure/AdventureChallenge.tsx');
    render(<AdventureChallenge {...adventureProps} checkpoint={0} />);
    await userEvent.click(screen.getByRole('button', { name: 'Das Abenteuer beginnt' }));
    await userEvent.click(screen.getByRole('button', { name: 'Weiter' }));
    expect(screen.getByText(/^Anna! Endlich!/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Was ist passiert?' }));
    expect(screen.getByText(/Graf Griesgram hat heute Nacht/)).toBeInTheDocument();
  });
});

describe('door 24 nonogram', () => {
  it('names rows and columns only and leaves the clues to the player', async () => {
    const { NonogramKey } = await import('./door/entryKeys/NonogramKey.tsx');
    render(
      <NonogramKey
        entryKey={{ kind: 'nonogram', prompt: 'Das große Bild', rowCount: 20, columnCount: 20, acceptedAnswers: ['Weihnachtsbaum'] }}
        notes={{ cells: [] }}
        onNotesChange={vi.fn()}
        onCorrect={vi.fn()}
        onWrong={vi.fn()}
        locked={false}
      />,
    );
    expect(screen.getByText('Z20')).toBeInTheDocument();
    expect(screen.getByText('S20')).toBeInTheDocument();
    expect(screen.queryByText('2 4 2')).not.toBeInTheDocument();
    expect(screen.queryAllByRole('textbox')).toHaveLength(1);
  });
});

describe('celebration after door 24', () => {
  const finishedDoor: DoorProgress = { keySolved: true, challengeSolved: true, lastFailedAt: null, checkpoint: 12 };

  beforeEach(() => {
    // jsdom has no layout: give the calendar the size of a phone screen and every door the size of a door.
    vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function rect(this: Element) {
      const isLayer = this.classList.contains('finale-cast');
      const width = isLayer ? 390 : 80;
      const height = isLayer ? 844 : 100;
      return { x: 0, y: 0, left: 0, top: 0, width, height, right: width, bottom: height, toJSON: () => ({}) } as DOMRect;
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  function renderCalendar(door = finishedDoor) {
    render(
      <CalendarScreen
        recipientName="Anna"
        giftLocation="im Keller"
        role="user"
        now={new Date(2026, 11, 24, 12)}
        progress={fakeProgress({}, door)}
        onOpenDoor={vi.fn()}
      />,
    );
  }

  it('shows nobody before door 24 is solved', () => {
    renderCalendar(emptyDoorProgress());
    expect(screen.queryByRole('button', { name: /Der Weihnachtsmann/ })).toBeNull();
  });

  it('brings everybody to the calendar, greets by name and lets Santa tell where the gift is', async () => {
    const user = userEvent.setup();
    renderCalendar();
    expect(screen.getAllByRole('button', { name: /Antippen zum Reden/ })).toHaveLength(7);
    expect(screen.getAllByText(/Anna|Ho ho ho/).length).toBeGreaterThan(0);

    const santa = screen.getByRole('button', { name: /Der Weihnachtsmann/ });
    for (let tap = 1; tap < 10; tap += 1) {
      await user.click(santa);
    }
    expect(screen.queryByText('Dein Geschenk liegt im Keller.')).toBeNull();
    await user.click(santa);
    expect(screen.getByText('Dein Geschenk liegt im Keller.')).toBeInTheDocument();
    await user.click(santa);
    expect(screen.queryByText('Dein Geschenk liegt im Keller.')).toBeNull();
    for (let tap = 12; tap <= 20; tap += 1) {
      await user.click(santa);
    }
    expect(screen.getByText('Dein Geschenk liegt im Keller.')).toBeInTheDocument();
  });

  it('switches the sound on for the first celebration only', () => {
    localStorage.clear();
    setSoundEnabled(false);
    renderCalendar();
    expect(isSoundEnabled()).toBe(true);
    cleanup();
    setSoundEnabled(false);
    renderCalendar();
    expect(isSoundEnabled()).toBe(false);
    setSoundEnabled(true);
  });
});
