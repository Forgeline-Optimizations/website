// De geometrie en de omgevingsschaduw uit Forgeline-Brain.html worden eenmalig
// in een worker berekend. Alleen de twee GPU-buffers en het lichtpad gaan terug.
import { cables, core, folds, nodes, path, points } from './shape';

const { abs, ceil, cos, hypot, max, min, PI, round, sin, sqrt } = Math;
const TAU = 2 * PI;
const add = (a: number[], b: number[], k = 1) => a.map((v, i) => v + b[i] * k);
const sub = (a: number[], b: number[]) => add(a, b, -1);
const unit = (a: number[]) => {
  const length = hypot(...a) || 1;
  return a.map((v) => v / length);
};
const cross = ([x, y, z]: number[], [a, b, c]: number[]) => [y * c - z * b, z * a - x * c, x * b - y * a];
const clamp = (v: number) => min(1, max(0, v));

// Catmull-Rom: interpoleer ook de straal, zodat de bundels geleidelijk smaller worden.
function spline(knots: number[][], step: number) {
  const out: number[][] = [];
  for (let i = 0; i < knots.length - 1; i++) {
    const a = knots[max(i - 1, 0)],
      b = knots[i],
      c = knots[i + 1],
      d = knots[min(i + 2, knots.length - 1)];
    const count = max(4, ceil(hypot(...sub(c, b)) / step));
    for (let j = 0; j < count; j++) {
      const t = j / count;
      out.push(
        b.map(
          (v, k) =>
            v +
            0.5 *
              t *
              (c[k] - a[k] + t * (2 * a[k] - 5 * v + 4 * c[k] - d[k] + t * (3 * (v - c[k]) + d[k] - a[k]))),
        ),
      );
    }
  }
  out.push(knots[knots.length - 1]);
  return out;
}

type Blocker = { center: number[]; curve: number; index: number };

function shade([x, y, z]: number[], normal: number[], near: Blocker[]) {
  let occlusion = 0;
  for (const { center } of near) {
    const dx = center[0] - x,
      dy = center[1] - y,
      dz = center[2] - z,
      r = center[3];
    if (abs(dx) > r + 100 || abs(dy) > r + 100 || abs(dz) > r + 100) continue;
    const distance = sqrt(dx * dx + dy * dy + dz * dz);
    if (distance > r + 100) continue;
    const facing = (dx * normal[0] + dy * normal[1] + dz * normal[2] + r * 0.75) / (distance + r * 0.75);
    occlusion = max(occlusion, clamp((100 + r - distance) * 0.0105) * clamp(facing + 0.18));
  }
  return 1 - 0.95 * occlusion;
}

function buildMesh() {
  const vertices: number[] = [],
    indices: number[] = [];
  const shapes = [...core, ...folds, ...folds.map((curve) => curve.map(([x, y, z, r]) => [x, y, -z, r]))];
  const curves = shapes.map((knots) => spline(knots, 9));
  const blockers: Blocker[] = [];
  curves.forEach((curve, id) => {
    for (let i = 0; i < curve.length; i += 4) blockers.push({ center: curve[i], curve: id, index: i });
  });

  // Draai een ring om elk punt op de curve. De vorige as houdt de ribbels doorlopend.
  // Materiaal in de shader: 0 grafiet, 1 draad, 2 oranje lijn, 3 staal, 4 oranje bol.
  function sweep(curve: number[][], material: number, id = -1) {
    const count = material === 0 ? 32 : material > 2 ? 20 : 10;
    const start = vertices.length / 13;
    let axis: number[] | undefined;
    let distance = 0;
    const ribs = round((TAU * max(...curve.map((p) => p[3]))) / 4.9);
    for (let i = 0; i < curve.length; i++) {
      const [x, y, z, r] = curve[i];
      const diff = sub(curve[min(i + 1, curve.length - 1)], curve[max(0, i - 1)]);
      const tangent = unit(diff.slice(0, 3));
      if (i) distance += hypot(...sub(curve[i], curve[i - 1]).slice(0, 3));
      axis ??= abs(tangent[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
      const perpendicular = unit(cross(tangent, axis));
      axis = cross(perpendicular, tangent);
      const slope = diff[3] / (hypot(...diff.slice(0, 3)) || 1);
      const near = material
        ? []
        : blockers.filter((blocker) => {
            if (blocker.curve === id && abs(i - blocker.index) < 12) return false;
            const b = blocker.center;
            const dx = b[0] - x,
              dy = b[1] - y,
              dz = b[2] - z,
              limit = b[3] + r + 100;
            return dx * dx + dy * dy + dz * dz < limit * limit;
          });
      for (let j = 0; j <= count; j++) {
        const u = j / count,
          angle = u * TAU;
        const radial = axis.map((f, k) => cos(angle) * f + sin(angle) * perpendicular[k]);
        const position = add([x, y, z], radial, r),
          normal = unit(add(radial, tangent, -slope));
        const ao = material ? 1 : shade(position, normal, near);
        vertices.push(...position, ...normal, ...tangent, u * ribs, distance, material, ao);
        if (i && j) {
          const k = start + i * (count + 1) + j;
          indices.push(k - count - 2, k - 1, k, k - count - 2, k, k - count - 1);
        }
      }
    }
  }
  curves.forEach((curve, i) => sweep(curve, 0, i));

  function wire(points: number[][], material = 1, radius = 1.3) {
    const curve = spline(
      points.map((p) => [...p, radius]),
      5,
    );
    sweep(curve, material);
    return curve;
  }
  function bead([x, y, z]: number[], radius: number, material: number) {
    const curve = Array.from({ length: 19 }, (_, i) => {
      const angle = (PI * i) / 18;
      return [x, y - radius * cos(angle), z, radius * sin(angle)];
    });
    sweep(curve, material);
  }
  // Slechts de voorzijde is bereikbaar bij de kleine uitslag van de muis.
  const track = wire(path, 2, 3.3);
  nodes.forEach((p) => bead(p, 14, 4));
  cables.forEach((cable) => wire(cable));
  points.forEach((p) => bead(p, 11.8, 3));

  let distance = 0;
  const route = track.map(([x, y, z], i) => {
    if (i) distance += hypot(...sub(track[i], track[i - 1]));
    return { x, y, z, distance };
  });
  return { vertices: new Float32Array(vertices), indices: new Uint32Array(indices), route };
}

export type Mesh = ReturnType<typeof buildMesh>;

const model = buildMesh();
postMessage(model, { transfer: [model.vertices.buffer, model.indices.buffer] });
