import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from "three";

const INK = "#141414";
const SIGNAL = "#f2c200";
const WALL = "#dcd9d1";

const tex = (canvas) => {
  const t = new CanvasTexture(canvas);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
};

const drawTarget = (g, x, y, r) => {
  g.fillStyle = SIGNAL;
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = INK;
  for (const start of [0, Math.PI]) {
    g.beginPath();
    g.moveTo(x, y);
    g.arc(x, y, r, start - Math.PI / 2, start);
    g.closePath();
    g.fill();
  }
  g.lineWidth = r * 0.08;
  g.strokeStyle = INK;
  g.beginPath();
  g.arc(x, y, r * 0.96, 0, Math.PI * 2);
  g.stroke();
};

// Yellow/black quadrant target, the crash-test marker.
export const targetTexture = () => {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  drawTarget(c.getContext("2d"), 128, 128, 120);
  return tex(c);
};

// Calibration wall: a 20 x 8 m tile repeated across a 60 m wall. U = px per metre.
const TILE_W = 20;
export const WALL_W = 60;
export const WALL_H = 8;
export const wallTexture = () => {
  const c = document.createElement("canvas");
  c.height = 820;
  c.width = 2048;
  const U = c.width / TILE_W;
  const Y = (m) => c.height - m * U; // metres above floor -> canvas y
  const g = c.getContext("2d");
  g.fillStyle = WALL;
  g.fillRect(0, 0, c.width, c.height);

  // checker band 1.8 m - 2.4 m, 0.3 m squares
  const sq = 0.3 * U;
  for (let x = 0, i = 0; x < c.width; x += sq, i++) {
    for (let row = 0; row < 2; row++) {
      g.fillStyle = (i + row) % 2 ? INK : "#f5f3ee";
      g.fillRect(x, Y(2.4) + row * sq, sq, sq);
    }
  }
  // ruler: 10 cm ticks above the band, labels every metre
  g.fillStyle = INK;
  for (let i = 0; i < TILE_W * 10; i++) {
    const x = (i / 10) * U;
    const major = i % 10 === 0;
    const h = (major ? 0.14 : i % 5 === 0 ? 0.09 : 0.05) * U;
    g.fillRect(x - 1, Y(2.4) - h, 2, h);
  }
  drawTarget(g, 6.8 * U, Y(1.05), 0.42 * U);
  drawTarget(g, 13.6 * U, Y(1.05), 0.42 * U);
  const t = tex(c);
  t.wrapS = RepeatWrapping;
  t.repeat.set(WALL_W / TILE_W, 1);
  return t;
};
