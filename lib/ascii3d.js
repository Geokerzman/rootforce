// Real-time 3D ASCII renderer: point clouds with normals are rotated, z-buffered
// into a character grid and shaded with a glyph ramp.

const RAMP = ' .,:;~=+*x#%@';
const TAU = Math.PI * 2;
const cache = new Map();

function tube(curve, segments, sides, radius) {
  const points = [];
  for (let i = 0; i < segments; i++) {
    const t = i / segments * TAU;
    const p = curve(t), q = curve(t + .01), r = curve(t - .01);
    let T = [q[0] - r[0], q[1] - r[1], q[2] - r[2]];
    const A = [q[0] + r[0] - 2 * p[0], q[1] + r[1] - 2 * p[1], q[2] + r[2] - 2 * p[2]];
    const tl = Math.hypot(...T);
    T = T.map(v => v / tl);
    const d = A[0] * T[0] + A[1] * T[1] + A[2] * T[2];
    let N = [A[0] - d * T[0], A[1] - d * T[1], A[2] - d * T[2]];
    const nl = Math.hypot(...N) || 1;
    N = N.map(v => v / nl);
    const B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]];
    for (let j = 0; j < sides; j++) {
      const f = j / sides * TAU, c = Math.cos(f), s = Math.sin(f);
      const n = [c * N[0] + s * B[0], c * N[1] + s * B[1], c * N[2] + s * B[2]];
      points.push(p[0] + radius * n[0], p[1] + radius * n[1], p[2] + radius * n[2], n[0], n[1], n[2]);
    }
  }
  return new Float32Array(points);
}

// Extrudes a 2D signed distance field (negative inside) into a slab with faces and walls.
function extrude(sdf, depth, step) {
  const points = [], e = step * .9;
  for (let x = -1.3; x <= 1.3; x += step) {
    for (let y = -1.3; y <= 1.3; y += step) {
      const v = sdf(x, y);
      if (v > 0) continue;
      points.push(x, y, depth, 0, 0, 1, x, y, -depth, 0, 0, -1);
      if (v > -step * 1.4) {
        const gx = sdf(x + e, y) - sdf(x - e, y), gy = sdf(x, y + e) - sdf(x, y - e), gl = Math.hypot(gx, gy) || 1;
        for (let z = -depth; z <= depth; z += step) points.push(x, y, z, gx / gl, gy / gl, 0);
      }
    }
  }
  return new Float32Array(points);
}

const segment = (x, y, ax, ay, bx, by) => {
  const dx = bx - ax, dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - ax - dx * t, y - ay - dy * t);
};
const lines = (x, y, list, width) => Math.min(...list.map(l => segment(x, y, ...l))) - width;
const box = (x, y, cx, cy, hw, hh, r) => {
  const qx = Math.abs(x - cx) - hw + r, qy = Math.abs(y - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
};

function polygon(x, y, v) {
  let d = (x - v[0][0]) ** 2 + (y - v[0][1]) ** 2, s = 1;
  for (let i = 0, j = v.length - 1; i < v.length; j = i, i++) {
    const ex = v[j][0] - v[i][0], ey = v[j][1] - v[i][1], wx = x - v[i][0], wy = y - v[i][1];
    const h = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
    d = Math.min(d, (wx - ex * h) ** 2 + (wy - ey * h) ** 2);
    const a = y >= v[i][1], b = y < v[j][1], c = ex * wy > ey * wx;
    if ((a && b && c) || (!a && !b && !c)) s = -s;
  }
  return s * Math.sqrt(d);
}

// The rootforce symbol: one ray "M28 23h8V13l-8-8-6 6 6 6Z" repeated eight times around (32, 32).
const RAY = [[28, 23], [36, 23], [36, 13], [28, 5], [22, 11], [28, 17]];
const MARK = Array.from({ length: 8 }, (_, k) => {
  const a = -k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
  return RAY.map(([px, py]) => {
    const x = (px - 32) / 25, y = -(py - 32) / 25;
    return [x * c - y * s, x * s + y * c];
  });
});
const markSdf = (x, y) => Math.min(...MARK.map(ray => polygon(x, y, ray)));

const SHAPES = {
  knot: () => tube(t => [Math.sin(t) + 2 * Math.sin(2 * t), Math.cos(t) - 2 * Math.cos(2 * t), -Math.sin(3 * t)], 900, 32, .62),
  mark: () => extrude(markSdf, .2, .028),
  redesign: () => extrude((x, y) => Math.min(
    Math.max(Math.abs(box(x, y, -.18, .1, .92, .72, .12)) - .08, -Math.min(segment(x, y, .2, -.62, 1, .18) - .3, 9)),
    lines(x, y, [[-1.02, .52, .66, .52], [-.75, .1, -.15, .1], [-.75, -.2, -.35, -.2]], .07),
    lines(x, y, [[.2, -.95, .98, -.17]], .13),
  ), .2, .036),
  design: () => extrude((x, y) => lines(x, y, [0, 1, 2, 3].map(i => {
    const a = i * Math.PI / 4, c = Math.cos(a) * 1.1, s = Math.sin(a) * 1.1;
    return [-c, -s, c, s];
  }), .1), .22, .036),
  code: () => extrude((x, y) => lines(x, y, [
    [-.5, .55, -1.05, 0], [-1.05, 0, -.5, -.55], [.5, .55, 1.05, 0], [1.05, 0, .5, -.55], [.22, .82, -.22, -.82],
  ], .1), .22, .036),
  repair: () => extrude((x, y) => lines(x, y, [
    [-.62, .8, -1.12, 0], [-1.12, 0, -.62, -.8], [.62, .8, 1.12, 0], [1.12, 0, .62, -.8], [-.38, .02, -.08, -.28], [-.08, -.28, .44, .32],
  ], .09), .22, .036),
  automation: () => extrude((x, y) => Math.min(
    Math.hypot(x + .85, y) - .24,
    Math.hypot(x - .78, Math.abs(y) - .7) - .24,
    Math.hypot(x, y) - .22,
    lines(x, Math.abs(y), [[-.85, 0, 0, 0], [0, 0, .78, .7]], .085),
  ), .2, .032),
  ads: () => extrude((x, y) => {
    const r = Math.hypot(x, y);
    return Math.min(Math.abs(r - .98) - .09, Math.abs(r - .55) - .09, r - .18);
  }, .22, .036),
  consulting: () => extrude((x, y) => lines(x, y, [[-.85, -.85, .85, .85], [.85, .85, -.15, .85], [.85, .85, .85, -.15]], .12), .22, .036),
};

export const asciiShapes = Object.keys(SHAPES);

export function shapePoints(name) {
  if (!cache.has(name)) cache.set(name, (SHAPES[name] || SHAPES.mark)());
  return cache.get(name);
}

// yaw rotates around the vertical axis, spin around the view axis, pitch tilts towards the viewer.
export function renderAscii(name, { cols, rows, scale, yaw = 0, pitch = 0, spin = 0, invert = false }) {
  const points = shapePoints(name);
  const size = cols * rows;
  const glyphs = new Uint8Array(size);
  const depth = new Float32Array(size).fill(-1e9);
  const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), cs = Math.cos(spin), ss = Math.sin(spin);
  const half = cols / 2, mid = rows / 2, wide = scale / .6;

  for (let i = 0; i < points.length; i += 6) {
    let x = points[i], y = points[i + 1], z = points[i + 2];
    const grain = Math.sin((x * 7.3 + y * 5.1 + z * 3.7) * 3.1) * .06;
    let nx = points[i + 3], ny = points[i + 4], nz = points[i + 5];
    let t = x * cs - y * ss; y = x * ss + y * cs; x = t;
    t = nx * cs - ny * ss; ny = nx * ss + ny * cs; nx = t;
    t = x * cy + z * sy; z = -x * sy + z * cy; x = t;
    t = nx * cy + nz * sy; nz = -nx * sy + nz * cy; nx = t;
    t = y * cp - z * sp; z = y * sp + z * cp; y = t;
    t = ny * cp - nz * sp; nz = ny * sp + nz * cp; ny = t;
    const col = Math.round(half + x * wide), row = Math.round(mid - y * scale);
    if (col < 0 || col >= cols || row < 0 || row >= rows) continue;
    const cell = row * cols + col;
    if (z <= depth[cell]) continue;
    depth[cell] = z;
    const light = nx * -.5 + ny * .62 + nz * .6;
    const ink = (invert ? .5 - light * .5 : light * .5 + .5) + grain;
    glyphs[cell] = Math.max(1, Math.min(12, 1 + Math.floor(ink * 12)));
  }

  let out = '';
  for (let row = 0; row < rows; row++) {
    if (row) out += '\n';
    for (let col = 0; col < cols; col++) out += RAMP[glyphs[row * cols + col]];
  }
  return out;
}

// Static ASCII landscape for decorative bands; repeats twice for seamless scrolling.
export function asciiTerrain(cols, rows, seed = 0) {
  const ramp = ' .-=+*xo#%&@', k = TAU / cols, out = [];
  for (let y = 0; y < rows; y++) {
    let line = '';
    for (let x = 0; x < cols * 2; x++) {
      const u = k * x, w = y + seed;
      const v = Math.sin(u * 2 + w * .13 + 2 * Math.sin(u * 3 + w * .07)) + .6 * Math.sin(u * 5 - w * .21 + 1.7 * Math.sin(u * 2 - w * .11))
        + .4 * Math.sin(u * 9 + w * .33) + .25 * Math.sin(u * 17 - w * .5);
      const t = (v / 2.25 * .5 + .5 - .57) / .43;
      line += ramp[t <= 0 ? 0 : Math.min(11, 1 + Math.floor(t ** .8 * 11))];
    }
    out.push(line);
  }
  return out.join('\n');
}
