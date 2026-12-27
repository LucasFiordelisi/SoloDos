import { Input } from './input.js';
import { Dialog } from './dialog.js';
import { NAMES, DIALOGS } from './data/dialogs.js';
import { CX, CY, makePerson, makeRect, moverHacia } from './scenes/Boot.js';

if (typeof Phaser === 'undefined') {
  console.error('Phaser no cargó. Revisá que el script de Phaser se cargó antes que main.js.');
}

const CONFIG = {
  width: 320,
  height: 180,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  pixelArt: true,
  backgroundColor: '#000000',
};

function dist2(a, b) {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return dx * dx + dy * dy;
}

// ---------------- Escena Boot ----------------

class Boot extends Phaser.Scene {
  preload() {}
  create() {
    this.scene.start('Title');
  }
}

// ---------------- Escena Title ----------------

class Title extends Phaser.Scene {
  create() {
    this.input.keyboard.on('keydown', (e) => Input.keyDown(e.code));
    this.input.keyboard.on('keyup', (e) => Input.keyUp(e.code));

    makeRect(this, 0, 0, 320, 180, 0x000000, 0);

    this.add.text(CX, 70, 'Una historia de dos', {
      fontSize: '14px',
      color: '#ffffff',
    }).setOrigin(0.5).setDepth(10);

    this.add.text(CX, 100, 'Lucas y Agos', {
      fontSize: '10px',
      color: '#ffcc00',
    }).setOrigin(0.5).setDepth(10);

    this.add.text(CX, 130, 'A / Espacio para iniciar', {
      fontSize: '9px',
      color: '#ffffff',
    }).setOrigin(0.5).setDepth(10);
  }

  update() {
    Input.update();
    if (Input.action) {
      let start = 'Party';
      try {
        const saved = localStorage.getItem('historia_capitulo');
        if (saved === 'Distance') start = 'Distance';
        else if (saved === 'Together') start = 'Together';
        else if (saved === 'Ending') start = 'Ending';
      } catch (e) {}
      this.scene.start(start);
    }
  }
}

// ---------------- Clase base de capítulo ----------------

class Chapter extends Phaser.Scene {
  constructor(key) {
    super(key);
    this.player = null;
    this.companion = null;
    this.dialog = null;
    this.step = 0;
    this.blocked = false;
    this.objetivoText = null;
    this.indicador = null;
    this.fondoRect = null;
    this.fadeDir = 0;
    this.fadeT = 0;
    this.fadeCallback = null;
  }

  create() {
    this.input.keyboard.on('keydown', (e) => Input.keyDown(e.code));
    this.input.keyboard.on('keyup', (e) => Input.keyUp(e.code));

    this.objetivoText = this.add.text(10, 6, '', {
      fontSize: '8px',
      color: '#ffffff',
    }).setDepth(200);

    this.dialog = new Dialog(this);

    this.iniciarCapitulo();
  }

  update() {
    Input.update();

    if (this.dialog.active) {
      if (Input.action) this.dialog.next();
      this.blocked = true;
    } else {
      this.blocked = false;
      if (!this.blocked && this.player) this.moverJugador();
    }

    if (this.fadeDir && this.fondoRect) {
      this.fadeT += 1;
      const t = Math.min(1, this.fadeT / 120);
      if (this.fadeDir === 1) {
        this.fondoRect.alpha = t;
        if (t >= 1) {
          if (this.fadeCallback) this.fadeCallback();
          this.fadeDir = 2;
          this.fadeT = 0;
        }
      } else if (this.fadeDir === 2) {
        this.fondoRect.alpha = 1 - t;
        if (t >= 1) {
          this.fadeDir = 0;
          this.fondoRect.alpha = 0;
        }
      }
    }

    this.ejecutarPaso();
  }

  moverJugador() {
    const speed = 40;
    let vx = Input.x * speed;
    let vy = Input.y * speed;
    if (vx !== 0 && vy !== 0) {
      const f = 0.7071;
      vx *= f;
      vy *= f;
    }
    const nx = this.player.x + vx;
    const ny = this.player.y + vy;
    const bx = Math.min(314, Math.max(6, nx));
    const by = Math.min(174, Math.max(6, ny));
    let fx = bx;
    let fy = by;
    if (this.companion && dist2(this.player, this.companion) < 400) {
      if (Math.abs(bx - this.companion.x) < 12 && Math.abs(by - this.companion.y) < 12) {
        fx = this.player.x;
        fy = this.player.y;
      }
    }
    this.player.x = fx;
    this.player.y = fy;
  }

  setObjetivo(txt) {
    if (this.objetivoText) this.objetivoText.setText(txt);
  }

  mostrarIndicador(x, y, color = 0xffcc00) {
    if (!this.indicador) {
      this.indicador = makeRect(this, x, y, 6, 6, color, 60);
    } else {
      this.indicador.x = x;
      this.indicador.y = y;
      this.indicador.setVisible(true);
    }
  }

  ocultarIndicador() {
    if (this.indicador) this.indicador.setVisible(false);
  }

  fundidoY(callback) {
    if (this.fadeDir) return;
    if (!this.fondoRect) {
      this.fondoRect = makeRect(this, 0, 0, 320, 180, 0x000000, 200);
      this.fondoRect.setOrigin(0, 0);
      this.fondoRect.alpha = 0;
    }
    this.fadeCallback = callback;
    this.fadeDir = 1;
    this.fadeT = 0;
  }

  guardarCapitulo(nombre) {
    try { localStorage.setItem('historia_capitulo', nombre); } catch (e) {}
  }

  iniciarCapitulo() {}
  ejecutarPaso() {}
}

// ---------------- Capítulo 1: La fiesta ----------------

class Party extends Chapter {
  constructor() { super('Party'); }

  iniciarCapitulo() {
    makeRect(this, 0, 0, 320, 100, 0x2e5a8a, 0);
    makeRect(this, 0, 100, 320, 80, 0x1a3a5a, 1);
    makeRect(this, 0, 130, 320, 50, 0x2e5a8a, 2);

    this.auto = makeRect(this, 100, 20, 40, 18, 0x8a8a8a, 3);
    this.player = makePerson(this, 50, 160, 0x4a4a4a);
    this.companion = makePerson(this, 120, 40, 0x6a6a6a);

    this.step = 0;
    this.autoBajando = false;
    this.nadoPuntos = [{ x: 100, y: 135 }, { x: 220, y: 135 }, { x: 160, y: 150 }];
    this.nadoIdx = 0;
    this.setObjetivo('Saluda al chico que baja del auto');
  }

  ejecutarPaso() {
    if (this.blocked) return;

    switch (this.step) {
      case 0:
        if (!this.autoBajando) {
          this.autoBajando = true;
          moverHacia(this, this.companion, 120, 100, 22);
        }
        if (dist2(this.companion, { x: 120, y: 100 }) < 100) {
          this.step = 1;
          this.setObjetivo('Acércate y salúdalo (A)');
          this.mostrarIndicador(this.companion.x, this.companion.y - 22);
        }
        break;

      case 1:
        this.mostrarIndicador(this.companion.x, this.companion.y - 22);
        if (dist2(this.player, this.companion) < 900 && Input.action) {
          this.blocked = true;
          this.ocultarIndicador();
          this.step = 2;
          this.showDialog(DIALOGS.fiesta_intro, () => {
            this.blocked = false;
            this.step = 3;
            this.setObjetivo('Caminan juntos a la pileta');
            this.mostrarIndicador(160, 132);
          });
        }
        break;

      case 3:
        moverHacia(this, this.companion, this.player.x, this.player.y, 18);
        if (this.player.y > 130 && this.companion.y > 122) {
          this.step = 4;
          this.ocultarIndicador();
          this.setObjetivo('Charlen en el borde de la pileta');
          this.showDialog(DIALOGS.fiesta_pileta, () => {
            this.step = 5;
            this.setObjetivo('Entren al agua y lleguen juntos a 3 puntos');
            this.nadoIdx = 0;
            this.mostrarIndicador(this.nadoPuntos[0].x, this.nadoPuntos[0].y, 0x00ff00);
          });
        }
        break;

      case 5: {
        const p = this.nadoPuntos[this.nadoIdx];
        moverHacia(this, this.player, p.x, p.y, 24);
        moverHacia(this, this.companion, p.x, p.y, 20);
        this.mostrarIndicador(p.x, p.y, 0x00ff00);
        if (dist2(this.player, p) < 400 && dist2(this.companion, p) < 400) {
          this.nadoIdx += 1;
          if (this.nadoIdx >= this.nadoPuntos.length) {
            this.step = 6;
            this.ocultarIndicador();
            this.setObjetivo('Salgan y sienten a charlar en un rincón');
            this.mostrarIndicador(280, 150);
          } else {
            this.mostrarIndicador(this.nadoPuntos[this.nadoIdx].x, this.nadoPuntos[this.nadoIdx].y, 0x00ff00);
          }
        }
        break;
      }

      case 6:
        moverHacia(this, this.player, 280, 150, 24);
        moverHacia(this, this.companion, 290, 150, 20);
        this.mostrarIndicador(280, 150);
        if (dist2(this.player, { x: 280, y: 150 }) < 400 && dist2(this.companion, { x: 290, y: 150 }) < 400) {
          this.step = 7;
          this.ocultarIndicador();
          this.setObjetivo('Se besan (A)');
          this.showDialog(DIALOGS.fiesta_besar, () => {
            this.step = 8;
            this.fundidoY(() => {
              this.guardarCapitulo('Distance');
              this.scene.start('Distance');
            });
          });
        }
        break;
    }
  }
}

// ---------------- Capítulo 2: La distancia ----------------

class Distance extends Chapter {
  constructor() { super('Distance'); }

  iniciarCapitulo() {
    makeRect(this, 0, 0, 320, 180, 0x121212, 0);
    this.player = makePerson(this, 60, 140, 0x4a4a4a);
    this.step = 0;
    this.setObjetivo('Llegá a tu casa');
    this.mostrarIndicador(290, 150);
  }

  ejecutarPaso() {
    if (this.blocked) return;
    switch (this.step) {
      case 0:
        this.mostrarIndicador(290, 150);
        if (dist2(this.player, { x: 290, y: 150 }) < 400) {
          this.step = 1;
          this.ocultarIndicador();
          this.setObjetivo('Ella piensa en él');
          this.showDialog(DIALOGS.distancia_casa, () => {
            this.step = 2;
            this.setObjetivo('Enviale un mensaje (A)');
            this.mostrarIndicador(this.player.x, this.player.y - 22);
          });
        }
        break;
      case 1:
        this.mostrarIndicador(this.player.x, this.player.y - 22);
        if (Input.action) {
          this.blocked = true;
          this.step = 2;
        }
        break;
      case 2:
        this.fundidoY(() => {
          this.guardarCapitulo('Together');
          this.scene.start('Together');
        });
        this.step = 3;
        break;
    }
  }
}

// ---------------- Capítulo 3: Juntos ----------------

class Together extends Chapter {
  constructor() { super('Together'); }

  iniciarCapitulo() {
    makeRect(this, 0, 0, 320, 180, 0x3a5a3a, 0);
    this.player = makePerson(this, 60, 140, 0x4a4a4a);
    this.companion = makePerson(this, 260, 140, 0x6a6a6a);
    this.step = 0;
    this.setObjetivo('Se encuentran y van a cenar');
  }

  ejecutarPaso() {
    if (this.blocked) return;
    switch (this.step) {
      case 0:
        moverHacia(this, this.player, 160, 140, 20);
        moverHacia(this, this.companion, 160, 140, 15);
        this.mostrarIndicador(160, 118);
        if (dist2(this.player, this.companion) < 400) {
          this.step = 1;
          this.ocultarIndicador();
          this.setObjetivo('Cena romántica');
          this.showDialog(DIALOGS.juntos_cena_1, () => {
            this.step = 2;
            this.setObjetivo('Se enamoran y se mudan juntos');
            this.showDialog(DIALOGS.juntos_cena_2, () => {
              this.step = 3;
              this.iniciarMudanza();
            });
          });
        }
        break;
      case 3:
        this.ejecutarMudanza();
        break;
    }
  }

  iniciarMudanza() {
    this.setObjetivo('Lleven 3 cajas a la casa');
    this.cajasEntregadas = 0;
    this.caja = makeRect(this, 100, 140, 8, 8, 0xaaaaaa, 10);
    this.casa = makeRect(this, 270, 130, 8, 8, 0xffcc00, 50);
    this.mostrarIndicador(this.casa.x, this.casa.y, 0xffcc00);
  }

  ejecutarMudanza() {
    this.mostrarIndicador(this.casa.x, this.casa.y, 0xffcc00);
    if (dist2(this.caja, this.player) < 100 && Input.action) {
      this.cargando = true;
    }
    if (this.cargando) {
      moverHacia(this, this.caja, this.player.x, this.player.y, 16);
      if (dist2(this.caja, this.casa) < 200) {
        this.cajasEntregadas += 1;
        this.caja.x = 100 + this.cajasEntregadas * 28;
        this.caja.y = 140;
        this.cargando = false;
        if (this.cajasEntregadas >= 3) {
          this.caja.destroy();
          this.casa.destroy();
          this.ocultarIndicador();
          this.step = 4;
          this.setObjetivo('Planean el futuro');
          this.showDialog(DIALOGS.juntos_final, () => {
            this.step = 5;
            this.fundidoY(() => {
              this.guardarCapitulo('Ending');
              this.scene.start('Ending');
            });
          });
        }
      }
    }
  }
}

// ---------------- Escena Ending ----------------

class Ending extends Phaser.Scene {
  create() {
    this.input.keyboard.on('keydown', (e) => Input.keyDown(e.code));
    this.input.keyboard.on('keyup', (e) => Input.keyUp(e.code));

    makeRect(this, 0, 0, 320, 180, 0x000000, 0);

    this.add.text(CX, 80, 'Fin', {
      fontSize: '14px',
      color: '#ffffff',
    }).setOrigin(0.5).setDepth(10);

    this.add.text(CX, 100, 'Lucas y Agos', {
      fontSize: '10px',
      color: '#ffcc00',
    }).setOrigin(0.5).setDepth(10);

    this.add.text(CX, 130, 'A / Espacio para volver a jugar', {
      fontSize: '9px',
      color: '#ffffff',
    }).setOrigin(0.5).setDepth(10);
  }

  update() {
    Input.update();
    if (Input.action) {
      try { localStorage.removeItem('historia_capitulo'); } catch (e) {}
      this.scene.start('Title');
    }
  }
}

// ---------------- Arranque ----------------

const game = new Phaser.Game({
  ...CONFIG,
  parent: 'game',
  scene: [Boot, Title, Party, Distance, Together, Ending],
});

export default game;
