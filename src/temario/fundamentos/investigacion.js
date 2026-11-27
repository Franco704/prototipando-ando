/* Unidad 3, primera parte: UX Research, entrevistas en profundidad y encuestas. Material de las Unidades 2 y 3 y de la Clase 4. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'ux-research',
    module: 'm3',
    title: 'UX Research: investigar para no suponer',
    keywords: 'UX research investigación primaria secundaria exploratoria evaluativa cuantitativa cualitativa actitud comportamiento Rohrer matriz de métodos etnografía usabilidad eye tracking A/B testing focus group cardsorting encuesta desktop research a quién a cuántos saturación certeza numérica triangulación',
    tldr: 'La investigación UX es el estudio sistemático de los usuarios y sus necesidades: separa una decisión basada en <strong>evidencia</strong> de una basada en la intuición. Se clasifica por quién la hace (<strong>primaria</strong> o <strong>secundaria</strong>), por su objetivo (<strong>exploratoria</strong> o <strong>evaluativa</strong>), por el dato (<strong>cuantitativo</strong> o <strong>cualitativo</strong>) y por lo que indaga (<mark>actitud: lo que dicen; comportamiento: lo que hacen</mark>). El método correcto es el que responde tu pregunta.',
    goals: ['Clasificar un estudio según quién lo hace, su objetivo, su dato y su enfoque.', 'Elegir un método con la matriz actitud/comportamiento × cualitativo/cuantitativo.', 'Explicar saturación y certeza numérica, y cómo se define a quién y a cuántos investigar.', 'Explicar por qué conviene triangular.'],
    body: `
      <h2>Cuatro formas de clasificar un estudio</h2>
      ${table(['Criterio', 'Opciones'], [
        ['Quién la hace', '<strong>Primaria</strong>: el equipo va directo a sus usuarios (datos sobre todo cualitativos, clave para validar). <strong>Secundaria</strong>: información ya existente (libros, artículos, estudios): más rápida y barata, complementa. El <em>Desktop Research</em> es secundaria.'],
        ['Objetivo', '<strong>Exploratoria</strong>: entender a fondo al usuario y el problema en la fase inicial, para descubrir los porqués. <strong>Evaluativa</strong>: evaluar una solución existente durante el diseño, con disposición a iterar.'],
        ['Tipo de dato', '<strong>Cuantitativo</strong>: cuánto o cuántos, datos estructurados para detectar patrones (encuesta de satisfacción del 1 al 10, análisis de uso). <strong>Cualitativo</strong>: el qué, cómo y por qué, datos no estructurados más ricos (entrevistas, observación).'],
        ['Enfoque', '<strong>Actitud</strong>: lo que los usuarios dicen (emociones, creencias, motivaciones). <strong>Comportamiento</strong>: lo que realmente hacen (procesos, bloqueos).'],
      ])}

      <h2>La matriz de métodos</h2>
      <p>Cruzando enfoque y tipo de dato salen cuatro cuadrantes (Christian Rohrer, 2014, Nielsen Norman Group):</p>
      ${table(['', 'Cualitativo', 'Cuantitativo'], [
        ['<strong>Comportamiento</strong>', 'Estudios etnográficos, testeos de usabilidad, testeos no moderados. “¿Los usuarios pueden participar fácilmente en las comunidades de la app?” → test de usabilidad.', 'Eye tracking, benchmarking, testeo de clics, A/B testing. “¿Qué formato motiva más a participar?” → A/B testing.'],
        ['<strong>Actitud</strong>', 'Entrevistas en profundidad, focus groups, diseño participativo, card sorting. “¿Necesitan más organización para registrar su progreso?” → entrevistas.', 'Encuestas por mail o de intercepción, estudios de deseabilidad. “¿Qué tan satisfechos están?” → encuesta.'],
      ])}
      ${lab(0)}
      ${note('No hay un método “mejor” en abstracto. Si necesitás saber qué opinan, andá al eje de <strong>actitud</strong>; si necesitás saber qué hacen, al de <strong>comportamiento</strong>. Y como lo que se dice y lo que se hace no siempre coinciden, para decisiones importantes se <strong>triangula</strong>: se contrastan métodos distintos.', 'exam')}

      <h2>A quién y a cuántos</h2>
      ${terms([
        ['A quién', 'Depende de qué tan específico es el problema (¿afecta a todos o a un grupo?) y de los rasgos del usuario: si diseñás para personas mayores, tienen que estar en la muestra.'],
        ['A cuántos', 'Las encuestas necesitan muestras grandes; las entrevistas funcionan con pocos participantes. Importa qué tan seguido se repite una respuesta: si varios mencionan la misma frustración, hay un área crítica.'],
        ['Saturación', 'El punto en que seguir recolectando ya no aporta información nueva: las respuestas se repiten. En lo cualitativo, es la señal de que se exploró lo suficiente.'],
        ['Certeza numérica', 'La confianza en que los hallazgos reflejan la realidad del grupo: se logra con una muestra adecuada y representativa.'],
      ])}
      ${lab(1)}`,
    labs: [
      { type: 'clasificar', title: '¿En qué cuadrante cae cada método?', categorias: ['Actitud y cualitativo', 'Actitud y cuantitativo', 'Comportamiento y cualitativo', 'Comportamiento y cuantitativo'],
        items: [
          { t: 'Entrevista en profundidad a seis estudiantes.', c: 0, e: 'Lo que dicen, con pocas personas y mucha profundidad.' },
          { t: 'Encuesta por formulario a 120 personas sobre su satisfacción.', c: 1, e: 'Lo que dicen, medido en muchas personas.' },
          { t: 'Test de usabilidad moderado con cinco usuarios.', c: 2, e: 'Lo que hacen, observado de cerca.' },
          { t: 'A/B testing de dos versiones del botón de registro.', c: 3, e: 'Lo que hacen, medido en volumen.' },
          { t: 'Focus group con ocho usuarios de la app.', c: 0, e: 'Opiniones en grupo.' },
          { t: 'Analítica de cuántas veces se usa cada función.', c: 3, e: 'Comportamiento real contado.' },
          { t: 'Observar a una persona usar el home banking en su casa.', c: 2, e: 'Etnografía: comportamiento en contexto.' },
          { t: 'Card sorting abierto con siete participantes.', c: 0, e: 'Rohrer lo ubica del lado de la actitud: cómo las personas creen que se organiza el contenido.' },
        ] },
      { type: 'saturacion', title: '¿Cuándo dejar de entrevistar?', intro: 'Ocho entrevistas de un proyecto de reciclaje electrónico. Mové la cantidad y mirá cuándo dejan de aparecer temas nuevos.' },
    ],
    quiz: [
      { q: 'Leer artículos y estadísticas ya publicados sobre el problema es investigación…', o: ['secundaria', 'primaria', 'evaluativa', 'de comportamiento'], a: 0, e: 'Como el Desktop Research del TP 1.' },
      { q: 'Para saber qué hacen realmente los usuarios conviene un método de…', o: ['comportamiento, como un test de usabilidad', 'actitud, como una entrevista', 'actitud, como una encuesta', 'investigación secundaria'], a: 0, e: 'Lo que la gente dice puede no coincidir con lo que hace.' },
      { q: '¿Qué método responde “¿qué formato motiva más a participar en desafíos grupales?” con datos medibles?', o: ['A/B testing', 'Entrevista en profundidad', 'Focus group', 'Shadowing'], a: 0, e: 'Comportamiento y cuantitativo.' },
      { q: 'La saturación es…', o: ['el punto en que seguir recolectando ya no aporta información nueva', 'cuando los usuarios se cansan de la entrevista', 'el máximo de preguntas de una encuesta', 'la cantidad mínima de encuestas'], a: 0, e: 'La señal de que el tema se exploró lo suficiente.' },
      { q: 'Una investigación evaluativa…', o: ['evalúa una solución existente, durante el diseño, para mejorarla', 'busca entender el problema antes de diseñar', 'usa solo fuentes publicadas', 'solo mide números'], a: 0, e: 'La exploratoria busca los porqués al principio.' },
      { q: 'Triangular significa…', o: ['contrastar resultados de métodos distintos para dar solidez a las conclusiones', 'entrevistar a tres personas', 'hacer tres encuestas iguales', 'elegir entre tres ideas'], a: 0, e: 'Por ejemplo, entrevista más observación más datos de uso.' },
    ],
  },
  {
    id: 'entrevistas',
    module: 'm3',
    title: 'Entrevistas en profundidad',
    keywords: 'entrevista en profundidad cualitativa individual objetivos características a distancia presencial 5 a 8 por perfil cinco pasos anatomía introducción agradecimiento consentimiento cuerpo bloque cierre síntesis guion preguntas abiertas cerradas dicotómica politómica escala embudo cinco porqués sondeos repreguntas sesgos guiada hipotética doble jerga entrevistador observador Ley 25.326 anonimato insight dato interpretación oportunidad codificar',
    tldr: 'Una entrevista en profundidad es una conversación <strong>individual</strong> para entender el <mark>porqué</mark> detrás de lo que hacen las personas. Se planifica en cinco pasos (objetivo, perfiles, guion, recolección, conclusiones) y tiene una anatomía: <strong>introducción</strong> con consentimiento, <strong>cuerpo</strong> en bloques y <strong>cierre</strong>. Predominan las preguntas abiertas, en embudo de lo general a lo particular. Se pregunta por lo que la persona <strong>vivió</strong>, no por lo que haría. Lo recolectado se codifica, se agrupa y se convierte en <strong>insights</strong>.',
    goals: ['Planificar una entrevista: objetivo, perfil, guion y roles.', 'Redactar preguntas abiertas evitando los sesgos más comunes.', 'Aplicar el embudo de preguntas y los sondeos.', 'Conducir la entrevista con cuidado ético y consentimiento.', 'Pasar de un dato a un insight y a una oportunidad.'],
    body: `
      <h2>Qué es y para qué</h2>
      <p>A diferencia de la encuesta, no busca números sino la calidad y la profundidad: conocer necesidades reales, deseos, frustraciones y motivaciones, <strong>con las palabras del usuario</strong>. Es individual, para evitar la influencia de un grupo.</p>
      ${table(['', 'A distancia', 'Presencial'], [['Cómo', 'Videollamada, teléfono.', 'Cara a cara, en un lugar cómodo.'], ['Ventaja', 'Llega a personas lejanas; fácil de coordinar.', 'Conexión directa; se ve el lenguaje corporal.'], ['Límite', 'Cuesta percibir emociones.', 'Exige coordinar traslados y espacio.']])}
      <p><strong>A cuántos:</strong> entre 5 y 8 personas por perfil, hasta llegar a la saturación. Familiares y amigos sirven si cumplen el perfil, pero tienden a decir lo que querés escuchar: aclarales que no hay respuestas correctas y pediles ejemplos concretos.</p>
      ${flow('<strong>Definir objetivos</strong>: qué querés aprender, en una oración.', '<strong>Definir perfiles</strong>: a quién entrevistar y cómo confirmar que cumple el perfil.', '<strong>Diseñar el guion</strong>: una hoja de ruta flexible, no un formulario.', '<strong>Recolectar</strong>: profundizar con repreguntas.', '<strong>Extraer conclusiones</strong>: patrones, frustraciones y necesidades frecuentes.')}

      <h2>Anatomía de una entrevista</h2>
      ${table(['Parte', 'Tiempo', 'Qué incluye'], [
        ['<strong>Introducción</strong>', '5 min', 'Agradecer; quiénes somos; para qué vinimos; aclaraciones: no hay respuestas correctas, anonimato y <strong>consentimiento para grabar</strong>.'],
        ['<strong>Bloque 1: sobre el entrevistado</strong>', '10 min', 'Su contexto y su relación con el tema. También genera confianza.'],
        ['<strong>Bloque 2: lo que queremos investigar</strong>', '25 a 35 min', 'Uso, motivaciones y frustraciones; puede tener subtemas.'],
        ['<strong>Cierre</strong>', '5 a 10 min', 'Síntesis (“si entendí bien…”), preguntas del observador, dudas, agradecimiento. Y: “¿Hay algo que no te pregunté y que te parezca importante contarme?”'],
      ])}

      <h2>El guion: tipos de preguntas</h2>
      ${table(['Tipo', 'Ejemplo'], [
        ['<strong>Abierta</strong>: respuesta libre', '“¿Cuáles son los principales obstáculos cuando intentás seguir tu plan diario?”'],
        ['<strong>Cerrada dicotómica</strong>: sí o no', '“¿Te resulta fácil hacer pedidos por la app?”'],
        ['<strong>Cerrada politómica</strong>: varias opciones', '“¿Qué te frustra más? Interrupciones / Falta de tiempo / Priorizar / Problemas técnicos / Otro”'],
        ['<strong>Cerrada de escala</strong>', '“¿Qué tan útil te resultan las herramientas de planificación?” De nada útil a extremadamente útil.'],
      ])}
      ${note('En una entrevista predominan las abiertas; las cerradas se usan para ubicar o acotar. <strong>Una entrevista hecha solo con preguntas de sí o no es una encuesta oral.</strong>', 'tip')}
      <h3>El embudo y los sondeos</h3>
      ${flow('Rompehielos general: “¿Cómo te llamás?”.', 'Cerrada para acotar (confirma el perfil): “¿Tomaste cerveza el último mes?”.', 'Abierta sobre una conducta concreta: “¿A qué cervecería solés ir?”.', 'Abierta sobre la motivación: “¿Qué te motiva a tomar cerveza?”.', 'Repreguntar “¿por qué?” hasta la motivación de fondo: los <strong>cinco porqués</strong>.')}
      <p>La riqueza está en los <strong>sondeos</strong>: “¿Podés contarme más?”, “¿Me darías un ejemplo?”, “¿Qué pasó después?”, “Me dijiste que fue complicado: ¿qué fue lo complicado?”. Y en los silencios: esperá dos o tres segundos antes de hablar.</p>

      <h2>Errores que sesgan las respuestas</h2>
      ${table(['En lugar de…', 'Problema', 'Probá con…'], [
        ['“¿Por qué usás el colectivo y cómo afecta tu gasto?”', 'Dos temas en una pregunta.', 'Dos preguntas separadas.'],
        ['“¿No te parece que la app es difícil?”', 'Guiada: sugiere la respuesta.', '“¿Cómo fue tu experiencia usando la app?”'],
        ['“¿Usarías una app que te organice el estudio?”', 'Hipotética: nadie predice su futuro.', '“Contame cómo te organizaste para el último parcial.”'],
        ['“¿Te resulta fácil inscribirte?”', 'Cerrada: corta la conversación.', '“Contame la última vez que te inscribiste.”'],
        ['“¿Qué opinás del onboarding?”', 'Jerga.', '“Cuando entraste por primera vez, ¿qué hiciste primero?”'],
      ])}
      ${lab(0)}
      ${note('<strong>Preguntá por lo que la persona vivió, no por lo que haría.</strong> Las experiencias pasadas cuentan más que las intenciones (es la idea de “The Mom Test”).', 'exam')}

      <h2>Roles y ética</h2>
      ${terms([
        ['Entrevistador', 'Hace sentir cómodo al participante, graba solo con su consentimiento, mantiene el foco, explica la dinámica a los observadores y maneja la ansiedad. Escucha más de lo que habla, no defiende su idea y no juzga.'],
        ['Observador', 'Toma notas precisas, no interfiere, recuerda los temas que faltan y asiste en lo logístico. Se rotan los roles entre entrevistas.'],
        ['Consentimiento y datos', 'Pedir consentimiento explícito antes de grabar; usar códigos (“Entrevistada 3”) en los informes; guardar las grabaciones solo para el equipo; respetar que la persona saltee preguntas o termine. Con menores, el consentimiento de sus responsables. En Argentina rige la <strong>Ley 25.326</strong> de protección de datos personales.'],
      ])}

      <h2>Después: del dato al insight</h2>
      ${flow('Completar las notas el mismo día.', 'Transcribir o resumir la grabación.', 'Destacar frases textuales: las palabras del usuario son oro.', 'Codificar: etiquetar cada fragmento (motivación, frustración, herramientas, contexto).', 'Agrupar en un mapa de afinidad.', 'Identificar patrones.', 'Formular insights y conectarlos con las personas.')}
      ${table(['Nivel', 'Ejemplo'], [['Dato', '4 de 6 estudiantes sacan capturas de las fechas de parciales.'], ['Interpretación', 'No confían en que la información siga disponible cuando la necesitan.'], ['Insight', 'Se arman sus propios recordatorios porque necesitan sentir que tienen el control de sus fechas, y hoy ningún medio oficial se los da.'], ['Oportunidad', '¿Cómo podríamos ayudar a los estudiantes a sentir control sobre sus fechas clave?']])}`,
    labs: [{
      type: 'clasificar', title: '¿Qué problema tiene cada pregunta?', intro: 'El ejercicio de entrenamiento de la Clase 4. Identificá el problema principal y pensá cómo reescribirla.',
      categorias: ['Guiada', 'Dos temas en una', 'Hipotética', 'Opciones vagas', 'Doble y guiada'],
      items: [
        { t: '“¿No creés que el sistema de autogestión de la facultad es muy confuso?”', c: 0, e: 'Mejor: “¿Cómo fue tu experiencia la última vez que usaste el sistema de autogestión?”' },
        { t: '“¿Por qué usás la biblioteca virtual y qué mejorarías?”', c: 1, e: 'Separala: “¿Para qué usás la biblioteca virtual?” y después “¿Qué cambiarías?”.' },
        { t: '“¿Usarías una aplicación que te avise de las fechas de exámenes?”', c: 2, e: 'Mejor: “Contame cómo te enteraste de las fechas de tus últimos exámenes. ¿Qué hiciste para no olvidarlas?”.' },
        { t: '“¿Cuánto tiempo estudiás por día? Poco / Bastante / Mucho”', c: 3, e: 'Mejor: “En promedio, ¿cuántas horas estudiás por día?” con rangos concretos.' },
        { t: '“¿Te parece que la página de inscripción tiene un buen diseño y es rápida?”', c: 4, e: 'Dos preguntas neutras: una sobre el diseño y otra sobre la rapidez.' },
      ],
    }],
    exercises: [
      { title: 'Armar el guion para el TP 2', level: 2, prompt: '<p>El problema del TP 1 es la acumulación de celulares viejos en los hogares. Escribí el objetivo de la entrevista en una oración y 6 preguntas abiertas que sigan el embudo, sin preguntas hipotéticas.</p>', solution: '<p><strong>Objetivo</strong>: entender por qué las personas que renuevan seguido el celular guardan los viejos en lugar de entregarlos, y qué les impide hacerlo.</p><ol><li>Contame la última vez que te deshiciste o pensaste en tirar un aparato electrónico viejo. ¿Qué pasó?</li><li>¿Qué es lo primero que se te cruza por la cabeza cuando pensás en entregar un celular viejo?</li><li>¿Alguna vez buscaste dónde reciclar electrónica? Contame cómo fue esa búsqueda.</li><li>¿Qué te frena hoy para llevarlo a un punto que ya existe?</li><li>Pensando en tus fotos y cuentas, ¿qué necesitarías ver para confiar en entregarlo?</li><li>Pensá en tu semana: ¿en qué momento o lugar te cruzarías con un punto de entrega sin desviarte?</li></ol><p>Son las preguntas que usó el grupo LUMEN. La 5 parte de una situación concreta (sus datos), no de una solución.</p>' },
    ],
    quiz: [
      { q: '¿Cuántas personas por perfil se recomienda entrevistar como regla práctica?', o: ['Entre 5 y 8, hasta la saturación', 'Al menos 30', 'Una sola, en profundidad', '100 para que sea representativo'], a: 0, e: 'Las 30 o más son para encuestas.' },
      { q: '¿En qué parte de la entrevista se pide el consentimiento para grabar?', o: ['En la introducción', 'En el cierre', 'En el bloque 2', 'No hace falta pedirlo'], a: 0, e: 'Antes de grabar, con el propósito explicado.' },
      { q: '“¿Usarías una app que te avise de los parciales?” es problemática porque…', o: ['es hipotética: lo que la gente dice que haría difiere de lo que hace', 'mezcla dos temas', 'usa jerga', 'es demasiado abierta'], a: 0, e: 'Mejor preguntar por experiencias pasadas.' },
      { q: 'La técnica de los cinco porqués sirve para…', o: ['llegar a la motivación de fondo repreguntando', 'contar cuántos usuarios hay', 'cerrar la entrevista', 'filtrar participantes'], a: 0, e: 'Es el último escalón del embudo.' },
      { q: '¿Qué debe hacer el observador?', o: ['Tomar notas sin interferir y recordar los temas pendientes', 'Hacer la mitad de las preguntas', 'Defender la idea del equipo', 'Corregir al entrevistado'], a: 0, e: 'Su rol es de apoyo y más pasivo.' },
      { q: '¿Cuál es un insight?', o: ['Los estudiantes se arman sus propios recordatorios porque necesitan sentir control sobre sus fechas', '4 de 6 estudiantes sacan capturas de las fechas', 'Hay que hacer una app de recordatorios', 'Los estudiantes usan el celular'], a: 0, e: 'Explica el porqué de un comportamiento y abre oportunidades.' },
      { q: 'En los informes, los entrevistados se nombran…', o: ['con un código o un nombre ficticio', 'con su nombre completo', 'con su DNI', 'con su foto'], a: 0, e: 'Anonimato, como pide la cátedra y la Ley 25.326.' },
    ],
  },
  {
    id: 'encuestas',
    module: 'm3',
    title: 'Encuestas y cuándo usar cada método',
    keywords: 'encuesta cuantitativa actitud dimensionar validar hipótesis segmentar pasos prueba piloto población muestra muestreo probabilístico conveniencia bola de nieve 30 respuestas estructura introducción screening filtro preguntas principales demográficos opción múltiple casillas Likert ranking abierta exhaustivas excluyentes escalas balanceadas sesgos muestreo no respuesta deseabilidad social aquiescencia orden análisis frecuencias n cruces entrevista vs encuesta vs test de usabilidad',
    tldr: 'La encuesta presenta preguntas estandarizadas a muchas personas para <strong>contar y comparar</strong>: sirve para <mark>dimensionar</mark> lo que las entrevistas descubrieron, no para descubrir motivaciones. Tiene introducción, preguntas de filtro, preguntas principales, demográficos y cierre. Sus opciones tienen que ser <strong>exhaustivas y excluyentes</strong>, y cuidado con los sesgos de muestreo, no respuesta, deseabilidad social, aquiescencia y orden. <strong>La entrevista descubre, la encuesta dimensiona y el test de usabilidad observa.</strong>',
    goals: ['Explicar para qué sirve y para qué no una encuesta.', 'Diseñar su estructura y elegir los tipos de preguntas.', 'Redactar opciones exhaustivas, excluyentes y balanceadas.', 'Reconocer los sesgos y analizar los resultados con honestidad.', 'Elegir entre entrevista, encuesta y test de usabilidad.'],
    body: `
      <h2>Para qué sirve</h2>
      <p>Es un método <strong>cuantitativo de actitud</strong>: mide lo que las personas declaran. Se usa para dimensionar algo ya detectado (“¿cuántos sienten esta frustración?”), validar hipótesis, segmentar un público y medir satisfacción en el tiempo. <strong>No</strong> sirve para descubrir problemas que no conocemos: solo pregunta lo que ya se nos ocurrió preguntar.</p>
      ${flow('Definir el objetivo y qué decisión va a apoyar (si una pregunta no cambia ninguna decisión, sobra).', 'Definir la población y la muestra.', 'Redactar las preguntas.', 'Armar la estructura del formulario.', 'Hacer una <strong>prueba piloto</strong> con 2 o 3 personas.', 'Distribuir y hacer seguimiento.', 'Analizar y comunicar los resultados con sus límites.')}

      <h2>Muestra y muestreo</h2>
      ${table(['Muestreo', 'Cómo', 'Comentario'], [['<strong>Probabilístico</strong>', 'Todos tienen la misma chance de ser elegidos.', 'Permite generalizar; necesita un listado de la población.'], ['<strong>Por conveniencia</strong>', 'Quienes están más a mano (grupos, redes).', 'El más habitual en proyectos académicos; no permite generalizar y hay que declararlo.'], ['<strong>Bola de nieve</strong>', 'Cada encuestado invita a otros con el mismo perfil.', 'Útil para perfiles difíciles de encontrar.']])}
      <p>Para ver patrones en un trabajo como el de la materia, orientativamente <strong>30 o más</strong> respuestas, siendo honestos con las limitaciones.</p>

      <h2>Estructura y tipos de preguntas</h2>
      ${flow('Introducción: quiénes somos, para qué, cuánto tarda (3 a 10 minutos), si es anónima.', 'Preguntas de filtro (<em>screening</em>): confirman el perfil.', 'Preguntas principales: de lo general a lo particular, agrupadas.', 'Datos demográficos: solo los necesarios, al final.', 'Pregunta abierta final opcional.', 'Agradecimiento.')}
      ${table(['Tipo', 'Uso'], [['Dicotómica', 'Confirmar un hecho o filtrar.'], ['Opción múltiple', 'Elegir una alternativa.'], ['Casillas', 'Marcar todas las que apliquen.'], ['Escala Likert', 'Grado de acuerdo, frecuencia o satisfacción.'], ['Ranking', 'Ordenar por importancia.'], ['Abierta', 'Opiniones con palabras propias; con moderación: una o dos.']])}

      <h2>Buenas opciones de respuesta</h2>
      ${terms([['Una idea por pregunta', 'Nada de preguntas dobles.'], ['Lenguaje neutral', 'Sin jerga ni adjetivos que sugieran.'], ['Exhaustivas y excluyentes', 'Que cubran todo y no se solapen. Agregar “Otra” o “No sé / No aplica”.'], ['Escalas balanceadas', 'Tantas opciones positivas como negativas, con etiquetas claras.'], ['Períodos concretos', '“En el último mes”, no “a menudo”.']])}
      ${lab(0)}

      <h2>Sesgos y análisis</h2>
      ${table(['Sesgo', 'Qué pasa'], [['De muestreo', 'Respondieron quienes tenían la encuesta a mano, no toda la población.'], ['De no respuesta', 'Quienes no contestan pueden pensar distinto.'], ['Deseabilidad social', 'Se responde lo “bien visto”.'], ['Aquiescencia', 'Tendencia a estar de acuerdo con todo.'], ['Efecto del orden', 'Las primeras preguntas u opciones influyen en las siguientes.']])}
      <p>Analizá contando frecuencias e indicando siempre el total (<strong>n</strong>); con pocas respuestas, usá cantidades absolutas (“12 de 30”); cruzá preguntas; en las escalas mostrá la distribución completa, no solo el promedio; agrupá las respuestas abiertas por temas; y usá gráficos simples con un título que diga la conclusión.</p>

      <h2>Entrevista, encuesta o test</h2>
      ${table(['Si querés saber…', 'Usá'], [['Qué necesita, qué le frustra o qué motiva a una persona', 'Entrevista en profundidad'], ['Cuántas personas comparten una necesidad u opinión', 'Encuesta'], ['Si logran completar una tarea en una interfaz y dónde se traban', 'Test de usabilidad'], ['Qué hacen realmente en su contexto', 'Observación o estudio etnográfico']])}
      ${note('No compiten: se complementan. Lo habitual es <strong>entrevistar primero</strong> para descubrir qué preguntar y <strong>encuestar después</strong> para medir cuánto pesa cada hallazgo.', 'exam')}`,
    labs: [{ type: 'opciones', title: 'Opciones exhaustivas y excluyentes', intro: 'El ejemplo mal armado del material: 1–2 / 2–4 / 4–6 horas. Corregilo hasta que no haya solapes, huecos ni falte la opción abierta.' }],
    quiz: [
      { q: 'Una encuesta NO sirve para…', o: ['descubrir motivaciones profundas o problemas que todavía no conocemos', 'dimensionar una frustración ya detectada', 'segmentar un público', 'medir satisfacción en el tiempo'], a: 0, e: 'Solo pregunta lo que ya se nos ocurrió.' },
      { q: 'Difundir la encuesta en los grupos de WhatsApp de la facultad es un muestreo…', o: ['por conveniencia, que no permite generalizar', 'probabilístico', 'bola de nieve', 'estratificado'], a: 0, e: 'Hay que declararlo como limitación.' },
      { q: 'Las opciones “1–2 h / 2–4 h / 4–6 h” fallan porque…', o: ['se solapan en los límites y no cubren a quien estudia menos de 1 h o más de 6 h', 'son demasiadas', 'están en horas', 'no tienen escala Likert'], a: 0, e: 'Deben ser exhaustivas y excluyentes.' },
      { q: 'La tendencia a estar de acuerdo con cualquier afirmación se llama…', o: ['aquiescencia', 'deseabilidad social', 'efecto del orden', 'sesgo de no respuesta'], a: 0, e: 'Por eso se evitan las afirmaciones sesgadas.' },
      { q: 'Con 18 respuestas, conviene informar…', o: ['cantidades absolutas, como “7 de 18”', 'solo porcentajes con decimales', 'solo el promedio', 'nada: es poco'], a: 0, e: 'Los porcentajes exageran diferencias con pocas respuestas.' },
      { q: 'Para saber si los usuarios logran completar el registro y dónde se traban, el método es…', o: ['un test de usabilidad', 'una encuesta', 'una entrevista', 'un benchmarking'], a: 0, e: 'Observa lo que hacen.' },
    ],
  },
];
