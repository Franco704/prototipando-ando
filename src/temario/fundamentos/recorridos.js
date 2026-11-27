/* Unidad 4: mapas de recorrido. El programa nombra customer journey map, pain points y problem statement; como el material de lectura
   de esta unidad todavía no está en la carpeta de la cursada, la lección sigue a Nielsen Norman Group (Kaplan, 2016; Gibbons, 2018). */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'customer-journey-map',
    module: 'm5',
    title: 'Customer journey map y puntos de dolor',
    keywords: 'customer journey map mapa de recorrido actor escenario expectativas etapas fases acciones pensamientos emociones curva emocional puntos de contacto touchpoints canales puntos de dolor pain points oportunidades momentos de la verdad estado actual futuro service blueprint problem statement cómo podríamos how might we HMW',
    tldr: 'Un <strong>customer journey map</strong> visualiza el recorrido de una persona para lograr un objetivo: sus <strong>etapas</strong>, lo que <strong>hace</strong>, <strong>piensa</strong> y <strong>siente</strong> en cada una, y los <strong>puntos de contacto</strong> con el producto. La <mark>curva emocional</mark> muestra los valles: los <strong>puntos de dolor</strong>, donde están las oportunidades. Cada dolor se reformula como una pregunta “<strong>¿Cómo podríamos…?</strong>” que abre la ideación sin cerrarla en una solución.',
    goals: ['Enumerar los componentes de un customer journey map.', 'Construir la curva emocional y encontrar los puntos de dolor.', 'Diferenciar un mapa del estado actual y uno del estado futuro.', 'Convertir un punto de dolor en una pregunta “¿Cómo podríamos…?”.'],
    body: `
      ${note('El programa de la materia ubica acá el customer journey map, los puntos de dolor y la declaración del problema. Como el material de lectura de esta unidad todavía no está en la carpeta de la cursada, la lección sigue la bibliografía de Nielsen Norman Group. Cuando llegue el material de la cátedra, vale lo que diga.', 'warn')}
      <h2>Qué es</h2>
      ${def('Customer journey map', 'Una visualización del proceso que atraviesa una persona para lograr un objetivo, contada como una línea de tiempo con sus acciones, pensamientos y emociones.', 'Sarah Gibbons, Nielsen Norman Group')}
      <p>Se construye <strong>con evidencia</strong> (entrevistas, observación, datos de uso), no con suposiciones, y para <strong>un</strong> actor y <strong>un</strong> escenario: el de la user persona.</p>
      ${table(['Componente', 'Qué incluye'], [
        ['<strong>Actor</strong>', 'La persona cuyo recorrido se mapea (la user persona).'],
        ['<strong>Escenario y expectativas</strong>', 'La situación y el objetivo: “deshacerse de un celular viejo sin riesgo para sus datos”.'],
        ['<strong>Etapas</strong>', 'Las fases del recorrido, de izquierda a derecha.'],
        ['<strong>Acciones, pensamientos y emociones</strong>', 'Qué hace, qué se pregunta (frases textuales de las entrevistas) y cómo se siente en cada etapa: la <strong>curva emocional</strong>.'],
        ['<strong>Puntos de contacto y canales</strong>', 'Dónde interactúa con la organización o el producto: sitio, app, local, teléfono.'],
        ['<strong>Oportunidades</strong>', 'Lo que el equipo puede mejorar, y quién es responsable.'],
      ])}

      <h2>La curva emocional</h2>
      <p>La emoción sube y baja a lo largo del recorrido. Los <strong>valles</strong> son los <strong>puntos de dolor</strong> (<em>pain points</em>): donde la persona se frustra, duda o abandona. El valle más profundo suele ser el <strong>momento de la verdad</strong>, donde se gana o se pierde a la persona.</p>
      ${lab(0)}
      ${table(['Mapa', 'Para qué'], [['<strong>Estado actual</strong>', 'Documenta cómo es la experiencia hoy y dónde duele: es investigación.'], ['<strong>Estado futuro</strong>', 'Imagina cómo debería ser con la solución: es diseño, y se valida después.']])}
      ${note('Un journey map mira la experiencia desde el usuario. Si además se mapean los procesos internos que la sostienen (lo que pasa “detrás del mostrador”), se llama <strong>service blueprint</strong>.', 'tip')}

      <h2>Del dolor a la pregunta</h2>
      <p>Cada punto de dolor se convierte en una pregunta <strong>“¿Cómo podríamos…?”</strong> (<em>How Might We</em>). Es lo bastante amplia para admitir muchas ideas y lo bastante concreta para guiarlas:</p>
      ${table(['Punto de dolor', '¿Cómo podríamos…?'], [
        ['El punto de reciclaje queda lejos y atiende en horario laboral.', '¿Cómo podríamos hacer que entregar un celular entre en el recorrido de todos los días?'],
        ['Teme que alguien recupere sus fotos.', '¿Cómo podríamos darle evidencia de que sus datos se borraron?'],
        ['No sabe quién recibe el equipo.', '¿Cómo podríamos hacer visible quién se hace cargo y qué pasa después?'],
      ])}
      ${note('Ni muy amplia (“¿cómo podríamos salvar el planeta?”) ni con la solución adentro (“¿cómo podríamos hacer una app de QR?”). La pregunta abre la ideación; la declaración del problema y el POV la orientan.', 'exam')}
      ${flow('Elegir la persona y el escenario.', 'Listar las etapas a partir de las entrevistas.', 'Completar acciones, pensamientos (con frases textuales) y emociones.', 'Trazar la curva y marcar los puntos de dolor.', 'Escribir oportunidades y preguntas “¿Cómo podríamos…?”.', 'Compartirlo con el equipo y usarlo para priorizar.')}`,
    labs: [{ type: 'journey', title: 'La curva emocional de Julián', intro: 'El recorrido actual de la user persona del caso LUMEN para deshacerse de un celular viejo. Ajustá la emoción de cada etapa y mirá dónde quedan los puntos de dolor.' }],
    exercises: [
      { title: 'Del journey a la oportunidad', level: 2, prompt: '<p>En un journey map de inscripción a materias, el valle más profundo es: “La página se cae a las 8, cuando abre la inscripción, y pierde el lugar en la comisión que quería”. Escribí una pregunta “¿Cómo podríamos…?” bien formulada y otra mal formulada, explicando por qué.</p>', solution: '<p><strong>Bien:</strong> “¿Cómo podríamos hacer que los estudiantes se sientan seguros de conseguir lugar aunque se inscriban muchos al mismo tiempo?”: apunta a la emoción y al problema, y admite muchas soluciones (turnos, preinscripción, lista de espera, escalar servidores).</p><p><strong>Mal:</strong> “¿Cómo podríamos agregar más servidores?”: trae la solución adentro y cierra la ideación. O “¿Cómo podríamos mejorar la facultad?”: tan amplia que no orienta nada.</p>' },
    ],
    quiz: [
      { q: '¿Qué muestra la curva emocional de un journey map?', o: ['Cómo se siente la persona en cada etapa; los valles son los puntos de dolor', 'La cantidad de usuarios por etapa', 'El presupuesto del proyecto', 'La jerarquía del mapa de sitio'], a: 0, e: 'Los valles marcan dónde están las oportunidades.' },
      { q: 'Un journey map se construye…', o: ['con evidencia de la investigación, para un actor y un escenario', 'con lo que el equipo imagina', 'para todos los usuarios a la vez', 'después del lanzamiento solamente'], a: 0, e: 'La user persona en un escenario concreto.' },
      { q: 'Si se mapean además los procesos internos que sostienen la experiencia, se trata de un…', o: ['service blueprint', 'mapa de empatía', 'user flow', 'card sorting'], a: 0, e: 'Lo que pasa detrás del mostrador.' },
      { q: '¿Cuál es una buena pregunta “¿Cómo podríamos…?”?', o: ['¿Cómo podríamos darle evidencia de que sus datos se borraron?', '¿Cómo podríamos hacer una app con QR?', '¿Cómo podríamos salvar el planeta?', '¿Cómo podríamos vender más?'], a: 0, e: 'Concreta, centrada en la persona y sin la solución adentro.' },
      { q: 'Un mapa del estado futuro…', o: ['imagina la experiencia con la solución y se valida después', 'documenta cómo es hoy', 'reemplaza a las entrevistas', 'muestra solo lo técnico'], a: 0, e: 'El del estado actual es investigación.' },
    ],
  },
];
