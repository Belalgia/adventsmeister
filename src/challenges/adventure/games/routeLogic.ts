/**
 * Act 4, "Die Route": the sled flies from place to place. Every connection takes some minutes.
 * Find the quickest way home. The nearest next place is not always the best choice.
 */

export interface RoutePlace {
  id: string;
  name: string;
  x: number;
  y: number;
}

export interface RouteLevel {
  places: readonly RoutePlace[];
  connections: readonly { from: string; to: string; minutes: number }[];
  start: string;
  goal: string;
  maxTries: number;
}

export function minutesBetween(level: RouteLevel, a: string, b: string): number | null {
  const connection = level.connections.find(
    (candidate) => (candidate.from === a && candidate.to === b) || (candidate.from === b && candidate.to === a),
  );
  return connection?.minutes ?? null;
}

/** Minutes of a route along connections; null if two places are not connected. */
export function routeMinutes(level: RouteLevel, route: readonly string[]): number | null {
  let total = 0;
  for (let index = 1; index < route.length; index += 1) {
    const minutes = minutesBetween(level, route[index - 1] ?? '', route[index] ?? '');
    if (minutes === null) {
      return null;
    }
    total += minutes;
  }
  return total;
}

/** Dijkstra's algorithm: the fewest minutes from the start to the goal. */
export function shortestMinutes(level: RouteLevel): number {
  const distance = new Map(level.places.map((place) => [place.id, Number.POSITIVE_INFINITY]));
  distance.set(level.start, 0);
  const open = new Set(level.places.map((place) => place.id));
  while (open.size > 0) {
    let current = '';
    let best = Number.POSITIVE_INFINITY;
    open.forEach((id) => {
      const value = distance.get(id) ?? Number.POSITIVE_INFINITY;
      if (value < best) {
        best = value;
        current = id;
      }
    });
    if (current === '' || current === level.goal) {
      break;
    }
    open.delete(current);
    level.connections.forEach(({ from, to, minutes }) => {
      const neighbour = from === current ? to : to === current ? from : null;
      if (neighbour && open.has(neighbour)) {
        distance.set(neighbour, Math.min(distance.get(neighbour) ?? Number.POSITIVE_INFINITY, best + minutes));
      }
    });
  }
  return distance.get(level.goal) ?? Number.POSITIVE_INFINITY;
}
