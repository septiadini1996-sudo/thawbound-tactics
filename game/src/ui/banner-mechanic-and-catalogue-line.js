import { panel } from './panels-pills-and-bars.js';
import { text } from './text-styles-for-every-panel.js';
import { CATALOGUE_LINE } from './catalogue-counts-in-one-line.js';
export { CATALOGUE_LINE };
export function drawBanner(ctx) {
  panel(ctx, 10, 472, 736, 66, 'rgba(8,28,44,0.94)', '#ffd166');
  text(ctx, 'EVERY ATTACK CRACKS THE ICE UNDER BOTH OF YOU', 26, 494, 21, '#ffd166', 'left', 900);
  text(ctx, CATALOGUE_LINE, 26, 520, 13.5, '#ffffff', 'left', 800);
}
