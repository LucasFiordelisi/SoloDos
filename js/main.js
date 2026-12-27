import { Input } from './input.js';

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

class Boot extends Phaser.Scene {
  preload() {
    // Hito 1: escena vacia, sin assets todavia (placeholders por codigo).
  }

  create() {
    this.scene.start('Title');
  }
}

class Title extends Phaser.Scene {
  create() {
    this.input.keyboard.on('keydown', (event) => Input.keyDown(event.code));
    this.input.keyboard.on('keyup', (event) => Input.keyUp(event.code));

    this.add.text(160, 90, 'Una historia de dos', {
      fontSize: '16px',
      color: '#ffffff',
    }).setOrigin(0.5);

    this.add.text(160, 110, 'Presiona A / Espacio para iniciar', {
      fontSize: '10px',
      color: '#ffffff',
    }).setOrigin(0.5);
  }

  update() {
    Input.update();
    if (Input.action) {
      this.scene.start('Party');
    }
  }
}

class Party extends Phaser.Scene {
  create() {
    this.add.text(160, 90, 'Capitulo 1: La fiesta', {
      fontSize: '12px',
      color: '#ffffff',
    }).setOrigin(0.5);
    this.add.text(160, 110, 'WASD para mover', {
      fontSize: '10px',
      color: '#ffffff',
    }).setOrigin(0.5);
  }

  update() {
    Input.update();
  }
}

const game = new Phaser.Game({
  ...CONFIG,
  parent: 'game',
  scene: [Boot, Title, Party],
});

export default game;
