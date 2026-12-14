import { roundRect } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';
export function button(ctx, x, y, w, h, label, action, opts = {}) {
  const fill = opts.fill || '#173f57';
  const grad = ctx.createLinearGradient(x, y, x, y + h);
  grad.addColorStop(0, opts.top || fill);
  grad.addColorStop(1, fill);
  roundRect(ctx, x, y, w, h, opts.radius || 10);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = opts.stroke || '#7fc4d8';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  text(ctx, label, x + w / 2, y + h / 2 - (opts.sub ? 8 : 0), opts.size || 15,
    opts.color || '#ffffff', 'center', 800);
  if (opts.sub) text(ctx, opts.sub, x + w / 2, y + h / 2 + 13, 11, opts.subColor || '#cfe8f2', 'center', 600);
  registerButton(x, y, w, h, action, label);
}
