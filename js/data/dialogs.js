// Textos del juego en español rioplatense.
// Nombres configurables; por defecto "Ella" y "Él".
export const NAMES = {
  ella: "Ella",
  el: "Él",
};

export const DIALOGS = {
  // Capítulo 1: La fiesta
  fiesta_intro: [
    { speaker: "ella", text: "¿Viste quién llegó?" },
    { speaker: "ella", text: "Hola, soy " + NAMES.ella + "." },
  ],
  fiesta_pileta: [
    { speaker: "el", text: "Buena onda esta pileta." },
    { speaker: "ella", text: "Sí, viene genial." },
  ],
  fiesta_besar: [
    { speaker: "ella", text: "..." },
  ],

  // Capítulo 2: La distancia
  distancia_casa: [
    { speaker: "ella", text: "Pienso en él." },
    { speaker: "ella", text: "Le mando un mensaje." },
  ],
  distancia_parque: [
    { speaker: "el", text: "Un mensaje... qué lindo." },
  ],

  // Capítulo 3: Juntos
  juntos_cena_1: [
    { speaker: "el", text: "Estás muy linda esta noche." },
  ],
  juntos_cena_2: [
    { speaker: "ella", text: "Gracias. También te ves bien." },
  ],
  juntos_mudanza: [
    { speaker: "ella", text: "Última caja, llegamos." },
  ],
  juntos_final: [
    { speaker: "ella", text: "Planeemos el futuro." },
    { speaker: "el", text: "Juntos." },
  ],
};
