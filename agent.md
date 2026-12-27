# agent.md: Juego pixel art “Una historia de dos”

## 1. Objetivo
Juego narrativo 2D en pixel art, jugable en el navegador (celular y PC). Cuenta la historia de una pareja adulta en 3 niveles. Duración: 8 a 12 minutos. Sin derrota ni puntaje. Textos en español rioplatense.

## 2. Stack
- HTML, CSS y JavaScript (módulos ES), sin backend ni paso de build.
- Phaser 4.2.1, versión fija: `https://cdn.jsdelivr.net/npm/phaser@4.2.1/dist/phaser.min.js`
- Usar la API de Phaser 4. No copiar ejemplos de Phaser 3 sin verificar compatibilidad.
- Desarrollo local: `python -m http.server 8000`
- Publicación: sitio estático (GitHub Pages o similar).

## 3. Estructura
```
index.html
css/style.css
js/main.js              # configuración y arranque
js/input.js             # teclado y táctil unificados
js/dialog.js            # caja de diálogo
js/interact.js          # zonas de interacción
js/scenes/Boot.js       # carga y generación de sprites
js/scenes/Title.js
js/scenes/Party.js      # capítulo 1
js/scenes/Distance.js   # capítulo 2
js/scenes/Together.js   # capítulo 3
js/scenes/Ending.js
js/data/dialogs.js      # todos los textos
assets/
```

## 4. Estilo visual y audio
- Resolución base 320×180, `pixelArt: true`, escalado `Scale.FIT`, sin suavizado.
- Tiles de 16×16; personajes de 16×24.
- Vista cenital 3/4. Caminata de 4 direcciones; poses extra: nadar, sentarse, leer, besarse.
- Ella (jugadora): cabello oscuro. Él: diseño claramente distinguible.
- Paleta limitada (máx. 32 colores). Fiesta: tarde cálida; parque: sol; cena: noche con velas.
- Primera versión: sprites generados por código (placeholders). Luego reemplazables por PNG sin tocar la lógica.
- Assets externos solo propios o CC0, registrados en `assets/CREDITS.md`.
- Música y sonidos opcionales, activados tras el primer toque, con botón de silencio.

## 5. Controles
| Acción | Celular | PC |
|---|---|---|
| Mover | Cruceta ↑ ↓ ← → en pantalla | W A S D |
| Interactuar / avanzar diálogo | Botón A | Espacio |

- Táctil con eventos `pointer`, soportando mover y pulsar A a la vez.
- Soltar, `pointercancel` o salir del botón detiene el movimiento.
- Botones de 48 px como mínimo, fuera del área principal de juego, respetando `safe-area-inset`.
- `touch-action: none`; evitar scroll, zoom y selección de texto.
- Vertical: juego arriba y controles abajo. Horizontal: controles a los costados.

## 6. Guion

### Capítulo 1: La fiesta
Se controla a la mujer.
1. Llega un auto gris y baja el chico.
2. Ella se acerca y lo saluda (A).
3. Caminan juntos a la pileta; él la sigue.
4. Charlan en el borde.
5. Entran al agua y nadan. Objetivo: llegar juntos a 3 puntos.
6. Salen, van a un rincón alejado de la gente y se sientan a charlar.
7. Se besan (A). Fundido.

### Capítulo 2: La distancia
1. Se despiden. Ella sigue su camino (lo controla el jugador).
2. En su casa piensa en él (globo con su imagen).
3. Ella toma el teléfono y le envía un mensaje (A).
4. Corte a un parque soleado: él está leyendo.
5. Recibe el mensaje, sonríe y aparece un corazón. Fin del capítulo.

### Capítulo 3: Juntos
1. Se encuentran y van a una cena romántica.
2. Conversan en la mesa, con 2 o 3 respuestas a elegir (↑ ↓ y A). No cambian el final.
3. Se enamoran.
4. Se mudan juntos: llevar 3 cajas a la casa.
5. En la casa planean el futuro. Pantalla final y opción de volver a jugar.

## 7. Reglas de implementación
- Cada capítulo es una secuencia de estados; un paso no avanza hasta cumplir el anterior.
- Mostrar un indicador sobre lo interactuable y un objetivo corto en pantalla.
- Bloquear movimiento durante diálogos y cinemáticas.
- Una pulsación de A avanza una sola línea.
- Diálogos de hasta 2 líneas por caja, definidos en `dialogs.js`.
- El acompañante no debe trabarse ni bloquear el paso.
- Guardar en `localStorage` el último capítulo alcanzado, con `try/catch`.
- Nombres configurables en `dialogs.js`; por defecto “Ella” y “Él”.

## 8. Plan de trabajo
Completar y probar cada hito antes del siguiente.
1. Base: escalado, escena vacía, movimiento con teclado y táctil.
2. Sistemas: colisiones, interacción, diálogos, transiciones.
3. Capítulo 1 completo con placeholders.
4. Capítulo 2.
5. Capítulo 3 y final.
6. Arte, animaciones y sonido.
7. Pruebas y publicación.

## 9. Criterios de aceptación
- Se completa de principio a fin solo con táctil y solo con teclado.
- Funciona en Chrome (Android), Safari (iOS) y navegadores de escritorio.
- Sin errores en consola ni bloqueos de progreso.
- Rotar el celular o cambiar de pestaña no rompe el juego ni deja teclas presionadas.
- Píxeles nítidos y texto legible en una pantalla de 360 px de ancho.

## 10. Forma de trabajo del agente
- Cambios pequeños, un hito por vez; informar qué se hizo y cómo probarlo.
- No agregar librerías ni mecánicas fuera de este documento sin consultar.
- No declarar algo probado si no se ejecutó.
