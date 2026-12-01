/**
 * Tiny isometric projection kit for the house cutaway.
 * World axes: x runs down-right, y runs down-left, z is up. One unit is roughly a metre.
 */
const COS = Math.cos(Math.PI / 6);
const SIN = 0.5;

export const VIEW = { w: 1000, h: 700 };
const UNIT = 44;
const ORIGIN = { x: 378, y: 136 };

export type V3 = [number, number, number];

/** World point -> viewBox point. */
export function project([x, y, z]: V3): [number, number] {
  return [ORIGIN.x + (x - y) * COS * UNIT, ORIGIN.y + (x + y) * SIN * UNIT - z * UNIT];
}

/** World points -> SVG `points` attribute. */
export function poly(...points: V3[]): string {
  return points.map((p) => project(p).map((n) => n.toFixed(1)).join(",")).join(" ");
}

/** The three visible faces of an axis-aligned box. */
export function box(x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) {
  return {
    top: poly([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]),
    left: poly([x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]), // faces +y (down-left)
    right: poly([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]), // faces +x (down-right)
  };
}

/** World point -> percentages of the drawing, for HTML overlays positioned on top of the SVG. */
export function percent(p: V3) {
  const [sx, sy] = project(p);
  return { left: `${(sx / VIEW.w) * 100}%`, top: `${(sy / VIEW.h) * 100}%` };
}

/** A straight run between two world points, as CSS for an absolutely positioned strip. */
export function strip(from: V3, to: V3) {
  const [ax, ay] = project(from);
  const [bx, by] = project(to);
  const length = Math.hypot(bx - ax, by - ay);
  const angle = (Math.atan2(by - ay, bx - ax) * 180) / Math.PI;
  return {
    left: `${(ax / VIEW.w) * 100}%`,
    top: `${(ay / VIEW.h) * 100}%`,
    width: `${(length / VIEW.w) * 100}%`,
    transform: `translateY(-50%) rotate(${angle.toFixed(2)}deg)`,
  };
}

/** SVG matrix that lays flat artwork (text, rugs) onto the floor plane at a world point. */
export function floorMatrix(p: V3, scale = 1): string {
  const [sx, sy] = project(p);
  const a = COS * scale;
  const b = SIN * scale;
  return `matrix(${a.toFixed(4)} ${b.toFixed(4)} ${(-a).toFixed(4)} ${b.toFixed(4)} ${sx.toFixed(1)} ${sy.toFixed(1)})`;
}
