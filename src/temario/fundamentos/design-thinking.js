/* Unidad 2: Design Thinking, Design Sprint y Lean UX. Material de lectura de la Unidad 2 y TP 1. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'design-thinking',
    module: 'm2',
    title: 'Design Thinking: las cinco etapas',
    keywords: 'brief design thinking empatizar definir idear prototipar testear iterativo pensamiento divergente convergente entrevista cualitativa observación directa shadowing declaración de problema reajustada POV punto de vista usuario necesidad insight Martín Bariloche matriz de ideación impacto factibilidad originalidad innovación realizabilidad brainstorming',
    tldr: 'Design Thinking es una metodología creativa y centrada en las personas con cinco etapas iterativas: <strong>empatizar, definir, idear, prototipar y testear</strong>. Alterna momentos <mark>divergentes</mark> (abrir: muchas opciones sin juzgar) y <mark>convergentes</mark> (cerrar: elegir con criterio). En Definir se escribe el <strong>POV</strong>: usuario, necesidad e insight. En Idear, la <strong>Matriz de Ideación</strong> puntúa impacto, factibilidad y originalidad, y cruza innovación con realizabilidad. Volver atrás no es fracasar: es como funciona.',
    goals: ['Explicar las cinco etapas y el tipo de pensamiento de cada una.', 'Aplicar la entrevista cualitativa y la observación directa.', 'Reformular una declaración de problema con su dimensión emocional o social.', 'Redactar un POV con usuario, necesidad e insight.', 'Priorizar ideas con la Matriz de Ideación.'],
    body: `
      <h2>Qué es</h2>
      <p>No nació para el software: se usa en productos físicos, servicios y estrategias de negocio. Su fuerza es que obliga a entender <strong>a quién</strong> se le resuelve un problema antes de apurarse a construir la solución.</p>
      ${flow('<strong>Empatizar</strong>: comprender en profundidad a las personas para las que se diseña.', '<strong>Definir</strong>: organizar esa información en un problema claro y accionable.', '<strong>Idear</strong>: generar la mayor cantidad y variedad de soluciones.', '<strong>Prototipar</strong>: convertir las ideas elegidas en versiones tangibles y simples.', '<strong>Testear</strong>: ponerlas frente a usuarios reales y aprender de su reacción.')}
      ${table(['', 'Pensamiento divergente', 'Pensamiento convergente'], [
        ['Qué busca', 'La mayor cantidad y variedad de ideas, sin filtrar ni juzgar.', 'Analizar, evaluar y elegir las más viables.'],
        ['Prioriza', 'Cantidad antes que calidad.', 'Relevancia, factibilidad y alineación con la necesidad real.'],
        ['Técnicas', 'Brainstorming sin censura, mapas mentales, escenarios.', 'Matrices de priorización, votación, criterios.'],
        ['Dónde', 'Sobre todo en Empatizar e Idear.', 'Sobre todo en Definir, Prototipar y Testear.'],
      ])}
      ${lab(0)}
      ${note('El proceso nunca es lineal: si el testeo revela que la definición del problema estaba incompleta, el equipo vuelve atrás. <strong>Iterar no es un fracaso: es el mecanismo por el cual la metodología funciona.</strong>', 'exam')}

      <h2>Antes de empezar: el brief</h2>
      <p>El programa de la Unidad 2 incluye el <strong>brief</strong>: el documento breve con el que arranca un proyecto de diseño y que alinea al equipo con quien lo encarga. No trae la solución: deja claro el punto de partida.</p>
      ${table(['Parte del brief', 'Qué responde'], [['Contexto y objetivo', '¿Por qué existe el proyecto? ¿Qué se quiere lograr para el negocio y para las personas?'], ['Público', '¿Para quién? (la primera hipótesis, que la investigación va a confirmar o corregir)'], ['Alcance y restricciones', '¿Qué entra y qué no? Plazos, presupuesto, tecnología, normas.'], ['Entregables', '¿Qué se va a entregar en cada hito?'], ['Métricas de éxito', '¿Cómo vamos a saber que funcionó?']])}
      ${note('El punto 1 del TP 1 funciona como un brief mínimo: categoría, problema, ¿qué problema resuelven? y ¿quién es el público?, todavía sin solución.', 'tip')}

      <h2>Empatizar</h2>
      <p>No es “tener buena onda” con el usuario: es abrir el panorama sin apoyarse en supuestos propios y descubrir necesidades que ni las personas pusieron en palabras.</p>
      ${terms([
        ['Entrevista cualitativa', 'Conversación en profundidad para que la persona se exprese libremente: “¿Cuáles son los mayores retos que enfrentás cuando usás este tipo de producto?”, “Contame la última vez que sentiste frustración usando un servicio similar”.'],
        ['Observación directa (shadowing)', 'Observar a las personas en su entorno natural sin intervenir. Revela gestos de frustración o confusión, el contexto real (distracciones, limitaciones) y la diferencia entre lo que dicen y lo que hacen.'],
      ])}

      <h2>Definir</h2>
      <p>No es solo acotar: es asegurarse de enfocar el problema <strong>correcto</strong>. La primera formulación suele describir una barrera funcional; al profundizar aparece la raíz emocional o social.</p>
      ${table(['Declaración inicial', 'Definición reajustada'], [['“Los usuarios tienen dificultades para recordar sus rutinas de ejercicio diarias y registrar su progreso.”', '“Los usuarios se sienten desmotivados para hacer ejercicio porque sus rutinas actuales son aburridas y no cuentan con un sistema de apoyo o comunidad que los motive a seguir adelante.”']])}
      <p>La segunda abre soluciones que no solo recuerdan (un recordatorio) sino que motivan y generan pertenencia (una comunidad).</p>
      <h3>El Punto de Vista (POV)</h3>
      ${table(['Elemento', 'Pregunta'], [['<strong>Usuario</strong>', '¿Quién es? Una persona o grupo descrito con especificidad.'], ['<strong>Necesidad</strong>', '¿Qué necesita? La necesidad o el problema clave.'], ['<strong>Insight</strong>', '¿Por qué? La razón profunda que explica su importancia.']])}
      ${def('POV de ejemplo', 'Martín es un ejecutivo que vive en Bariloche, tiene dos perros, Chiqui y Baco. Por su trabajo, viaja al menos dos veces por mes a Buenos Aires. Él necesita encontrar al cuidador ideal que pueda mantener la rutina de sus perros, porque piensa mucho en ellos y se siente mal cuando los deja con desconocidos mientras está de viaje.', 'Material de la Unidad 2')}
      ${lab(1)}

      <h2>Idear</h2>
      <p>Primero divergir sin límites; después converger con criterio. Criticar una idea apenas se dice en voz alta es la forma más rápida de matar la creatividad de un equipo.</p>
      ${table(['Criterio de la Matriz de Ideación', 'Qué mide'], [['<strong>Impacto</strong>', 'Cuánto contribuye a resolver el problema del usuario.'], ['<strong>Factibilidad</strong>', 'Si es viable técnica y económicamente con los recursos disponibles.'], ['<strong>Originalidad</strong>', 'Si es nueva y diferenciadora frente a lo existente.']])}
      ${table(['', 'Poco realizable', 'Muy realizable'], [['<strong>Muy innovador</strong>', 'Disruptivas: necesitan más investigación, tecnología o alianzas.', '<strong>El punto ideal</strong>: originalidad que se puede construir.'], ['<strong>Poco innovador</strong>', 'Descartar o replantear por completo.', 'Seguras y rápidas: útiles cuando el objetivo es resolver ya.']])}
      ${lab(2)}
      ${note('Ninguna idea es “mala” en sí: el cruce de innovación y realizabilidad no descarta de entrada, decide qué necesita cada idea (más investigación, un ajuste de alcance o pasar directo a prototipo).', 'tip')}`,
    labs: [
      { type: 'clasificar', title: '¿Pensamiento divergente o convergente?', categorias: ['Divergente', 'Convergente'],
        items: [
          { t: 'Anotar 15 ideas en 10 minutos sin descartar ninguna.', c: 0, e: 'Cantidad sin juicio.' },
          { t: 'Votar las tres ideas que más resuelven el problema.', c: 1, e: 'Seleccionar con criterio.' },
          { t: 'Armar un mapa mental de todo lo que rodea al problema.', c: 0, e: 'Abre posibilidades.' },
          { t: 'Puntuar cinco ideas por impacto, factibilidad y originalidad.', c: 1, e: 'Matriz de priorización.' },
          { t: 'Reescribir la declaración del problema en una sola frase.', c: 1, e: 'Definir es convergente: destila los datos.' },
          { t: 'Imaginar escenarios extremos de uso del producto.', c: 0, e: 'Exploración sin filtro.' },
        ] },
      { type: 'pov', title: 'Escribí y revisá un POV', intro: 'Arranca con el POV de Julián, del caso LUMEN. Probá poner una solución en la necesidad (“necesita una app…”) o sacar la emoción del insight, y mirá qué marca la revisión.' },
      { type: 'matrizIdeas', title: 'Matriz de Ideación', intro: 'Las cinco ideas finalistas del TP 1 del grupo LUMEN. Cambiá los puntajes o escribí las tuyas.' },
    ],
    exercises: [
      { title: 'Reajustar una declaración de problema', level: 2, prompt: '<p>Declaración inicial: “Los estudiantes no saben cuándo son los parciales.” Después de conversar con cinco estudiantes, aparece que todos sacan capturas de las fechas y las guardan en el celular. Reajustá la declaración incorporando la dimensión emocional.</p>', solution: '<p>“Los estudiantes se sienten inseguros con sus fechas de examen porque desconfían de que la información oficial siga disponible cuando la necesiten, y por eso se arman sus propios recordatorios para sentir que tienen el control.”</p><p>La primera describe una falta de información; la reajustada nombra la emoción (inseguridad, necesidad de control) y abre soluciones distintas a “publicar las fechas en otro lado”.</p>' },
    ],
    quiz: [
      { q: '¿Cuál es el orden de las etapas del Design Thinking?', o: ['Empatizar, definir, idear, prototipar, testear', 'Definir, empatizar, idear, testear, prototipar', 'Idear, prototipar, testear, definir, empatizar', 'Empatizar, idear, definir, testear, prototipar'], a: 0, e: 'Y se vuelve atrás cuando aparece información nueva.' },
      { q: 'Un brief de diseño…', o: ['define el punto de partida (objetivo, público, alcance, entregables, métricas) sin traer la solución', 'es el prototipo final', 'es el informe de las entrevistas', 'describe la interfaz pantalla por pantalla'], a: 0, e: 'Alinea al equipo antes de investigar.' },
      { q: 'El pensamiento convergente se usa sobre todo en…', o: ['Definir, Prototipar y Testear', 'Empatizar e Idear', 'solo en Idear', 'ninguna etapa'], a: 0, e: 'El divergente domina en Empatizar e Idear.' },
      { q: '¿Qué técnica consiste en observar a la persona en su entorno sin intervenir?', o: ['Shadowing (observación directa)', 'Entrevista cualitativa', 'Encuesta', 'Card sorting'], a: 0, e: 'Revela lo que hacen, que puede diferir de lo que dicen.' },
      { q: 'En un POV, el insight responde…', o: ['¿por qué? La razón profunda de la necesidad', '¿quién es el usuario?', '¿qué solución vamos a construir?', '¿cuánto cuesta?'], a: 0, e: 'Usuario, necesidad, insight.' },
      { q: 'Una idea muy innovadora pero poco realizable…', o: ['necesita más investigación, tecnología o alianzas: se guarda para el largo plazo', 'se descarta siempre', 'es la ganadora', 'se implementa como solución temporal'], a: 0, e: 'El cuadrante ideal es muy innovador y muy realizable.' },
      { q: '¿Por qué la declaración reajustada del ejemplo del ejercicio es mejor?', o: ['Incorpora la dimensión emocional y social, y abre soluciones más ricas', 'Es más corta', 'Ya incluye la solución', 'Habla de la tecnología'], a: 0, e: 'Motivación y pertenencia, no solo recordar.' },
    ],
  },
  {
    id: 'design-sprint-y-lean',
    module: 'm2',
    title: 'Design Sprint y Lean UX',
    keywords: 'design sprint Google 2010 cinco días lunes mapear martes bocetar miércoles decidir jueves prototipar viernes testear mapa de experiencia matriz de decisión storyboard ventajas rapidez validación temprana colaboración iteración Lean UX construir medir aprender hipótesis desktop research Gemini Deep Research auditoría de fuentes',
    tldr: 'El <strong>Design Sprint</strong> (Google, 2010) comprime el Design Thinking en <mark>cinco días</mark>: <strong>lunes</strong> mapear, <strong>martes</strong> bocetar, <strong>miércoles</strong> decidir, <strong>jueves</strong> prototipar y <strong>viernes</strong> testear con usuarios reales. Reduce el riesgo de invertir meses a ciegas. <strong>Lean UX</strong> lleva la misma idea al día a día: hipótesis, experimento mínimo y aprendizaje, en ciclos cortos. En el TP 1 se suma la investigación con IA, siempre auditando sus fuentes.',
    goals: ['Describir el objetivo, la actividad y el resultado de cada día del Design Sprint.', 'Enumerar las ventajas del Design Sprint y cuándo conviene.', 'Explicar el ciclo de Lean UX.', 'Auditar las fuentes de un informe generado por IA.'],
    body: `
      <h2>Design Sprint: cinco días</h2>
      ${table(['Día', 'Objetivo', 'Actividad', 'Resultado'], [
        ['<strong>Lunes: mapear</strong>', 'Entender y acotar el desafío.', 'El equipo multidisciplinario discute metas, contexto y usuarios, y arma un Mapa de Experiencia.', 'Comprensión compartida y recorte del área a trabajar.'],
        ['<strong>Martes: bocetar</strong>', 'Generar ideas individualmente antes de compartirlas.', 'Cada uno boceta en papel sus soluciones, sin críticas.', 'Bocetos diversos para evaluar.'],
        ['<strong>Miércoles: decidir</strong>', 'Elegir la mejor solución o una combinación.', 'Votación con una Matriz de Decisión y un storyboard detallado.', 'Un plan paso a paso de la experiencia a construir.'],
        ['<strong>Jueves: prototipar</strong>', 'Un prototipo rápido pero realista.', 'El equipo se divide en roles para acelerar.', 'Un prototipo listo para generar reacciones auténticas.'],
        ['<strong>Viernes: testear</strong>', 'Feedback directo de usuarios reales.', 'Entrevistas y observación mientras usan el prototipo.', 'Fortalezas, debilidades y una decisión informada.'],
      ])}
      ${lab(0)}
      ${terms([['Rapidez', 'Diseño y validación en cinco días.'], ['Validación temprana', 'Feedback real antes de invertir en desarrollo.'], ['Colaboración', 'Diseño, desarrollo, marketing y negocio en un mismo proceso.'], ['Iteración', 'Una cultura de aprendizaje continuo.']])}
      ${note('El Design Sprint conviene para validar una funcionalidad puntual antes de comprometer meses de desarrollo; no reemplaza la investigación de fondo cuando todavía no se entiende el problema.', 'tip')}

      <h2>Lean UX</h2>
      <p>Viene del Lean Startup y prioriza la rapidez sobre la perfección. En lugar de entregables pesados, el equipo trabaja con <strong>hipótesis</strong> y las pone a prueba con el experimento más barato posible.</p>
      ${flow('<strong>Construir</strong> lo mínimo para probar una hipótesis (un prototipo, una página, un video).', '<strong>Medir</strong> cómo responden las personas.', '<strong>Aprender</strong> y decidir: seguir, ajustar o cambiar de rumbo. Y otra vuelta.')}
      ${note('Esta lógica es la del <strong>MVP</strong>, que se ve a fondo en la Unidad 5.', 'tip')}

      <h2>Investigar con IA sin creerle todo</h2>
      <p>En el TP 1 la idea ganadora se convierte en una pregunta de investigación para <strong>Gemini Deep Research</strong>. El informe se usa como punto de partida, nunca como verdad:</p>
      ${flow('Formular una pregunta concreta (qué, dónde, con qué evidencia).', 'Elegir 2 o 3 de las fuentes que citó el informe.', 'Auditarlas: ¿quién publica? ¿es revisado por pares, un organismo, la propia empresa hablando de sí misma, un blog? ¿hay consenso o contradicción entre ellas?', 'Cerrar con una reflexión: ¿refuerza el POV o obliga a repensar el problema?')}
      ${note('En el caso LUMEN, el dato fuerte (63,7 % no recicla por miedo a que filtren sus datos) venía de un artículo académico revisado por pares; en cambio, la descripción del flujo “QR más certificado de borrado” se apoyaba en blogs de empresas del rubro. La auditoría separa lo que está probado de lo que solo está descrito.', 'exam')}`,
    labs: [{
      type: 'clasificar', title: '¿Qué día del Design Sprint es?', categorias: ['Lunes: mapear', 'Martes: bocetar', 'Miércoles: decidir', 'Jueves: prototipar', 'Viernes: testear'],
      items: [
        { t: 'Cada participante dibuja en papel su solución, solo.', c: 1, e: 'Ideas individuales antes de compartir.' },
        { t: 'Cinco usuarios prueban el prototipo mientras el equipo observa.', c: 4, e: 'Feedback directo.' },
        { t: 'Se vota con una matriz y se arma el storyboard paso a paso.', c: 2, e: 'Decidir.' },
        { t: 'Se arma el Mapa de Experiencia y se elige qué parte trabajar.', c: 0, e: 'Entender y acotar.' },
        { t: 'Uno hace las pantallas, otro escribe los textos, otro prepara el guion del test.', c: 3, e: 'Roles para construir rápido.' },
      ],
    }],
    quiz: [
      { q: '¿Quién creó el Design Sprint y cuándo?', o: ['Google, en 2010', 'IDEO, en 1991', 'Apple, en 2007', 'Nielsen Norman Group, en 2000'], a: 0, e: 'Comprime el Design Thinking en una semana.' },
      { q: '¿Qué se hace el miércoles del Design Sprint?', o: ['Decidir: votar los bocetos y armar el storyboard', 'Testear con usuarios', 'Bocetar individualmente', 'Construir el prototipo'], a: 0, e: 'Lunes mapear, martes bocetar, miércoles decidir, jueves prototipar, viernes testear.' },
      { q: '¿Por qué los bocetos del martes se hacen individualmente?', o: ['Para tener ideas diversas sin que el grupo las condicione ni las critique', 'Porque no hay tiempo para reunirse', 'Para evaluar a cada integrante', 'Porque el viernes se comparan'], a: 0, e: 'Se evita la convergencia prematura.' },
      { q: 'El ciclo de Lean UX es…', o: ['construir, medir, aprender', 'analizar, diseñar, validar', 'planificar, hacer, verificar, actuar', 'empatizar, definir, idear'], a: 0, e: 'Con el experimento más barato posible.' },
      { q: 'Al usar un informe de IA en el TP 1, lo correcto es…', o: ['auditar algunas de sus fuentes y reflexionar sobre si refuerza o cambia el POV', 'copiar sus conclusiones al informe', 'descartarlo porque la IA no sirve', 'citar todas sus fuentes sin leerlas'], a: 0, e: 'La IA acelera la búsqueda, no reemplaza el juicio crítico.' },
    ],
  },
];
