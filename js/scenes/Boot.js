// Generación de placeholders por código (rectángulos de color, reemplazables por PNG).
export const CX = 160;
export const CY = 90;

export function makePerson(scene, x, y, tint) {
  const s = scene.add.rectangle(x, y, 10, 24, tint);
  s.setOrigin(0.5, 1);
  s.setDepth(10);
  return s;
}

export function makeRect(scene, x, y, w, h, tint, depth = 0) {
  const s = scene.add.rectangle(x, y, w, h, tint);
  s.setOrigin(0, 0);
  s.setDepth(depth);
  return s;
}

export function moverHacia(scene, sprite, tx, ty, vel, onLlegar) {
  const dx = tx - sprite.x;
  const dy = ty - sprite.y;
  const d = Math.sqrt(dx * dx + dy * dy);
  if (d > 2) {
    sprite.x += (dx / d) * vel;
    sprite.y += (dy / d) * vel;
    if (onLlegar) onLlegar(false);
  } else {
    sprite.x = tx;
    sprite.y = ty;
    if (onLlegar) onLlegar(true);
  }
  return d;
}
