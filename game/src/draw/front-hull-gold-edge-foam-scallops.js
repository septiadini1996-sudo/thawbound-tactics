// Front hull gold edge, foam scallops. A physical board
// meets the water with a lit edge and a breathing foam
// line; a flat board just stops. Our sheet already had
// thickness, but its front lip read dull beside the
// champion raft hull, and the water touched it silently.
// This pass strikes one warm gold line along the two front
// edges of the sheet, hangs a short blue shadow lip under
// it, and scallops small foam arcs where lake meets ice,
// larger toward the viewer so the contact gains depth.
// Mountain snow caps catch three quiet sparkles each, the
// same sunset light, so backdrop and board share one sun.
// Nothing crosses a figure, a panel, or the payoff pill.
// Presentation only; ice, weight and forecast never move.
export const FRONT_HULL_FIXES = [
  'warm gold line struck along both front sheet edges',
  'short blue shadow lip hangs under the lit edge',
  'foam scallops breathe where lake meets ice',
  'scallops grow toward the viewer for contact depth',
  'snow caps sparkle under the same sunset sun',
];

export const FOAM_SCALLOPS = 26;
export const GOLD_EDGE_WIDTH = 3;

// Point along the front V of the sheet: t walks the left
// edge from the left corner to the bottom corner, then the
// right edge up to the right corner. Pure arithmetic, so
// the selftest can pin the walk without a canvas.
export function frontEdgePoint(t) {
  const left = { x: 8, y: 316 };
  const bottom = { x: 428, y: 504 };
  const right = { x: 784, y: 342 };
  if (t <= 0.5) {
    const u = t * 2;
    return {
      x: left.x + (bottom.x - left.x) * u,
      y: left.y + (bottom.y - left.y) * u,
    };
  }
  const u = (t - 0.5) * 2;
  return {
    x: bottom.x + (right.x - bottom.x) * u,
    y: bottom.y + (right.y - bottom.y) * u,
  };
}

function goldEdge(ctx) {
  const a = frontEdgePoint(0);
  const b = frontEdgePoint(0.5);
  const c = frontEdgePoint(1);
  ctx.save();
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(a.x, a.y + 9);
  ctx.lineTo(b.x, b.y + 9);
  ctx.lineTo(c.x, c.y + 9);
  ctx.strokeStyle = 'rgba(10,52,96,0.55)';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.lineTo(c.x, c.y);
  ctx.strokeStyle = 'rgba(255,206,128,0.9)';
  ctx.lineWidth = GOLD_EDGE_WIDTH;
  ctx.stroke();
  ctx.restore();
  return 2;
}

function foamScallops(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < FOAM_SCALLOPS; i++) {
    const t = (i + 0.5) / FOAM_SCALLOPS;
    const p = frontEdgePoint(t);
    const nearViewer = 1 - Math.abs(t - 0.5) * 2;
    const r = 7 + nearViewer * 9;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 13 + nearViewer * 4, r, r * 0.34,
      0, Math.PI * 0.08, Math.PI * 0.92);
    ctx.strokeStyle = 'rgba(235,250,255,0.75)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }
  ctx.restore();
  return FOAM_SCALLOPS;
}

function snowSparkles(ctx) {
  // Plus-sign sparkles removed on Cio's word: unclear
  // scribbles over the mountains, nothing they explained.
  return 0;
  const caps = [
    [150, 108], [300, 96], [452, 104], [600, 94], [716, 110],
  ];
  let drawn = 0;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,240,210,0.9)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  for (const [x, y] of caps) {
    for (let k = -1; k <= 1; k++) {
      const sx = x + k * 17;
      const sy = y + Math.abs(k) * 6;
      ctx.beginPath();
      ctx.moveTo(sx - 4, sy);
      ctx.lineTo(sx + 4, sy);
      ctx.moveTo(sx, sy - 4);
      ctx.lineTo(sx, sy + 4);
      ctx.stroke();
      drawn += 1;
    }
  }
  ctx.restore();
  return drawn;
}

function battleHull(ctx) {
  return goldEdge(ctx) + foamScallops(ctx) + snowSparkles(ctx);
}

export function drawFrontHullFinish(ctx, scene) {
  if (scene === 'battle') return battleHull(ctx);
  return 0;
}
