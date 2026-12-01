/**
 * "Schneeball durch Tore": a snowball rolls down a slope by itself and grows while it rolls.
 * The player steers it left and right. It has to pass every gate without touching a pole.
 *
 * Units: the slope is 1 wide; distances down the slope use the same unit.
 */

export interface Gate {
  /** Distance down the slope. */
  at: number;
  /** Middle of the gate, 0 = left edge, 1 = right edge. */
  center: number;
  width: number;
}

export interface SnowballCourse {
  gates: readonly Gate[];
  /** Down the slope per second. */
  speed: number;
  /** Most sideways movement per second. */
  lateralSpeed: number;
  startRadius: number;
  /** Radius gained per unit rolled. */
  growth: number;
  /** Tries before the attempt is over. */
  tries: number;
}

export interface SnowballState {
  x: number;
  distance: number;
  /** Gates already passed. */
  passed: number;
  status: 'rolling' | 'missed' | 'finished';
}

export function radiusAt(course: SnowballCourse, distance: number): number {
  return course.startRadius + course.growth * distance;
}

export function startState(): SnowballState {
  return { x: 0.5, distance: 0, passed: 0, status: 'rolling' };
}

/** A gate is passed if the whole ball fits between its poles. */
export function fitsThrough(gate: Gate, x: number, radius: number): boolean {
  return Math.abs(x - gate.center) + radius <= gate.width / 2;
}

/** Moves the ball for `seconds`, steering towards `targetX`, and checks every gate it crosses. */
export function step(course: SnowballCourse, state: SnowballState, targetX: number, seconds: number): SnowballState {
  if (state.status !== 'rolling') {
    return state;
  }
  const maxShift = course.lateralSpeed * seconds;
  const shift = Math.max(-maxShift, Math.min(maxShift, targetX - state.x));
  const radius = radiusAt(course, state.distance);
  const x = Math.max(radius, Math.min(1 - radius, state.x + shift));
  const distance = state.distance + course.speed * seconds;

  let passed = state.passed;
  for (const gate of course.gates.slice(passed)) {
    if (gate.at > distance) {
      break;
    }
    if (!fitsThrough(gate, x, radiusAt(course, gate.at))) {
      return { x, distance: gate.at, passed, status: 'missed' };
    }
    passed += 1;
  }
  const lastGate = course.gates[course.gates.length - 1];
  const finished = passed === course.gates.length && distance >= (lastGate?.at ?? 0) + 0.5;
  return { x, distance, passed, status: finished ? 'finished' : 'rolling' };
}
