/* Unidad 3, segunda parte: benchmarking, mapa de afinidad, mapa de empatía y personas. Material de lectura de la Clase 3 y TP 2. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'benchmarking',
    module: 'm4',
    title: 'Benchmarking',
    keywords: 'benchmarking mejores prácticas competencia directa indirecta Uber Cabify Didi Google Maps MercadoLibre Amazon Facebook Marketplace genérico interno competitivo funcional proceso seis pasos criterios eficiencia de navegación facilidad de uso consistencia estética relevancia informe Similarweb data.ai',
    tldr: 'Benchmarking es <mark>comparar con criterio</mark> procesos, técnicas y servicios con los de otras empresas para entender qué funciona, por qué, y qué es aplicable al propio producto: no es copiar. Se compara contra la competencia <strong>directa</strong> (misma solución, mismo público) y la <strong>indirecta</strong> (misma necesidad, otro enfoque). Hay cuatro tipos (genérico, interno, competitivo y funcional) y un proceso de seis pasos que termina en un informe con tablas.',
    goals: ['Diferenciar competencia directa e indirecta con ejemplos.', 'Elegir el tipo de benchmarking según lo que se quiere comparar.', 'Aplicar los seis pasos del proceso y los criterios de evaluación.', 'Armar el informe de benchmarking del TP 2.'],
    body: `
      <h2>Para qué sirve</h2>
      ${terms([['Evaluar la competencia', 'Usabilidad, accesibilidad, diseño y satisfacción de los productos rivales: áreas de mejora concretas.'], ['Identificar tendencias', 'Lo que emerge en el rubro (por ejemplo, la IA) para no quedar desactualizado.'], ['Descubrir oportunidades', 'Puntos débiles propios antes de que los señale un usuario.'], ['Establecer estándares', 'Las métricas de los mejores como meta propia.']])}
      ${note('El benchmarking <strong>no reemplaza</strong> la investigación con usuarios: es un complemento rápido y económico para orientarse al principio o contrastar lo que apareció en una entrevista.', 'tip')}

      <h2>Competencia directa e indirecta</h2>
      ${table(['Producto', 'Directa', 'Indirecta'], [['<strong>Uber</strong>: trasladarse por la ciudad', 'Cabify, Didi', 'Google Maps, Citymapper'], ['<strong>MercadoLibre</strong>: comprar y vender en línea', 'Amazon, eBay', 'Facebook Marketplace, Craigslist']])}
      <p>Mirar solo la competencia directa es arriesgado: muchas innovaciones llegan desde soluciones indirectas.</p>
      ${lab(0)}

      <h2>Cuatro tipos</h2>
      ${table(['Tipo', 'Compara', 'Ejemplo'], [['<strong>Genérico</strong>', 'Cualquier producto con una UX sobresaliente, aunque no sea competencia.', 'Una app de gestión adopta el registro simplificado de una app bancaria.'], ['<strong>Interno</strong>', 'Áreas de la misma organización.', 'El equipo que mejor resuelve el onboarding.'], ['<strong>Competitivo</strong>', 'Los principales competidores del mercado.', 'El más habitual para el TP.'], ['<strong>Funcional</strong>', 'Funciones específicas frente a líderes de cualquier rubro.', 'La velocidad de entrega de una app de mensajería frente a una red social.']])}

      <h2>El proceso en seis pasos</h2>
      ${flow('<strong>Definir los objetivos</strong>: qué aspectos de la experiencia mejorar y qué métricas importan.', '<strong>Seleccionar competidores</strong>: entre 3 y 5, directos, indirectos y referentes de UX de otros rubros.', '<strong>Establecer criterios</strong> medibles y relevantes.', '<strong>Recopilar datos</strong>: análisis heurístico propio, pruebas de usuario si se puede y reseñas en las tiendas de apps.', '<strong>Analizar y comparar</strong> similitudes y diferencias.', '<strong>Identificar áreas de mejora</strong>: qué valoran los usuarios y qué buena práctica se puede adaptar.')}
      ${table(['Criterio', 'Qué se evalúa'], [['Eficiencia de navegación', 'Cantidad de clics para llegar a una función; claridad de las rutas.'], ['Facilidad de uso', 'Claridad de las instrucciones; tasa de éxito sin errores.'], ['Consistencia', 'Colores, tipografía, botones e íconos coherentes.'], ['Estética visual', '<strong>No</strong> “lindo o feo”: accesibilidad, contraste, legibilidad y jerarquía.'], ['Relevancia del contenido', 'Si la información es clara y responde a lo que el usuario espera.']])}
      <p>El informe incluye la presentación de cada app (ícono y reseña), capturas, tablas de análisis (vocabulario, diseño, cantidad de pasos), de eficiencia, de contenido y de diseño, y una tabla final de <strong>fortalezas y debilidades</strong>. El TP 2 pide además un criterio propio: el grupo LUMEN sumó <em>confianza y trazabilidad</em>, porque su usuario teme por sus datos.</p>
      ${lab(1)}
      ${note('<strong>El benchmarking no copia: aprende de la competencia para diseñar mejor.</strong> Y es una práctica continua, porque las expectativas cambian.', 'exam')}`,
    labs: [
      { type: 'clasificar', title: 'Competencia directa o indirecta', intro: 'Para una app que ayuda a estudiantes a organizar sus fechas de parciales.', categorias: ['Directa', 'Indirecta'],
        items: [
          { t: 'Otra app de agenda para estudiantes universitarios.', c: 0, e: 'Misma solución, mismo público.' },
          { t: 'Google Calendar.', c: 1, e: 'Resuelve organizar fechas, pero no está pensada para estudiantes.' },
          { t: 'El grupo de WhatsApp del curso donde se avisan las fechas.', c: 1, e: 'Misma necesidad, otro enfoque.' },
          { t: 'Una agenda en papel para estudiantes.', c: 1, e: 'Misma necesidad, otro medio.' },
          { t: 'Una app de organización académica con alertas de exámenes.', c: 0, e: 'Compite por el mismo usuario con una solución similar.' },
        ] },
      { type: 'benchmark', title: 'Benchmarking ponderado del TP 2', intro: 'La tabla del grupo LUMEN. Dale más peso a los criterios que más importan para tu usuario y mirá cómo cambia el ranking.' },
    ],
    exercises: [
      { title: 'Benchmarking en acción (actividad de la Clase 3)', level: 2, prompt: '<p>En equipo, elegí un rubro y sus tres apps: <strong>delivery de comida</strong> (PedidosYa, Rappi, Uber Eats), <strong>billeteras virtuales</strong> (Mercado Pago, Ualá, Brubank), <strong>apps de notas</strong> (Notion, Google Keep, Evernote) o <strong>streaming de música</strong> (Spotify, YouTube Music, Deezer). Compará una tarea común con los criterios de la clase y decidí cuál resuelve mejor la necesidad del usuario y por qué. Tienen 30 minutos.</p>', hints: ['Elegí <strong>una</strong> tarea concreta y la misma en las tres apps (“pedir una pizza”, “transferir $5.000 a un contacto”): si no, comparás cosas distintas.', 'Contá pasos y anotá qué textos usa cada app para lo mismo: eso es eficiencia y vocabulario.'], solution: '<p>Una forma de armarlo, con billeteras y la tarea “transferir dinero a un contacto”:</p><ol><li><strong>Tabla de eficiencia</strong>: cantidad de pasos desde la pantalla inicial hasta la confirmación en cada app, y si hay atajos (contactos frecuentes, QR).</li><li><strong>Contenido y diseño</strong>: qué vocabulario usa cada una (“transferir”, “enviar”, “pagar”), si la jerarquía deja claro el monto y el destinatario, contraste y tamaño de los textos.</li><li><strong>Resultados</strong>: fortalezas y debilidades de cada una y una conclusión: cuál resuelve mejor la necesidad (transferir rápido y sin miedo a equivocarse de destinatario) y qué buena práctica se podría adaptar.</li></ol><p>No hay una app “correcta”: se evalúa que la conclusión salga de la tabla, no de cuál le gusta más al equipo.</p>' },
    ],
    quiz: [
      { q: 'Para Uber, Google Maps es competencia…', o: ['indirecta: resuelve la misma necesidad de moverse, de otra manera', 'directa', 'interna', 'genérica'], a: 0, e: 'Cabify y Didi son directas.' },
      { q: 'Comparar el registro de tu app con el de una app bancaria excelente, aunque no sea competencia, es benchmarking…', o: ['genérico', 'competitivo', 'interno', 'funcional'], a: 0, e: 'Inspirarse en la mejor UX sin importar el rubro.' },
      { q: '¿Cuántas interfaces conviene incluir?', o: ['Entre 3 y 5', 'Una sola', 'Todas las del mercado', 'Al menos 20'], a: 0, e: 'Así el análisis queda enfocado y manejable.' },
      { q: 'En el criterio de estética visual se evalúa…', o: ['accesibilidad, contraste, legibilidad y jerarquía', 'si al equipo le gusta', 'la cantidad de colores', 'el logo'], a: 0, e: 'No es una apreciación subjetiva.' },
      { q: 'La tabla final del informe muestra…', o: ['fortalezas y debilidades de cada competidor', 'el presupuesto', 'las entrevistas', 'la user persona'], a: 0, e: 'Es la síntesis de todo el trabajo.' },
    ],
  },
  {
    id: 'afinidad-empatia-personas',
    module: 'm4',
    title: 'Mapa de afinidad, mapa de empatía y personas',
    keywords: 'mapa de afinidad notas individuales patrones grupos temáticos nombres pregunta de investigación mapa de empatía piensa siente dice hace escucha ve dificultades motivaciones canvas Silvina personas Alan Cooper 1999 The Inmates Are Running the Asylum competencias consumos culturales hábitos modelos mentales contexto proto persona user persona ficha encabezado demográficos bloques biografía objetivos frustraciones habilidades justificación Xtensio Miro FigJam',
    tldr: 'Tres herramientas para pasar de datos sueltos a comprender al usuario. El <strong>mapa de afinidad</strong> agrupa observaciones (una por nota) en grupos con nombre, alrededor de una pregunta de investigación. El <strong>mapa de empatía</strong> explora lo que la persona <mark>dice, piensa, hace y siente</mark>. Una <strong>persona</strong> (Alan Cooper, 1999) es un personaje semificticio que representa a un tipo de usuario: la <strong>proto persona</strong> se basa en supuestos; la <strong>user persona</strong>, en evidencia.',
    goals: ['Construir un mapa de afinidad en cuatro pasos.', 'Completar un mapa de empatía en sus cuadrantes.', 'Diferenciar proto persona y user persona.', 'Armar la ficha completa de una persona con sus bloques y su justificación.'],
    body: `
      <h2>El proceso de conocimiento del usuario</h2>
      ${flow('<strong>Proto persona</strong>: la hipótesis del equipo, armada con Desktop Research y benchmarking.', '<strong>Entrevistas con usuarios</strong>: salir a conversar para contrastar esos supuestos.', '<strong>Mapeo</strong>: el mapa de afinidad para ordenar lo que dijeron y el mapa de empatía para profundizar en una persona.', '<strong>User persona</strong>: la síntesis respaldada por evidencia.')}
      <p class="muted-s">El recorrido de las clases 3 y 4, que se aplica en el TP 2.</p>

      <h2>Mapa de afinidad</h2>
      <p>Agrupa observaciones similares para encontrar patrones y puntos críticos. Da claridad en proyectos complejos, detecta necesidades y problemas comunes, y convierte datos cualitativos en una narrativa con insights accionables.</p>
      ${flow('<strong>Registrar</strong> cada observación en una nota individual: una sola información por nota.', '<strong>Identificar patrones</strong>: agrupar las notas que comparten temática.', '<strong>Crear grupos temáticos</strong>, resumiendo la idea de cada uno y moviendo notas si hace falta.', '<strong>Nombrar cada grupo</strong> con un nombre claro que responda la pregunta de investigación.')}
      ${note('Mantené la pregunta de investigación en el centro y no tengas miedo de reorganizar: las conexiones más interesantes aparecen después de un rato de mover notas.', 'tip')}
      ${lab(0)}

      <h2>Mapa de empatía</h2>
      <p>Obliga a ponerse en el lugar del usuario, más allá de una ficha demográfica (“persona de 25 a 40 años, soltera, con mascotas”).</p>
      ${table(['Dimensión', 'Preguntas guía'], [['<strong>Qué piensa y siente</strong>', '¿Qué le preocupa? ¿Qué lo motiva o lo frustra?'], ['<strong>Qué dice</strong>', '¿Qué expresa en entrevistas o redes? ¿Hay frases que se repiten?'], ['<strong>Qué hace</strong>', '¿Qué pasos sigue de verdad? ¿Se contradice con lo que dice?'], ['<strong>Qué escucha</strong>', 'La influencia de amigos, familia, redes y referentes.'], ['<strong>Qué ve</strong>', 'Su contexto visual, en la interfaz y en su vida, y las alternativas disponibles.'], ['<strong>Dificultades y motivaciones</strong>', '¿Qué obstáculos enfrenta? ¿Qué problema intenta resolver?']])}
      <p>En la práctica se vuelca en un canvas de cuatro cuadrantes: <strong>dice, piensa, hace y siente</strong>. Si un cuadrante te cuesta, es la señal de qué te falta investigar.</p>
      ${lab(1)}

      <h2>Personas</h2>
      <p>Alan Cooper usó el término por primera vez en <em>The Inmates Are Running the Asylum</em> (1999). Una persona permite que todo el equipo visualice al mismo usuario: “María nunca usaría esa función”. Refleja competencias, consumos culturales, hábitos, modelos mentales y contexto.</p>
      ${table(['Proto persona', 'User persona'], [['Simplificada, construida sobre hipótesis del equipo cuando no hay tiempo para investigar. Usa fuentes indirectas: sirve para empezar.', 'Respaldada por datos reales de entrevistas, encuestas y estudios directos: representa con más precisión las necesidades reales.']])}
      <h3>La ficha</h3>
      ${terms([['Encabezado', 'Foto, nombre, profesión o tipo de usuario y una <strong>frase identificatoria</strong> que el equipo recuerde.'], ['Datos demográficos', 'Ciudad, edad, sexo (sin ser el foco), costumbres e intereses.'], ['Bloque 1: sobre el usuario', 'Una biografía de <strong>50 a 60 palabras</strong> sobre su entorno social, laboral y personal.'], ['Bloque 2: objetivos', 'Al menos <strong>3</strong> objetivos concretos y alcanzables.'], ['Bloque 3: frustraciones y motivaciones', 'Al menos <strong>3 y 3</strong>: los puntos de dolor a resolver.'], ['Bloque 4: habilidades', 'Manejo de tecnología en una escala de 1 a 5.'], ['Justificación', 'Por qué representa una porción significativa del público.']])}
      ${lab(2)}
      ${note('En el TP 2 hay que mostrar <strong>qué cambió</strong> de la proto persona a la user persona. En el caso LUMEN, las entrevistas confirmaron el miedo por los datos y la falta de tiempo, y sumaron dos hallazgos: el autoengaño de “algún día lo arreglo” y que el punto de entrega tiene que estar en una institución que dé confianza.', 'exam')}`,
    labs: [
      { type: 'afinidad', title: 'Armá el mapa de afinidad', intro: 'Hallazgos de las entrevistas y del benchmarking del caso LUMEN (anonimizados). Asigná cada nota a un grupo y poneles nombre.',
        pregunta: '¿Qué impide que las personas entreguen sus celulares viejos para reciclar?',
        grupos: ['Acumulación', 'Acceso', 'Privacidad'],
        notas: ['“Lo guardo por si se me rompe el nuevo.”', '“No sé dónde se dejan.”', '“Aunque esté roto, ahí están mis fotos.”', 'El punto más cercano atiende de 9 a 14.', '“Algún día lo arreglo.”', '“Prefiero borrarlo yo antes de darlo.”', 'ecoATM no garantiza el borrado de datos al usuario.', '“Si hubiera un contenedor en la facu, lo dejaría.”', '“Quiero saber quién lo recibe.”', 'Tiene tres celulares viejos en un cajón.'] },
      { type: 'clasificar', title: 'Completá el mapa de empatía', intro: 'Frases y observaciones de una entrevista del caso LUMEN. ¿En qué cuadrante va cada una?', categorias: ['Dice', 'Piensa', 'Hace', 'Siente'],
        items: [
          { t: '“O lo guardo o lo tiro a la basura; reciclarlo, nunca.”', c: 0, e: 'Una frase textual: lo que expresa.' },
          { t: 'Con dos celulares rotos arma uno que funcione y guarda el resto.', c: 2, e: 'Una acción concreta.' },
          { t: 'Le regaló su celular viejo a alguien que lo quería arreglar.', c: 2, e: 'Una acción.' },
          { t: 'Le preocupan sus datos personales.', c: 3, e: 'Una emoción.' },
          { t: 'Cree que los puntos de reciclaje no borran bien los datos.', c: 1, e: 'Una creencia: lo que piensa aunque no lo diga.' },
          { t: 'Antes de vender un equipo, borra sus datos a mano.', c: 2, e: 'Comportamiento observable.' },
        ] },
      { type: 'persona', title: 'Armá la ficha de una persona', intro: 'Arranca con Julián, la user persona del caso LUMEN. La revisión chequea los requisitos de la ficha de la Clase 3.' },
    ],
    quiz: [
      { q: 'En el mapa de afinidad, cada nota debe contener…', o: ['una sola información', 'todas las respuestas de una entrevista', 'el nombre del grupo', 'una solución propuesta'], a: 0, e: 'Así se puede mover y agrupar sin perder claridad.' },
      { q: 'Los cuatro cuadrantes del canvas del mapa de empatía son…', o: ['dice, piensa, hace y siente', 've, oye, toca y huele', 'objetivos, frustraciones, motivaciones y habilidades', 'inicio, nudo, desenlace y epílogo'], a: 0, e: 'Con qué escucha y qué ve como dimensiones complementarias.' },
      { q: '¿Quién introdujo el término “personas” en el diseño centrado en el usuario?', o: ['Alan Cooper, en 1999', 'Jakob Nielsen, en 1993', 'Don Norman, en 1988', 'Peter Morville, en 2004'], a: 0, e: 'En “The Inmates Are Running the Asylum”.' },
      { q: 'La diferencia entre proto persona y user persona es que…', o: ['la proto se basa en supuestos y la user en evidencia real', 'la proto es más detallada', 'la user no tiene foto', 'son lo mismo'], a: 0, e: 'Las entrevistas convierten una en la otra.' },
      { q: '¿Cuántas palabras tiene la biografía de la ficha?', o: ['Entre 50 y 60', 'Más de 200', 'Una frase', 'No lleva biografía'], a: 0, e: 'Bloque 1: sobre el usuario.' },
      { q: 'Si un cuadrante del mapa de empatía te cuesta completarlo…', o: ['es la señal de qué te falta investigar', 'hay que inventarlo', 'se deja vacío', 'se completa con datos demográficos'], a: 0, e: 'Volvé a la investigación.' },
    ],
  },
];
