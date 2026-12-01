import type { MysteryCase } from './mysteryLogic.ts';

/**
 * Door 23: five elves, exactly one of them lies. Only one suspect fits (challengeLogic.test.ts).
 * The table has to be filled in correctly before the accusation counts, so guessing does not help:
 * 25 cells, at most 3 checks, then one single accusation. 8 minutes.
 */
export const MYSTERY_CASE: MysteryCase = {
  suspects: ['Bruno', 'Fritzi', 'Hanne', 'Kalle', 'Mia'],
  statements: [
    { kind: 'did', suspect: 4 },
    { kind: 'lies', suspect: 2 },
    { kind: 'didNot', suspect: 4 },
    { kind: 'didNot', suspect: 2 },
    { kind: 'didNot', suspect: 3 },
  ],
  timeLimitMs: 8 * 60_000,
  maxChecks: 3,
};

export const MYSTERY_STORY = [
  'Heiligabend in der Wichtelwerkstatt. Über Nacht ist der goldene Stern von der Spitze des großen Baums verschwunden.',
  'Fünf Wichtel waren noch wach. Beim Verhör sagt jeder einen Satz. Genau einer von ihnen hat gelogen.',
] as const;
