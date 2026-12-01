/**
 * "Baum schmücken": a decorated tree, row by row from the top. Some ornaments break the rules.
 * Find them all.
 *
 * Ornaments: '*' star, 'r' red ball, 'b' blue ball, 'c' candle, 'g' bell.
 */

export type Ornament = '*' | 'r' | 'b' | 'c' | 'g';
export type Tree = readonly string[];

export interface Cell {
  row: number;
  column: number;
}

export interface DecorRule {
  text: string;
  /** True if the ornament at this cell breaks the rule. */
  isBrokenAt: (tree: Tree, cell: Cell) => boolean;
}

const at = (tree: Tree, row: number, column: number) => tree[row]?.[column];

export const DECOR_RULES: readonly DecorRule[] = [
  {
    text: 'Ein Stern gehört nur auf die Spitze.',
    isBrokenAt: (tree, { row, column }) => at(tree, row, column) === '*' && row !== 0,
  },
  {
    text: 'Glocken hängen nur ganz außen an einer Reihe.',
    isBrokenAt: (tree, { row, column }) => {
      const width = tree[row]?.length ?? 0;
      return at(tree, row, column) === 'g' && column !== 0 && column !== width - 1;
    },
  },
  {
    text: 'Direkt neben einer Kerze hängt keine rote Kugel.',
    isBrokenAt: (tree, { row, column }) =>
      at(tree, row, column) === 'r' && (at(tree, row, column - 1) === 'c' || at(tree, row, column + 1) === 'c'),
  },
  {
    text: 'Blaue Kugeln hängen nur in den unteren zwei Reihen.',
    isBrokenAt: (tree, { row, column }) => at(tree, row, column) === 'b' && row < tree.length - 2,
  },
];

/** Every ornament that breaks at least one rule. */
export function findMistakes(tree: Tree): Cell[] {
  const mistakes: Cell[] = [];
  tree.forEach((line, row) => {
    [...line].forEach((_, column) => {
      if (DECOR_RULES.some((rule) => rule.isBrokenAt(tree, { row, column }))) {
        mistakes.push({ row, column });
      }
    });
  });
  return mistakes;
}
