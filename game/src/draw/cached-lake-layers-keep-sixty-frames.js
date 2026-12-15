const layers = new Map();
export function blitCachedLayer(ctx, key, signature, w, h, paint) {
  const hit = layers.get(key);
  if (!hit || hit.signature !== signature || hit.canvas.width !== w) {
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    paint(canvas.getContext('2d'));
    layers.set(key, { signature, canvas });
  }
  ctx.drawImage(layers.get(key).canvas, 0, 0);
}
export function blitCachedCrop(ctx, key, signature, w, h, paint, crop) {
  const hit = layers.get(key);
  if (!hit || hit.signature !== signature || hit.canvas.width !== w) {
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    paint(canvas.getContext('2d'));
    layers.set(key, { signature, canvas });
  }
  const c = layers.get(key).canvas;
  ctx.drawImage(c, crop.x, crop.y, crop.w, crop.h, crop.x, crop.y, crop.w, crop.h);
}
export const boardSignature = (tiles) =>
  tiles.map((t) => `${t.ice}|${t.terrain}|${t.prop || ''}`).join(';');
export const worldSignature = (lake, props) =>
  `${lake.sky.join(',')}|${lake.water}|${props ? 'props' : 'bare'}`;
