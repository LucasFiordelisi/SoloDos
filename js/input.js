// Entrada unificada: teclado (WASD + flechas) y táctil.
// Expone estado de movimiento y acción interactuar/avanzar (A / Espacio).
export const Input = {
  // direccion normalizada {-1, 0, 1} para x e y
  x: 0,
  y: 0,
  // si se presiono interactuar esta frame
  action: false,
  _keys: new Set(),
  _justAction: false,

  update() {
    this.x = 0;
    this.y = 0;
    this.action = this._justAction;
    this._justAction = false;
    if (this._keys.has('ArrowUp') || this._keys.has('w') || this._keys.has('W')) this.y -= 1;
    if (this._keys.has('ArrowDown') || this._keys.has('s') || this._keys.has('S')) this.y += 1;
    if (this._keys.has('ArrowLeft') || this._keys.has('a') || this._keys.has('A')) this.x -= 1;
    if (this._keys.has('ArrowRight') || this._keys.has('d') || this._keys.has('D')) this.x += 1;
  },

  keyDown(code) {
    this._keys.add(code);
    if (code === ' ' || code === 'Enter') this._justAction = true;
  },

  keyUp(code) {
    this._keys.delete(code);
  },

  setAction(value) {
    this._justAction = this._justAction || value;
  },
};
