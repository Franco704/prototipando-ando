/* Unidad 6, segunda parte: wireframes y prototipos. TP 4 del grupo LUMEN (prototipo con Google Stitch); teoría de fidelidad según NN/g. */
import { note, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'wireframes-y-prototipos',
    module: 'm8',
    title: 'Wireframes y prototipos',
    keywords: 'boceto sketch wireframe mockup prototipo fidelidad baja media alta papel Figma componentes modo prototipo conexiones Google Stitch IA prompt mobile first 390 844 iterar rutas rojas diseño iterativo prototipado en papel',
    tldr: 'La <strong>fidelidad</strong> dice cuánto se parece un diseño al producto final. El <strong>boceto</strong> y el <strong>wireframe</strong> (baja fidelidad: estructura y jerarquía, sin diseño visual) validan la arquitectura; el <strong>mockup</strong> agrega lo visual; el <strong>prototipo</strong> agrega la interacción. Se empieza barato y se sube de fidelidad solo cuando la estructura funciona: <mark>“no podés tener el diseño correcto hasta que tenés el diseño correcto”</mark>. Las herramientas de IA aceleran, pero el prompt sale del POV, el MVP y el mapa de sitio.',
    goals: ['Diferenciar boceto, wireframe, mockup y prototipo.', 'Elegir la fidelidad según lo que se quiere probar.', 'Armar un prototipo navegable con sus estados.', 'Escribir un prompt de prototipo con las restricciones del proyecto.'],
    body: `
      <h2>De baja a alta fidelidad</h2>
      ${table(['Artefacto', 'Qué tiene', 'Qué permite probar'], [
        ['<strong>Boceto</strong> (sketch)', 'Dibujo rápido a mano.', 'Ideas y alternativas, en minutos.'],
        ['<strong>Wireframe</strong>', 'Estructura de la pantalla: cajas, jerarquía, contenido real o aproximado, sin color ni estilo.', 'Arquitectura, jerarquía y flujo.'],
        ['<strong>Mockup</strong>', 'El diseño visual estático: color, tipografía, íconos.', 'La UI: consistencia, contraste, estética.'],
        ['<strong>Prototipo</strong>', 'Pantallas conectadas que responden a la interacción (de papel o digital).', 'La tarea completa con usuarios.'],
      ])}
      ${note('David Travis recomienda postergar la codificación con <strong>prototipos en papel</strong>: se le muestra al usuario una interfaz de papel, se le piden tareas y “aprieta” los botones como si fuera real. Primero el papel asegura una arquitectura correcta; después, los prototipos electrónicos ayudan con lo visual. Y generar muchas ideas, probarlas, combinar lo mejor y repetir.', 'tip')}
      ${lab(0)}

      <h2>Un prototipo que se pueda probar</h2>
      ${flow('Partir de la tarea principal y su user flow.', 'Una pantalla por paso, <strong>incluidos los estados</strong> (vacío, error, pendiente, confirmación).', 'Los mismos encabezados, navegación y componentes en todas las pantallas: consistencia.', 'Nombrar cada botón como su acción (“Descargar comprobante de borrado”, no “Aceptar”).', 'Conectar cada disparador con su destino (en Figma, en el modo prototipo).', 'Probarlo con personas del perfil y anotar dónde dudan.')}
      <h3>Prototipar con IA</h3>
      <p>En el TP 4, el grupo LUMEN generó las pantallas con <strong>Google Stitch</strong> y las animó con Google AI Studio. Lo que hizo funcionar el resultado fue el prompt, que traía todo lo decidido antes:</p>
      ${terms([['Formato y objetivo', 'Mobile first (390 × 844) y “probar el recorrido, no el diseño visual”: estética simple y neutra.'], ['Persona y POV', 'Julián, su necesidad y su miedo, para que los textos le hablen a él.'], ['Alcance', 'Solo las siete funciones imprescindibles del MVP: “sin recompensas, puntos, rankings ni estadísticas”.'], ['Estructura', 'El mapa de sitio validado como navegación inferior de tres pestañas.'], ['Pantallas y conexiones', 'Una pantalla por paso con nombre exacto, y cada conexión como disparador → acción → destino.'], ['Reglas', 'Los estados con color <strong>y</strong> texto o ícono (no solo color), y nunca una constancia de éxito si el borrado no se verificó.']])}
      ${note('La IA no decide: ejecuta las decisiones del proceso. Un prompt sin POV, sin MVP y sin mapa de sitio da pantallas lindas para el problema equivocado. Y lo generado se prueba con usuarios como cualquier prototipo.', 'exam')}
      <p>Al probarlo con seis personas, una dijo: “los colores de estado deberían ocupar todo el nombre, si no, los confundo con un botón”. Es un hallazgo de usabilidad concreto: la etiqueta de estado parecía interactiva. El grupo decidió colorear la tarjeta completa.</p>`,
    labs: [{
      type: 'clasificar', title: '¿Qué fidelidad conviene?', categorias: ['Boceto', 'Wireframe', 'Mockup', 'Prototipo navegable'],
      items: [
        { t: 'Explorar ocho ideas para la pantalla de inicio en diez minutos.', c: 0, e: 'Rápido y descartable: Crazy 8’s.' },
        { t: 'Validar si la jerarquía de la pantalla de estado se entiende, sin distraerse con colores.', c: 1, e: 'Estructura sin diseño visual.' },
        { t: 'Revisar si el contraste y la tipografía cumplen WCAG.', c: 2, e: 'Hace falta el diseño visual.' },
        { t: 'Ver si cinco usuarios logran descargar el comprobante sin ayuda.', c: 3, e: 'La tarea completa, con interacción.' },
        { t: 'Decidir qué secciones lleva la navegación inferior.', c: 1, e: 'Arquitectura y navegación.' },
      ],
    }],
    quiz: [
      { q: 'Un wireframe…', o: ['muestra la estructura y la jerarquía de una pantalla, sin diseño visual', 'es el diseño final con colores', 'es código funcionando', 'es una encuesta'], a: 0, e: 'Baja fidelidad: estructura antes que estilo.' },
      { q: '¿Qué agrega un prototipo respecto de un mockup?', o: ['La interacción: pantallas conectadas', 'Los colores', 'La investigación', 'El texto'], a: 0, e: 'El mockup es visual y estático.' },
      { q: '¿Por qué conviene empezar en baja fidelidad?', o: ['Porque es barato cambiar la estructura antes de invertir en lo visual', 'Porque los usuarios prefieren el papel', 'Porque Figma es caro', 'No conviene: hay que empezar en alta'], a: 0, e: 'El papel asegura una arquitectura correcta.' },
      { q: 'En un prompt para generar un prototipo con IA, lo más importante es incluir…', o: ['las decisiones del proceso: POV, funciones del MVP, mapa de sitio y conexiones', 'una paleta de colores llamativa', 'la mayor cantidad de funciones posible', 'el nombre de la herramienta'], a: 0, e: 'La IA ejecuta lo que ya se decidió.' },
      { q: '“Los colores de estado los confundo con un botón” es un hallazgo de…', o: ['usabilidad: un elemento parece interactivo sin serlo', 'accesibilidad de contraste', 'benchmarking', 'investigación secundaria'], a: 0, e: 'Afecta la affordance del elemento.' },
    ],
  },
];
