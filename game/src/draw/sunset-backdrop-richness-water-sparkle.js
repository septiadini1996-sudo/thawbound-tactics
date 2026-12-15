// Sunset backdrop richness, water sparkle. The champion
// frame is one whole scene: sky, shore and sea carry as
// much material as the board, so the eye believes the
// world before it reads a single number. Our backdrop was
// correct but flat beside that standard: plain sky band,
// still water margins, a cabin with no warm window. This
// pass lays three soft cloud bands across the sky, strikes
// a gold sparkle road on the open water left and right of
// the sheet, and lights the shore cabin window with a warm
// halo. Every mark stays outside the board and the panels,
// so figures, forecast and payoff keep their clean stage.
// Codex combo rows gain a warm left edge, ledger title a
// gold rule. Presentation only; the lake rules never move.
export const BACKDROP_RICHNESS_FIXES = [
  'three soft sunset cloud bands across the sky',
  'gold sparkle road on open water beside the sheet',
  'warm halo on the shore cabin window',
  'marks stay outside board and panels, stage stays clean',
  'codex combo rows and ledger title gain warm edges',
];

export const SPARKLE_COUNT = 46;
export const CLOUD_BANDS = 3;

// Deterministic sparkle placement: a fixed arithmetic walk,
// never Math.random, so every frame and every replay of the
// screenshot shows the identical lake.
export function sparkleSpot(i) {
  const left = i % 2 === 0;
  const t = ((i * 37) % 100) / 100;
  const u = ((i * 53 + 17) % 100) / 100;
  return {
    x: left ? 14 + t * 120 : 692 + t * 86,
    y: left ? 384 + u * 126 : 402 + u * 108,
    w: 8 + ((i * 29) % 14),
  };
}

function cloudBands(ctx) {
  const bands = [
    { y: 58, h: 13, colour: 'rgba(255,150,170,0.20)' },
    { y: 82, h: 10, colour: 'rgba(255,180,120,0.22)' },
    { y: 102, h: 8, colour: 'rgba(255,205,140,0.18)' },
  ];
  for (const band of bands) {
    const grad = ctx.createLinearGradient(0, band.y, 792, band.y);
    grad.addColorStop(0, 'rgba(255,170,140,0)');
    grad.addColorStop(0.35, band.colour);
    grad.addColorStop(0.75, band.colour);
    grad.addColorStop(1, 'rgba(255,170,140,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(400, band.y, 235, band.h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  return bands.length;
}

function sparkleRoad(ctx) {
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const spot = sparkleSpot(i);
    ctx.beginPath();
    ctx.moveTo(spot.x, spot.y);
    ctx.lineTo(spot.x + spot.w, spot.y);
    ctx.strokeStyle = i % 3 === 0
      ? 'rgba(255,214,140,0.65)' : 'rgba(170,225,250,0.45)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
  return SPARKLE_COUNT;
}

function cabinGlow(ctx) {
  const halo = ctx.createRadialGradient(58, 168, 2, 58, 168, 34);
  halo.addColorStop(0, 'rgba(255,205,110,0.55)');
  halo.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(20, 130, 76, 76);
  ctx.fillStyle = 'rgba(255,226,160,0.95)';
  ctx.fillRect(52, 162, 11, 12);
  return 1;
}

function battleBackdrop(ctx) {
  return cloudBands(ctx) + sparkleRoad(ctx) + cabinGlow(ctx);
}

function codexEdges(ctx) {
  let drawn = 0;
  for (let i = 0; i < 5; i++) {
    const y = 372 + i * 42;
    ctx.fillStyle = 'rgba(255,190,100,0.8)';
    ctx.fillRect(34, y, 3, 30);
    drawn += 1;
  }
  return drawn;
}

function ledgerRule(ctx) {
  const grad = ctx.createLinearGradient(120, 0, 904, 0);
  grad.addColorStop(0, 'rgba(255,190,100,0)');
  grad.addColorStop(0.5, 'rgba(255,205,120,0.85)');
  grad.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = grad;
  // Under the title, clear above the stat cards: the rule
  // must never strike through the campaign numbers.
  ctx.fillRect(120, 50, 784, 2.5);
  return 1;
}

export function drawBackdropRichnessFinish(ctx, scene) {
  if (scene === 'battle') return battleBackdrop(ctx);
  if (scene === 'codex') return codexEdges(ctx);
  if (scene === 'ledger') return ledgerRule(ctx);
  return 0;
}
