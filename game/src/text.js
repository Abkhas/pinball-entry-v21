// Text helpers: one place for the canvas font stack, centred labels and
// the thousands separators the proof ledger and the HUD both need.
export function label(ctx, text, x, y, size, color, weight = 700) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Arial Narrow", Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function labelLeft(ctx, text, x, y, size, color, weight = 700) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.font = `${weight} ${size}px "Arial Narrow", Arial, sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y);
  ctx.restore();
}

export function fmt(n) {
  return Math.round(n).toLocaleString('en-US');
}
