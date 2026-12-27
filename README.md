# Una historia de dos

Juego narrativo 2D en pixel art, jugable en el navegador (celular y PC). Cuenta la historia de una pareja adulta en 3 capítulos. Duración: 8 a 12 minutos. Sin derrota ni puntaje. Textos en español rioplatense.

Personajes: Ella (jugadora, cabello oscuro) y Él (diseño distinguible).

## Qué hace

El juego avanza en 3 capítulos, cada uno una secuencia de estados que se cumplen en orden:

- **Capítulo 1: La fiesta.** Controlás a Ella. Llega un auto gris y baja Él. Ella se acerca y lo saluda, caminan juntos a la pileta, charlan en el borde, nadan hasta llegar a 3 puntos juntos, salvan a un rincón y se besan.
- **Capítulo 2: La distancia.** Ella vuelve a casa, piensa en Él y le envía un mensaje. Él lo recibe en un parque soleado, sonríe y aparece un corazón.
- **Capítulo 3: Juntos.** Se encuentran y van a cenar. Conversan con opciones de respuesta (no cambian el final). Se enamoran, se mudan llevando 3 cajas a la casa y planean el futuro. Pantalla final con opción de volver a jugar.

El progreso se guarda en `localStorage` (último capítulo alcanzado).

## Stack

- HTML, CSS y JavaScript (módulos ES), sin backend ni paso de build.
- Phaser 4.2.1 (CDN): `https://cdn.jsdelivr.net/npm/phaser@4.2.1/dist/phaser.min.js`
- Desarrollo local: `python -m http.server 8000`
- Publicación: sitio estático (GitHub Pages o similar).

## Estructura del proyecto

```
index.html             # punto de entrada
css/style.css          # estilos (sin scroll, sin selección, touch-action none)
js/main.js             # configuración de Phaser, escenas y arranque
js/input.js            # entrada unificada: teclado (WASD/flechas) y táctil
js/dialog.js           # caja de diálogo (1 línea por pulsación de A/Espacio)
js/scenes/Boot.js      # placeholders de sprites generados por código
js/data/dialogs.js     # todos los textos y nombres configurables
package.json           # módulos ES
assets/                # (vacío) lugar para PNG/sonidos propios o CC0
```

Los sprites y sonidos de la primera versión son placeholders generados por código, reemplazables por PNG sin tocar la lógica.

## Cómo ejecutar localmente

1. Cloná o descargá este repositorio.
2. En la carpeta del proyecto, levantá un servidor local:

   ```bash
   python -m http.server 8000
   ```

3. Abrí en el navegador: `http://localhost:8000/`

Funciona en Chrome (Android), Safari (iOS) y navegadores de escritorio.

## Controles

| Acción | Celular | PC |
|---|---|---|
| Mover | Cruceta ↑ ↓ ← → en pantalla | W A S D |
| Interactuar / avanzar diálogo | Botón A | Espacio |

- Táctil con eventos `pointer`, soporta mover y pulsar A al mismo tiempo.
- Botones de al menos 48 px, fuera del área principal de juego, respetando `safe-area-inset`.
- `touch-action: none`; se evita scroll, zoom y selección de texto.
- Vertical: juego arriba y controles abajo. Horizontal: controles a los costados.

## Reglas de implementación

- Cada capítulo es una secuencia de estados; un paso no avanza hasta cumplir el anterior.
- Se muestra un indicador sobre lo interactuable y un objetivo corto en pantalla.
- El movimiento se bloquea durante diálogos y cinemáticas.
- Una pulsación de A avanza una sola línea de diálogo.
- Los diálogos tienen hasta 2 líneas por caja, definidos en `js/data/dialogs.js`.
- Los nombres son configurables en `js/data/dialogs.js`; por defecto “Ella” y “Él”.
- El acompañante no se traba ni bloquea el paso.

## Publicación

Sitio estático apto para GitHub Pages. Subí la rama `main` y activá GitHub Pages desde la configuración del repositorio.

## Créditos

Assets externos solo propios o CC0, registrados en `assets/CREDITS.md` (por crear al agregar assets externos). Música y sonidos opcionales, activados tras el primer toque, con botón de silencio (por implementar).
