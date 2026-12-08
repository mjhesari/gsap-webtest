// A tiny mutable store for scroll progress (0 -> 1).
// The 3D scene reads this every frame inside useFrame, so we deliberately
// avoid React state here — updating state on every scroll event would
// re-render the whole tree 60x/second. A plain mutable ref is enough.

export const scrollState = {
  progress: 0,
};

export function range(value: number, start: number, length: number) {
  const t = (value - start) / length;
  return Math.min(1, Math.max(0, t));
}

export function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}
