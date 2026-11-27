/* Unidad 6: accesibilidad. El programa pide WCAG 2.1 AA; se sigue la recomendación del W3C (2018) y la ISO 9241.
   En Argentina, la Ley 26.653 (2010) obliga a los sitios del Estado y concesionarias a cumplir pautas de accesibilidad. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'wcag',
    module: 'm10',
    title: 'Accesibilidad: WCAG 2.1 AA',
    keywords: 'accesibilidad WCAG 2.1 W3C WAI POUR perceptible operable comprensible robusto niveles A AA AAA contraste 4.5 3 texto alternativo teclado foco visible uso del color etiquetas errores redimensionar 200 % reflow 320 lector de pantalla NVDA VoiceOver TalkBack ARIA Ley 26.653 ISO 9241 discapacidad permanente temporal situacional',
    tldr: 'Accesible es lo que <strong>todas las personas</strong> pueden usar, sin importar sus capacidades. Las <strong>WCAG 2.1</strong> (W3C, 2018) organizan los requisitos en cuatro principios, <mark>POUR: perceptible, operable, comprensible y robusto</mark>, con criterios de nivel A, AA y AAA. La materia pide <strong>AA</strong>: por ejemplo, contraste de <strong>4,5:1</strong> para el texto normal, todo operable con teclado y foco visible, y no transmitir información solo con color. En Argentina rige la <strong>Ley 26.653</strong>.',
    goals: ['Explicar los cuatro principios POUR.', 'Diferenciar los niveles A, AA y AAA.', 'Aplicar los criterios AA más frecuentes, en especial el contraste.', 'Revisar una pantalla con teclado y lector de pantalla.'],
    body: `
      <h2>Por qué</h2>
      <p>La discapacidad no es solo permanente: también es <strong>temporal</strong> (un brazo enyesado) y <strong>situacional</strong> (el sol sobre la pantalla, un bebé en brazos, un lugar ruidoso). Lo que se diseña para una persona ciega sirve también a quien maneja y escucha. Accesible es una de las 7 facetas de Morville, y la clase de presentación la pone como condición, no como extra.</p>
      ${def('WCAG', 'Web Content Accessibility Guidelines: las pautas del W3C para que el contenido web sea accesible. La versión 2.1 es de 2018.', 'World Wide Web Consortium (W3C)')}

      <h2>POUR</h2>
      ${table(['Principio', 'Significa', 'Ejemplos de criterios'], [
        ['<strong>Perceptible</strong>', 'La información se puede percibir con algún sentido.', 'Texto alternativo en imágenes (1.1.1, A); subtítulos; no usar solo el color (1.4.1, A); contraste mínimo (1.4.3, AA).'],
        ['<strong>Operable</strong>', 'Se puede manejar con distintos medios.', 'Todo usable con teclado (2.1.1, A); foco visible (2.4.7, AA); tiempo suficiente; nada que destelle.'],
        ['<strong>Comprensible</strong>', 'Se entiende el contenido y el funcionamiento.', 'Etiquetas e instrucciones (3.3.2, A); errores identificados y explicados (3.3.1, A); comportamiento predecible.'],
        ['<strong>Robusto</strong>', 'Funciona con distintas tecnologías, incluidas las de asistencia.', 'Nombre, rol y valor de cada control (4.1.2, A): que el lector de pantalla sepa qué es y qué hace.'],
      ])}
      ${note('<strong>A</strong> es lo mínimo, <strong>AA</strong> es el estándar que piden la materia y la mayoría de las leyes, <strong>AAA</strong> es el más exigente. Para cumplir AA hay que cumplir también todos los A.', 'exam')}

      <h2>Contraste</h2>
      ${table(['Elemento', 'AA', 'AAA'], [['Texto normal', '4,5:1', '7:1'], ['Texto grande (24 px, o 18,66 px en negrita)', '3:1', '4,5:1'], ['Componentes de interfaz y gráficos (1.4.11)', '3:1', '—']])}
      ${lab(0)}
      ${note('Esta guía se prueba a sí misma: sus pruebas automáticas verifican que los colores de texto de ambos temas cumplan 4,5:1 sobre su fondo.', 'tip')}

      <h2>Otros criterios AA que se olvidan seguido</h2>
      ${terms([
        ['Uso del color (1.4.1, A)', 'Un estado no se puede comunicar solo con color: verde, ámbar y rojo, además, con texto o ícono (como pidió el grupo LUMEN en su prompt).'],
        ['Redimensionar el texto (1.4.4, AA)', 'Se puede agrandar al 200 % sin perder contenido.'],
        ['Reflow (1.4.10, AA)', 'A 320 px de ancho no hace falta desplazarse en dos direcciones: el diseño mobile first ayuda.'],
        ['Foco visible (2.4.7, AA)', 'Al navegar con Tab, siempre se ve dónde está el foco.'],
        ['Etiquetas (3.3.2, A)', 'Cada campo tiene una etiqueta visible; el placeholder no la reemplaza.'],
      ])}

      <h2>Cómo revisar una pantalla</h2>
      ${flow('Recorrerla solo con el teclado (Tab, Shift + Tab, Enter, Espacio): ¿se llega a todo? ¿se ve el foco?', 'Escucharla con un lector de pantalla (NVDA en Windows, VoiceOver en Mac y iPhone, TalkBack en Android).', 'Medir el contraste de cada combinación de texto y fondo.', 'Agrandar el texto al 200 % y achicar la ventana a 320 px.', 'Revisar imágenes (texto alternativo), formularios (etiquetas, errores) y que nada dependa solo del color.', 'Complementar con herramientas automáticas (Lighthouse, WAVE), que detectan cerca de un tercio de los problemas.')}
      ${note('En Argentina, la <strong>Ley 26.653</strong> (2010) obliga a los organismos del Estado nacional, a las empresas concesionarias de servicios públicos y a sus contratistas a que sus sitios sean accesibles, tomando como referencia las pautas WCAG.', 'tip')}`,
    labs: [
      { type: 'contraste', title: 'Medí el contraste', intro: 'Probá el gris claro que tanto se usa para el texto secundario: ¿pasa AA? Buscá el gris más claro que sí pase sobre blanco.' },
      { type: 'clasificar', title: '¿Qué principio POUR se viola?', categorias: ['Perceptible', 'Operable', 'Comprensible', 'Robusto'],
        items: [
          { t: 'Una foto de producto sin texto alternativo.', c: 0, e: 'Quien no ve la imagen no recibe la información.' },
          { t: 'El menú solo se abre al pasar el mouse por encima.', c: 1, e: 'No se puede operar con teclado.' },
          { t: 'Un error dice solo “Dato inválido”, sin decir cuál ni cómo corregirlo.', c: 2, e: 'No se entiende qué pasó.' },
          { t: 'Un botón hecho con un div sin rol ni nombre: el lector lo anuncia como “grupo”.', c: 3, e: 'La tecnología de asistencia no sabe qué es.' },
          { t: 'Los campos obligatorios se marcan solo en rojo.', c: 0, e: 'Información solo por color.' },
          { t: 'Al navegar con Tab no se ve dónde está el foco.', c: 1, e: 'Foco visible: 2.4.7.' },
        ] },
    ],
    quiz: [
      { q: '¿Qué significa POUR?', o: ['Perceptible, operable, comprensible y robusto', 'Práctico, ordenado, útil y rápido', 'Prototipo, objetivo, usuario y resultado', 'Primario, opcional, único y redundante'], a: 0, e: 'Los cuatro principios de las WCAG.' },
      { q: '¿Qué contraste mínimo pide AA para el texto normal?', o: ['4,5:1', '3:1', '7:1', '21:1'], a: 0, e: '3:1 es para texto grande y componentes; 7:1 es AAA.' },
      { q: 'Marcar un estado solo con color verde o rojo viola el criterio de…', o: ['uso del color: hay que sumar texto o ícono', 'contraste mínimo', 'foco visible', 'reflow'], a: 0, e: '1.4.1, nivel A.' },
      { q: 'Para cumplir el nivel AA hay que cumplir…', o: ['todos los criterios A y AA', 'solo los AA', 'solo los A', 'los AAA'], a: 0, e: 'Los niveles son acumulativos.' },
      { q: 'Una persona con un brazo enyesado tiene una discapacidad…', o: ['temporal', 'permanente', 'situacional', 'ninguna'], a: 0, e: 'La situacional depende del contexto (sol, ruido).' },
      { q: '¿Qué ley argentina exige accesibilidad web a los organismos del Estado?', o: ['La Ley 26.653', 'La Ley 25.326', 'La Ley 26.388', 'La Ley 11.723'], a: 0, e: 'La 25.326 es de protección de datos personales.' },
    ],
  },
];
