import { G, selectedUnit } from '../engine/game-state-holds-the-whole-lake.js';
import { roundRect } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { registerButton } from '../engine/click-regions-registered-while-drawing.js';
import { abilitiesOf } from '../data/catalog-classes-and-abilities.js';
export function drawAbilityCards(ctx) {
  const u = selectedUnit();
  if (!u) return;
  const list = abilitiesOf(u.defId);
  list.forEach((ability, i) => {
    const x = 10 + i * 148;
    const y = 546;
    const w = 142;
    const h = 84;
    const active = i === G.abilityIndex;
    roundRect(ctx, x, y, w, h, 10);
    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, active ? '#8a5a10' : '#173f57');
    grad.addColorStop(1, active ? '#5d3a08' : '#0e2c40');
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.strokeStyle = active ? '#ffd166' : '#5ea6c6';
    ctx.lineWidth = active ? 2.6 : 1.5;
    ctx.stroke();
    text(ctx, ability.name, x + 10, y + 18, ability.name.length > 12 ? 13 : 15, '#ffffff', 'left', 900);
    const dmg = ability.dmg[0] === 0 && ability.dmg[1] === 0 ? (ability.kind === 'anchor' ? 'hold ice' : ability.kind)
      : ability.dmg[0] < 0 ? `heal ${-ability.dmg[0]}-${-ability.dmg[1]}` : `${ability.dmg[0]}-${ability.dmg[1]} DMG`;
    text(ctx, `[${i + 1}] ${dmg}`, x + 10, y + 42, 12.5, '#ffd166', 'left', 800);
    text(ctx, `${ability.hit}%`, x + w - 10, y + 42, 12, '#b8f1ff', 'right', 800);
    text(ctx, ability.ice > 0 ? `ice -${ability.ice}%` : ability.ice < 0 ? `ice +${-ability.ice}%` : 'no crack',
      x + 10, y + 64, 12, '#cfe8f2', 'left', 700);
    text(ctx, ability.cd ? `cd ${ability.cd}` : 'ready', x + w - 10, y + 64, 12, '#9fcbe2', 'right', 700);
    registerButton(x, y, w, h, `ability${i}`, ability.name);
  });
}
