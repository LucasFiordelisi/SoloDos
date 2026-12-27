// Caja de diálogo: hasta 2 líneas por caja, una pulsación de A avanza una línea.
// Acepta un callback onComplete que se ejecuta al terminar todas las líneas.
export class Dialog {
  constructor(scene) {
    this.scene = scene;
    this.active = false;
    this.lines = [];
    this.index = 0;
    this.onComplete = null;

    this.bg = scene.add.rectangle(CX, 162, 300, 36, 0x000000);
    this.bg.setOrigin(0.5);
    this.bg.setDepth(100);
    this.bg.alpha = 0.85;
    this.bg.setStrokeStyle(2, 0xffffff);

    this.nameText = scene.add.text(20, 140, '', {
      fontSize: '8px',
      color: '#ffcc00',
    });
    this.nameText.setOrigin(0, 0);
    this.nameText.setDepth(101);

    this.text = scene.add.text(20, 148, '', {
      fontSize: '10px',
      color: '#ffffff',
      lineSpacing: 4,
    });
    this.text.setOrigin(0, 0.5);
    this.text.setDepth(101);

    this.hide();
  }

  show(lines, onComplete) {
    this.lines = lines;
    this.index = 0;
    this.onComplete = onComplete || null;
    this.active = true;
    this.bg.setVisible(true);
    this.nameText.setVisible(true);
    this.text.setVisible(true);
    this.render();
  }

  next() {
    if (!this.active) return false;
    this.index += 1;
    if (this.index >= this.lines.length) {
      this.hide();
      const cb = this.onComplete;
      this.onComplete = null;
      if (cb) cb();
      return false;
    }
    this.render();
    return true;
  }

  render() {
    const line = this.lines[this.index];
    if (!line) return;
    this.nameText.setText(line.speaker ? line.speaker.toUpperCase() : '');
    this.text.setText(line.text);
  }

  hide() {
    this.active = false;
    this.bg.setVisible(false);
    this.nameText.setVisible(false);
    this.text.setVisible(false);
  }
}
