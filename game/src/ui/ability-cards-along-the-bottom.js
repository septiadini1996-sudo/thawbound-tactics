// Five ability cards: damage, hit, ice cost, cooldown, key number.
import { G, selectedUnit } from '../engine/game-state-holds-the-whole-lake.js';
import { roundRect } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';
import { abilitiesOf } from '../data/catalog-classes-and-abilities.js';
export function drawAbilityCards(ctx) {
  const u = selectedUnit();
  if (!u) return;
  abilitiesOf(u.defId).forEach((a, i) => {
    const x = 10 + i * 149, y = 566, w = 143, h = 66, active = i === G.abilityIndex;
    roundRect(ctx, x, y, w, h, 11);
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, active ? '#9a6714' : '#1a4763'); g.addColorStop(1, active ? '#66400a' : '#0d2a3f');
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = active ? '#ffd166' : '#5ea6c6'; ctx.lineWidth = active ? 2.8 : 1.5; ctx.stroke();
    text(ctx, a.name, x + 11, y + 17, a.name.length > 12 ? 13 : 15, '#ffffff', 'left', 900);
    const dmg = a.dmg[0] === 0 && a.dmg[1] === 0 ? (a.kind === 'anchor' ? 'hold ice' : a.kind)
      : a.dmg[0] < 0 ? `heal ${-a.dmg[0]}-${-a.dmg[1]}` : `${a.dmg[0]}-${a.dmg[1]} DMG`;
    text(ctx, `[${i + 1}] ${dmg}`, x + 11, y + 39, 12.5, '#ffd166', 'left', 800);
    text(ctx, `${a.hit}%`, x + w - 11, y + 39, 12.5, '#b8f1ff', 'right', 800);
    text(ctx, a.ice > 0 ? `ice -${a.ice}%` : a.ice < 0 ? `ice +${-a.ice}%` : 'no crack',
      x + 11, y + 57, 12, '#cfe8f2', 'left', 700);
    text(ctx, a.cd ? `cd ${a.cd}` : 'ready', x + w - 11, y + 57, 12, '#9fcbe2', 'right', 700);
    registerButton(x, y, w, h, `ability${i}`, a.name);
  });
}
