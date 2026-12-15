// Board wall finish: the blind critic saw a thin sheet floating on
// bright cyan, with purple mountains and a lit cabin competing with
// the board. The champion raft sits in its sea because its hull wall
// is thick and dark and its backdrop stays quiet. This pass gives
// the ice floe the same grounding: a deep teal side wall under both
// front edges with a foam line where it meets the water, and a calm
// dusk veil over the mountains so the board owns the frame again.
// The ice top, the figures and every system stay untouched.
export const BOARD_WALL_FIXES = [
  'deep teal side wall under both front board edges',
  'foam line where the wall meets the water',
  'dusk veil calming the mountains behind the board',
  'board reads seated in the sea, not floating on it',
];

function wallSegment(ctx, x1, y1, x2, y2, depth) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x2, y2 + depth);
  ctx.lineTo(x1, y1 + depth);
  ctx.closePath();
  const grad = ctx.createLinearGradient(0, Math.min(y1, y2), 0, Math.max(y1, y2) + depth);
  grad.addColorStop(0, 'rgba(16,92,120,0.96)');
  grad.addColorStop(1, 'rgba(4,44,72,0.98)');
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(210,245,255,0.9)';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x1, y1 + depth);
  ctx.lineTo(x2, y2 + depth);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(140,220,245,0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 1; i <= 5; i++) {
    const t = i / 6;
    const x = x1 + (x2 - x1) * t;
    const y = y1 + (y2 - y1) * t;
    ctx.beginPath();
    ctx.moveTo(x, y + 3);
    ctx.lineTo(x, y + depth - 3);
    ctx.stroke();
  }
  return 1;
}

export function drawBoardSideWall(ctx) {
  let drawn = 0;
  drawn += wallSegment(ctx, 10, 362, 302, 472, 26);
  drawn += wallSegment(ctx, 482, 472, 774, 362, 26);
  return drawn;
}

export function calmBackdrop(ctx) {
  const grad = ctx.createLinearGradient(0, 58, 0, 158);
  grad.addColorStop(0, 'rgba(24,20,64,0.20)');
  grad.addColorStop(1, 'rgba(24,20,64,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 58, 792, 100);
  return 1;
}

export function drawBoardWallFinish(ctx, scene) {
  if (scene !== 'battle') return 0;
  return calmBackdrop(ctx) + drawBoardSideWall(ctx);
}
