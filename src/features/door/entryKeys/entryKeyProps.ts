export interface EntryKeyCallbacks {
  /** The riddle is solved: the lock opens. */
  onCorrect: () => void;
  /** A wrong answer: only the lock wiggles. */
  onWrong: () => void;
  /** True while the door is opening; inputs are disabled. */
  locked: boolean;
}
