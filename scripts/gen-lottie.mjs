// Generates the site's original Lottie animations (hand-built shapes, no third-party files).
// Run: node scripts/gen-lottie.mjs  → src/assets/animations/*.json
import { writeFileSync, mkdirSync } from "node:fs";

const AMBER = [1, 0.416, 0.122, 1];
const PAPER = [0.949, 0.929, 0.894, 1];
const out = new URL("../src/assets/animations/", import.meta.url);
mkdirSync(out, { recursive: true });

const st = (v) => ({ a: 0, k: v });
const ease = { i: { x: [0.16], y: [1] }, o: { x: [0.3], y: [0] } };
const easeN = (n) => ({ i: { x: Array(n).fill(0.16), y: Array(n).fill(1) }, o: { x: Array(n).fill(0.3), y: Array(n).fill(0) } });
const kf = (frames, dims = 1) => ({
  a: 1,
  k: frames.map(([t, s], i) => (i < frames.length - 1 ? { t, s: Array.isArray(s) ? s : [s], ...(dims === 1 ? ease : easeN(dims)) } : { t, s: Array.isArray(s) ? s : [s] })),
});
const tr = (extra = {}) => ({ ty: "tr", p: st([0, 0]), a: st([0, 0]), s: st([100, 100]), r: st(0), o: st(100), sk: st(0), sa: st(0), ...extra });
const ks = (extra = {}) => ({ o: st(100), r: st(0), p: st([0, 0, 0]), a: st([0, 0, 0]), s: st([100, 100, 100]), ...extra });
const path = (v, closed = false) => ({ ty: "sh", ks: st({ i: v.map(() => [0, 0]), o: v.map(() => [0, 0]), v, c: closed }) });
const stroke = (c, w) => ({ ty: "st", c: st(c), o: st(100), w: st(w), lc: 2, lj: 2 });
const fill = (c) => ({ ty: "fl", c: st(c), o: st(100), r: 1 });
const trim = (e, s = st(0), o = st(0)) => ({ ty: "tm", s, e, o, m: 1 });
const layer = (ind, nm, shapes, ksx, op) => ({ ddd: 0, ind, ty: 4, nm, sr: 1, ks: ksx, ao: 0, shapes, ip: 0, op, st: 0, bm: 0 });
const doc = (nm, op, w, h, layers) => ({ v: "5.7.4", fr: 60, ip: 0, op, w, h, nm, ddd: 0, assets: [], layers });

/* 1 ─ success: ring draws, check draws, a soft pop */
{
  const op = 72;
  const ring = layer(
    2,
    "ring",
    [{ ty: "gr", it: [{ ty: "el", p: st([0, 0]), s: st([92, 92]) }, trim(kf([[0, 0], [32, 100]])), stroke(AMBER, 4), tr({ r: st(-90) })] }],
    ks({ p: st([60, 60, 0]), s: kf([[30, [100, 100, 100]], [42, [108, 108, 100]], [58, [100, 100, 100]]], 3) }),
    op,
  );
  const check = layer(1, "check", [{ ty: "gr", it: [path([[-20, 2], [-6, 16], [22, -14]]), trim(kf([[24, 0], [50, 100]])), stroke(PAPER, 5), tr()] }], ks({ p: st([60, 60, 0]) }), op);
  const burst = layer(
    3,
    "burst",
    Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      const p1 = [Math.cos(a) * 54, Math.sin(a) * 54];
      const p2 = [Math.cos(a) * 64, Math.sin(a) * 64];
      return { ty: "gr", it: [path([p1, p2]), trim(kf([[36, 0], [52, 100]]), kf([[44, 0], [64, 100]])), stroke(AMBER, 3), tr()] };
    }),
    ks({ p: st([60, 60, 0]) }),
    op,
  );
  writeFileSync(new URL("success.json", out), JSON.stringify(doc("success", op, 120, 120, [check, ring, burst])));
}

/* 2 ─ sending: a paper plane bobbing forward, trail lines streaming behind (loop) */
{
  const op = 90;
  const plane = layer(
    1,
    "plane",
    [
      { ty: "gr", it: [path([[-22, 4], [24, -16], [6, 22], [0, 8]], true), fill(AMBER), tr()] },
      { ty: "gr", it: [path([[0, 8], [24, -16]]), stroke([0.05, 0.04, 0.04, 1], 2), tr()] },
    ],
    ks({
      p: kf([[0, [64, 62, 0]], [45, [68, 54, 0]], [90, [64, 62, 0]]], 3),
      r: kf([[0, -4], [45, 4], [90, -4]]),
    }),
    op,
  );
  const trail = layer(
    2,
    "trail",
    [
      ...[[-6, 10], [2, 22], [-14, 30]].map(([dx, dy], i) => ({
        ty: "gr",
        it: [path([[dx - 4, dy], [dx - 34, dy + 2]]), trim(kf([[0, 0], [45, 100], [90, 100]]), kf([[0, 0], [30, 0], [90, 100]])), stroke([...PAPER.slice(0, 3), 1], 2), tr({ o: st(60 - i * 15) })],
      })),
    ],
    ks({ p: st([50, 58, 0]) }),
    op,
  );
  writeFileSync(new URL("sending.json", out), JSON.stringify(doc("sending", op, 120, 120, [plane, trail])));
}

/* 3 ─ scan: QR frame corners + a scanning beam (loop) */
{
  const op = 120;
  const c = 34;
  const L = 12;
  const corners = [
    [[-c, -c + L], [-c, -c], [-c + L, -c]],
    [[c - L, -c], [c, -c], [c, -c + L]],
    [[c, c - L], [c, c], [c - L, c]],
    [[-c + L, c], [-c, c], [-c, c - L]],
  ];
  const frame = layer(2, "frame", corners.map((v) => ({ ty: "gr", it: [path(v), stroke(PAPER, 3.5), tr()] })), ks({ p: st([60, 60, 0]), s: kf([[0, [100, 100, 100]], [60, [94, 94, 100]], [120, [100, 100, 100]]], 3) }), op);
  const dots = layer(
    3,
    "code",
    [[-16, -16], [-4, -16], [8, -16], [-16, -4], [8, -4], [16, 4], [-16, 8], [-4, 16], [16, 16], [4, 4]].map(([x, y]) => ({ ty: "gr", it: [{ ty: "rc", p: st([x, y]), s: st([8, 8]), r: st(1.5) }, fill([...PAPER.slice(0, 3), 1]), tr({ o: st(55) })] })),
    ks({ p: st([60, 60, 0]) }),
    op,
  );
  const beam = layer(
    1,
    "beam",
    [{ ty: "gr", it: [path([[-30, 0], [30, 0]]), stroke(AMBER, 3), tr()] }],
    ks({ p: kf([[0, [60, 32, 0]], [60, [60, 88, 0]], [120, [60, 32, 0]]], 3), o: kf([[0, 100], [55, 100], [60, 40], [65, 100], [120, 100]]) }),
    op,
  );
  writeFileSync(new URL("scan.json", out), JSON.stringify(doc("scan", op, 120, 120, [beam, frame, dots])));
}

console.log("lottie: success.json, sending.json, scan.json");
