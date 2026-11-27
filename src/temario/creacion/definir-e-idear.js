/* Unidad 5: definir, idear y el MVP. Material de lectura de la Clase 5, actividades 1 y 2 y TP 3 del grupo LUMEN. */
import { note, def, table, lab, flow, terms, fig } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'definir-pov-storyboard',
    module: 'm6',
    title: 'Definir: usuarios y negocio, POV y storyboard',
    keywords: 'usuarios negocio mediar diseñador definir convergente declaración de problema reajustada 6 9 POV point of view quién qué por qué storyboard storytelling razón héroe conflicto estructura inicio nudo desenlace tres actos IA ChatGPT Storyboarder',
    tldr: 'El negocio quiere rentabilidad y diferenciación; el usuario, facilidad y que le resuelvan el problema: quien diseña <mark>media</mark> entre ambos. <strong>Definir</strong> es convergente: destila la investigación en un problema reformulado desde la perspectiva del usuario, y el <strong>POV</strong> es su brújula. El <strong>storyboard</strong> cuenta ese problema como una secuencia de escenas, con los cuatro elementos del storytelling: <strong>razón, héroe, conflicto y estructura</strong> (inicio, nudo y desenlace).',
    goals: ['Explicar la tensión entre usuarios y negocio y el rol de quien diseña.', 'Reformular un problema desde los insights del usuario.', 'Relacionar el POV con los elementos del storytelling.', 'Construir un storyboard y comprobar que se entiende sin explicarlo.'],
    body: `
      <h2>Usuarios ≠ negocio</h2>
      ${table(['Quién', 'Qué prioriza'], [['El negocio', 'Viabilidad financiera, métricas de rendimiento, diferenciación en el mercado.'], ['Las personas usuarias', 'Facilidad de uso, personalización, funcionalidad que resuelva su problema.'], ['Quien diseña', 'Soluciones que integren ambos: alineadas con las metas comerciales y útiles, relevantes y satisfactorias.']])}
      ${note('No se diseña “a favor” del negocio ni “a favor” del usuario: se busca el punto donde los dos ganan. En la app de comidas, el área comercial quiere combos y postres; quien tiene hambre quiere pedir en dos toques. Las dos tienen razón.', 'tip')}

      <h2>La fase de Definir</h2>
      <p>Organiza todo lo aprendido en una <strong>declaración de problema</strong> que guía las fases siguientes. Es <strong>convergente</strong>: destila los datos para enmarcar el problema correcto. Lo que para una persona es un 6, para otra es un 9: por eso se reformula desde la perspectiva del usuario.</p>
      ${note('<strong>Enmarcar el problema adecuado es la única manera de crear la solución correcta.</strong> Si la definición está mal, la mejor idea del mundo resuelve el problema equivocado.', 'exam')}
      <p>El <strong>POV</strong> conecta a la user persona con su contexto: <strong>¿quién es?</strong>, <strong>¿qué necesita?</strong> y <strong>¿por qué?</strong> (el contexto que justifica la necesidad). Da forma a la empatía y la traduce en una dirección para idear.</p>

      <h2>Storyboard y storytelling</h2>
      <p>El <strong>storyboard</strong> anticipa cómo la persona interactúa con el producto a lo largo del tiempo, en una secuencia de escenas que destaca los momentos clave. Se hace a mano, con dibujos simples: no hace falta dibujar bien. Sirve para entender los porqués y adaptar la experiencia.</p>
      ${table(['Elemento del storytelling', 'En el POV'], [
        ['<strong>Razón</strong> de la historia: un propósito claro', 'El objetivo: solucionar un problema específico (el ¿por qué?).'],
        ['<strong>Personaje principal</strong>: el héroe', 'La user persona. El producto le facilita el camino.'],
        ['<strong>Conflicto inicial</strong>', 'El problema que experimenta; su tensión resalta el valor del producto.'],
        ['<strong>Estructura</strong>: inicio, nudo y desenlace', 'Usuario y contexto; el conflicto; la solución ideal.'],
      ])}
      ${note('Los tres actos aparecen con dos significados. En el storytelling del producto: primer contacto, uso continuo y abandono o renovación. En el POV: presentación del usuario, conflicto y solución ideal. Son dos lecturas de la misma estructura.', 'warn')}
      ${lab(0)}
      <h3>Generar el storyboard con IA: el ejemplo de la cátedra</h3>
      <p>Para la actividad de la Clase 5, la cátedra compartió un prompt de ejemplo que convierte el POV de Martín (Unidad 2) en un storyboard de ocho viñetas. Lo que lo hace funcionar es su estructura:</p>
      ${table(['Parte del prompt', 'En el ejemplo'], [
        ['Formato y estilo', '8 viñetas, ilustración digital limpia, colores cálidos, tono emocional cercano, horizontal 16:9.'],
        ['Personajes con rasgos fijos', 'Martín (unos 40 años, camisa clara, campera de montaña, valija), Chiqui (pelaje claro), Baco (pelaje oscuro) y la cuidadora. “Mantener consistencia visual en todas las viñetas.”'],
        ['Ambientación', 'Bariloche (lago, montañas, living luminoso) y Buenos Aires (oficina, ciudad).'],
        ['Una viñeta por momento, con el plano', 'De “plano general: prepara la valija mientras los perros lo miran” a “plano final: los perros corren a recibirlo”.'],
        ['La emoción al pie de cada viñeta', 'Culpa, esperanza, confianza, alivio: el recorrido emocional del héroe.'],
        ['Restricciones', 'Sin logos ni marcas reales.'],
      ])}
      ${fig('<img src="img/storyboard-martin.webp" width="1400" height="788" loading="lazy" alt="Storyboard de ocho viñetas: Martín prepara la valija en Bariloche y se siente culpable; mira a Chiqui y Baco con culpa y amor; busca un cuidador en la app y ve perfiles con identidad verificada; carga la rutina de los perros; conoce a la cuidadora y siente confianza; en la oficina de Buenos Aires mira el celular y sonríe; recibe la notificación “Paseo completado, comieron todo”; vuelve a Bariloche y los perros corren a recibirlo, con alivio y felicidad.">', 'El storyboard que generó ese prompt (ejemplo compartido por la cátedra). Se entiende quién es Martín, qué problema tiene y cómo se siente, sin explicarlo.')}
      ${note('Este storyboard <strong>sí</strong> integra la solución (la app aparece en las viñetas 3, 4 y 7): la actividad lo recomendaba. Es el storyboard del <strong>estado futuro</strong>. El del TP 3 del grupo LUMEN, en cambio, cuenta el <strong>estado actual</strong>, sin la solución. Los dos son válidos; lo importante es saber cuál se está contando.', 'tip')}
      <h3>¿Funciona el storyboard?</h3>
      <p>En la actividad de la Clase 5, cada grupo genera un storyboard de 6 a 8 escenas (se puede usar IA: ChatGPT, OpenArt, Storyboarder.ai) y lo entrega a otro grupo <strong>sin explicarlo</strong>. Si el otro grupo identifica <strong>quién es la persona, qué problema tiene y cómo se siente</strong>, funciona; si no, hay que ajustar el storyboard o el POV.</p>`,
    labs: [{
      type: 'clasificar', title: 'Ordená el storyboard en tres actos', intro: 'Las ocho escenas del storyboard del TP 3 del grupo LUMEN (el recorrido actual de Julián, antes de la solución).', categorias: ['Inicio', 'Nudo', 'Desenlace'], ordenFijo: false,
      items: [
        { t: 'El cajón: buscando un cargador, encuentra dos celulares que guarda hace meses.', c: 0, e: 'Presenta al héroe y su contexto.' },
        { t: '“Algún día lo arreglo”: deja el de pantalla rota sobre el escritorio.', c: 0, e: 'Todavía es la situación inicial.' },
        { t: 'Lo que quedó adentro: recuerda sus fotos y cuentas, y le inquieta.', c: 1, e: 'Aparece el conflicto: la privacidad.' },
        { t: 'Un lugar que no le queda de paso: el punto queda lejos de su recorrido.', c: 1, e: 'Conflicto: la distancia.' },
        { t: 'Horarios que no coinciden: atienden durante su jornada laboral.', c: 1, e: 'Conflicto: el tiempo.' },
        { t: 'Quién recibe el celular: no sabe quién se hará cargo del equipo.', c: 1, e: 'Conflicto: la confianza.' },
        { t: 'La decisión postergada: piensa en tirarlo, pero le preocupan sus datos.', c: 2, e: 'El desenlace de la historia actual.' },
        { t: 'De vuelta al cajón: alivio por conservarlo y frustración por seguir acumulando.', c: 2, e: 'Cierra la historia: el problema sigue sin resolver.' },
      ],
    }],
    quiz: [
      { q: '¿Qué rol cumple quien diseña entre el negocio y los usuarios?', o: ['Media: busca soluciones donde ambas partes ganen', 'Defiende siempre al usuario contra el negocio', 'Ejecuta lo que pide el negocio', 'Elige al azar'], a: 0, e: 'Encuentra los puntos de convergencia.' },
      { q: 'Definir es un proceso…', o: ['convergente', 'divergente', 'aleatorio', 'opcional'], a: 0, e: 'Destila los datos en un problema concreto.' },
      { q: 'En el storytelling del POV, el héroe es…', o: ['la user persona', 'el producto', 'el equipo de diseño', 'el negocio'], a: 0, e: 'El producto le facilita el camino al héroe.' },
      { q: 'Un storyboard cumple su función cuando…', o: ['otra persona entiende quién es el usuario, qué problema tiene y cómo se siente sin que se lo expliquen', 'está muy bien dibujado', 'tiene más de 20 escenas', 'muestra la solución en la primera escena'], a: 0, e: 'Es la prueba de la actividad de la Clase 5.' },
      { q: 'En el prompt de storyboard de la cátedra, ¿por qué se describen los rasgos de cada personaje?', o: ['Para que la IA mantenga la consistencia visual en todas las viñetas', 'Para que el storyboard sea más largo', 'Porque lo exige la herramienta', 'Para reemplazar el POV'], a: 0, e: '“Mantener consistencia visual en todas las viñetas”: si Martín cambia de cara en cada escena, la historia no se entiende.' },
      { q: 'En el ciclo de uso del producto, el desenlace es…', o: ['el abandono o la renovación de la relación con el producto', 'el primer contacto', 'el uso continuo', 'el conflicto'], a: 0, e: 'Inicio: primer contacto; nudo: uso continuo.' },
    ],
  },
  {
    id: 'ideacion',
    module: 'm6',
    title: 'Idear: técnicas y la Matriz de Ideación',
    keywords: 'ideación pensamiento lineal disruptivo brainstorming crazy 8 eights how might we cómo podríamos SCAMPER votación por puntos dot voting matriz de ideación cuadrantes realizabilidad innovación',
    tldr: 'Idear es explorar muchas soluciones y después elegir. Se combinan el <strong>pensamiento lineal</strong> (organiza y evalúa la factibilidad) y el <strong>disruptivo</strong> (desafía lo convencional). Técnicas: <strong>brainstorming</strong> sin censura, <strong>Crazy 8’s</strong> (ocho bocetos en ocho minutos), preguntas <strong>“¿Cómo podríamos…?”</strong>, <strong>benchmarking</strong> como inspiración. Para elegir, la <mark>Matriz de Ideación</mark> ubica cada idea en cuatro cuadrantes según realizabilidad e innovación.',
    goals: ['Diferenciar pensamiento lineal y disruptivo.', 'Aplicar brainstorming, Crazy 8’s y preguntas “¿Cómo podríamos…?”.', 'Interpretar los cuatro cuadrantes de la Matriz de Ideación y decidir qué hacer con cada idea.'],
    body: `
      <h2>Dos formas de pensar</h2>
      ${terms([['Pensamiento lineal', 'Organiza y evalúa ideas manteniendo el foco en los requisitos y la factibilidad.'], ['Pensamiento disruptivo', 'Impulsa la innovación: desafía las normas y va más allá de lo convencional.']])}

      <h2>Técnicas para generar ideas</h2>
      ${table(['Técnica', 'Cómo funciona'], [
        ['<strong>Brainstorming</strong>', 'Muchas ideas sin censura y sin juzgar; la cantidad trae calidad. El TP 1 pide un mínimo de 15.'],
        ['<strong>Crazy 8’s</strong>', 'Una hoja doblada en ocho: ocho bocetos de ideas distintas en ocho minutos, uno por minuto. La presión de tiempo saltea el autocensor.'],
        ['<strong>“¿Cómo podríamos…?”</strong>', 'Cada punto de dolor reformulado como pregunta abierta (Unidad 4).'],
        ['<strong>Benchmarking</strong>', 'Inspirarse en cómo otros resolvieron necesidades parecidas (Unidad 3).'],
        ['<strong>Votación por puntos</strong>', 'Cada integrante reparte unos pocos votos entre las ideas: una forma rápida de converger.'],
      ])}
      ${note('Separá los dos momentos: primero divergir, después converger. Juzgar una idea apenas se dice es la forma más rápida de matar la creatividad del equipo.', 'tip')}

      <h2>La Matriz de Ideación</h2>
      ${table(['Cuadrante', 'Cómo es la idea', 'Qué hacer'], [
        ['<strong>1</strong>', 'Muy realizable y muy innovadora', 'Ideal para desarrollar: candidata fuerte para prototipar.'],
        ['<strong>2</strong>', 'Poco realizable y muy innovadora', 'Opción interesante para el largo plazo o si aumentan los recursos.'],
        ['<strong>3</strong>', 'Muy realizable y poco innovadora', 'Práctica pero menos disruptiva: solución temporal o de bajo riesgo.'],
        ['<strong>4</strong>', 'Poco realizable y poco innovadora', 'Se descarta o queda en espera hasta replantearla.'],
      ])}
      ${lab(0)}
      ${note('La matriz equilibra creatividad y practicidad: asegura que la idea elegida no solo resuelva el problema, sino que se pueda hacer con los recursos, el tiempo y la tecnología disponibles.', 'exam')}`,
    labs: [{ type: 'matrizIdeas', title: 'Ubicá las ideas en los cuadrantes', intro: 'Las ideas del TP 1 del grupo LUMEN. Probá bajar la factibilidad de la ganadora a 2: ¿en qué cuadrante cae?' }],
    quiz: [
      { q: 'Crazy 8’s consiste en…', o: ['ocho bocetos de ideas distintas en ocho minutos', 'ocho entrevistas en un día', 'ocho criterios de evaluación', 'ocho pantallas de prototipo'], a: 0, e: 'La presión de tiempo evita autocensurarse.' },
      { q: 'El pensamiento disruptivo…', o: ['desafía las normas para innovar', 'evalúa la factibilidad', 'ordena las ideas por costo', 'reemplaza al lineal'], a: 0, e: 'Se complementa con el lineal.' },
      { q: 'Una idea muy realizable pero poco innovadora…', o: ['sirve como solución temporal o de bajo riesgo', 'se descarta siempre', 'es la ideal para prototipar', 'se guarda para el largo plazo'], a: 0, e: 'Cuadrante 3.' },
      { q: '¿Qué cuadrante de la matriz conviene llevar a prototipo?', o: ['El 1: muy realizable y muy innovadora', 'El 2', 'El 3', 'El 4'], a: 0, e: 'Equilibrio entre practicidad e innovación.' },
    ],
  },
  {
    id: 'mvp',
    module: 'm6',
    title: 'El producto mínimo viable (MVP)',
    keywords: 'MVP producto mínimo viable validar hipótesis reducir riesgo retroalimentación temprana early adopters patineta auto WhatsApp iPhone Airbnb Instagram Burbn Twitter Twttr Dropbox video Facebook Thefacebook nueve pasos imprescindibles deseables secundarias iterar pivotar escalar criterio de éxito',
    tldr: 'El <strong>MVP</strong> es la versión más simple del producto con <mark>solo las funciones esenciales para validar una hipótesis</mark>. Reduce riesgo y tiempo, y da retroalimentación temprana de los <strong>early adopters</strong>. Cada versión ya sirve para algo: patineta, monopatín, bicicleta, moto, auto; no una rueda, un chasis y recién al final un auto. Se planifica en nueve pasos y termina en una decisión: <strong>iterar, pivotar o escalar</strong>.',
    goals: ['Definir MVP y early adopters.', 'Distinguir un MVP de un producto incompleto.', 'Clasificar funciones en imprescindibles, deseables y secundarias.', 'Plantear una hipótesis con criterio de éxito y decidir entre iterar, pivotar o escalar.'],
    body: `
      <h2>Qué es</h2>
      ${def('MVP', 'Una versión simplificada del producto que contiene solo las funciones esenciales para validar una hipótesis o un aspecto del negocio, y recolectar información sobre cómo reaccionan los clientes.')}
      ${terms([['Validar hipótesis', '¿Hay interés? ¿Las funciones principales satisfacen la necesidad?'], ['Reducir riesgo y tiempo', 'Sin desarrollar funciones innecesarias.'], ['Feedback temprano', 'Los primeros usuarios orientan el desarrollo.'], ['Early adopters', 'Personas dispuestas a probar versiones iniciales, aunque tengan limitaciones, porque les motiva participar en construir algo nuevo.']])}
      ${note('Entre un producto cargado de funciones secundarias y uno simple centrado en el problema principal, <strong>el MVP es el segundo</strong>. Y en el esquema del auto: la fila que va de patineta a auto, donde cada versión ya permite moverse y aprender, es la lógica del MVP.', 'exam')}

      <h2>Cómo empezaron los grandes</h2>
      <p>La Actividad 2 de la Clase 5 propone elegir un caso, estudiarlo y analizar qué características de un MVP tuvo su primera versión:</p>
      ${table(['Caso', 'Su primera versión', 'Qué aprendieron'], [
        ['<strong>WhatsApp</strong> (2009)', 'Una app para iPhone que mostraba en la lista de contactos si cada persona estaba en el trabajo o en una llamada. Fallaba seguido: Jan Koum pensó en abandonar.', 'Con las notificaciones push, los usuarios empezaron a usar el estado para mandarse mensajes. La versión 2.0 sumó la mensajería y llegó a unos 250.000 usuarios activos.'],
        ['<strong>iPhone</strong> (2007)', 'Dos modelos (4 GB a USD 499 y 8 GB a USD 599), solo con contrato de AT&T, y aplicaciones de terceros como aplicaciones web en Safari.', 'Filas el día del lanzamiento: los early adopters. En septiembre bajaron el modelo de 8 GB a USD 399.'],
        ['<strong>Dropbox</strong> (2007-2008)', 'Un <strong>video</strong> en Digg que mostraba el producto en pantalla, con chistes internos para ese público. La publicidad paga les costaba entre USD 500 y 1.000 por usuario.', 'La lista de espera de la beta pasó de 5.000 a 75.000 personas en un día. Drew Houston llamó “producto mínimo viable” a sumar funciones a medida que estaban listas.'],
        ['<strong>Airbnb</strong> (2007-2008)', 'Colchones inflables en su living de San Francisco durante una conferencia sin hoteles; después, el sitio Airbedandbreakfast.com.', 'En marzo de 2009 tenían 10.000 usuarios y 2.500 alojamientos, y acortaron el nombre.'],
        ['<strong>Instagram</strong> (2010)', 'Burbn, una app de check-ins con fotos.', 'Los check-ins se parecían a Foursquare y lo que la gente usaba era compartir fotos: <strong>pivotaron</strong>. Cerca de un millón de usuarios en dos meses.'],
        ['<strong>Twitter</strong> (2006)', 'Twttr, un prototipo interno de Odeo: mensajes por SMS a un grupo pequeño, limitados a 140 caracteres.', 'Lanzamiento público en julio de 2006.'],
        ['<strong>Facebook</strong> (2004)', 'Thefacebook, basado en el directorio de fotos de estudiantes, solo para Harvard College.', 'Se abrió a otras universidades, al público general en 2006, y sumó el News Feed.'],
      ])}
      <p>Dropbox no probaba la tecnología con su video: probaba la hipótesis de que la gente <strong>quería</strong> ese servicio. WhatsApp e Instagram muestran la otra cara: el MVP reveló un uso que el equipo no había planeado, y lo siguieron.</p>
      ${lab(1)}

      <h2>Los nueve pasos</h2>
      ${flow('Definir el problema a resolver.', 'Identificar al público objetivo (los early adopters).', 'Definir las funcionalidades esenciales: listar todas y separar imprescindibles, deseables y secundarias.', 'Agrupar tareas y funcionalidades por relevancia y perfil.', 'Desarrollar un prototipo básico.', 'Lanzar el MVP por los canales adecuados.', 'Obtener retroalimentación.', 'Analizar resultados y decidir: <strong>iterar</strong> (mejorar), <strong>pivotar</strong> (cambiar la propuesta o el enfoque) o <strong>escalar</strong> (crecer).', 'Planificar las versiones futuras.')}
      ${lab(0)}
      ${note('Pivotar o descartar una idea no es un fracaso: es para eso que se construye un MVP. Es mucho más barato enterarse con una versión mínima que después de meses de desarrollo.', 'tip')}
      <h3>Una hipótesis que se pueda medir</h3>
      <p>El grupo LUMEN planteó: “Si el punto queda cerca del trayecto habitual, pertenece a una institución reconocible y ofrece seguimiento del borrado, <strong>al menos 6 de 10</strong> personas del perfil que registren un celular lo entregarán en dos semanas; y entre quienes reciban una constancia, <strong>al menos el 80 %</strong> podrá encontrarla sin ayuda.” Tiene condición, población, plazo y un umbral: así se sabe si se cumplió.</p>`,
    labs: [{
      type: 'clasificar', title: '¿Entra en el MVP?', intro: 'Las funciones que listó el grupo LUMEN para su app. Clasificalas como en la Actividad 2 de la Clase 5.', categorias: ['Imprescindible (MVP)', 'Deseable (después)', 'Secundaria (versiones futuras)'],
      items: [
        { t: 'Buscar puntos de entrega.', c: 0, e: 'Sin esto no hay entrega posible.' },
        { t: 'Ver horarios y equipos aceptados.', c: 0, e: 'Evita un viaje fallido y muestra quién recibe.' },
        { t: 'Mostrar el QR de entrega.', c: 0, e: 'Vincula el equipo con su seguimiento.' },
        { t: 'Descargar el comprobante de borrado.', c: 0, e: 'Es la hipótesis central: la evidencia del borrado.' },
        { t: 'Sugerir puntos sobre el recorrido habitual.', c: 1, e: 'Mejora la experiencia, pero se puede validar sin esto.' },
        { t: 'Avisos cuando cambia el estado de la entrega.', c: 1, e: 'Cómodo, no esencial.' },
        { t: 'Ranking de reciclaje por institución.', c: 2, e: 'No ataca las barreras principales.' },
        { t: 'Estadísticas de impacto ambiental.', c: 2, e: 'Interesante para versiones futuras.' },
      ],
    }, {
      type: 'clasificar', title: 'Analizá los casos: ¿qué tipo de MVP fue?', intro: 'Datos de la Actividad 2 de la Clase 5. Para cada primera versión, ¿qué la caracteriza mejor?', categorias: ['Un video o una demo del concepto', 'Una versión manual y mínima del servicio', 'Un pivote hacia lo que los usuarios ya usaban', 'Un público inicial acotado'],
      items: [
        { t: 'Dropbox publica en Digg un video del producto y la lista de espera pasa de 5.000 a 75.000 personas.', c: 0, e: 'Midió el interés antes de construir la versión completa.' },
        { t: 'Airbnb alquila colchones inflables en su propio living durante una conferencia.', c: 1, e: 'El servicio funcionando a mano, sin plataforma.' },
        { t: 'Instagram deja los check-ins de Burbn y se queda con compartir fotos.', c: 2, e: 'Siguió el uso real de sus primeros usuarios.' },
        { t: 'WhatsApp nota que la gente usa el estado para mandarse mensajes y lanza la mensajería.', c: 2, e: 'El MVP reveló un uso no planeado.' },
        { t: 'Thefacebook solo admite estudiantes de Harvard College.', c: 3, e: 'Validar con una comunidad chica antes de abrirse.' },
        { t: 'Twttr se usa primero dentro de Odeo, entre los empleados.', c: 3, e: 'Un prototipo interno con un grupo pequeño.' },
      ],
    }],
    quiz: [
      { q: 'Un MVP es…', o: ['la versión más simple con solo lo esencial para validar una hipótesis', 'el producto completo con todas las funciones', 'un prototipo en papel sin usuarios', 'la primera mitad del producto final'], a: 0, e: 'Cada versión ya resuelve la necesidad y permite aprender.' },
      { q: '¿A quién se dirige principalmente un MVP?', o: ['A los early adopters', 'A todos los usuarios del mercado', 'Solo al equipo interno', 'A los inversores'], a: 0, e: 'Toleran limitaciones y dan feedback valioso.' },
      { q: '¿Qué le pasó a WhatsApp con su primera versión?', o: ['La gente usó el estado para mandarse mensajes y eso llevó a la mensajería de la versión 2.0', 'Fue un éxito inmediato tal como estaba pensada', 'Empezó solo en Harvard', 'Empezó como un video en Digg'], a: 0, e: 'El MVP reveló un uso que el equipo no había planeado.' },
      { q: '¿Qué hipótesis probaba Dropbox con su video?', o: ['Si la gente quería ese servicio, antes de construirlo', 'Si la tecnología funcionaba', 'Cuánto costaba el almacenamiento', 'Si el video se viralizaba'], a: 0, e: 'Medir interés sin construir el producto.' },
      { q: 'Si el MVP no cumple las expectativas, se puede…', o: ['pivotar: cambiar la propuesta de valor o el enfoque', 'escalar igual', 'agregar todas las funciones', 'no hacer nada'], a: 0, e: 'Iterar, pivotar o escalar.' },
      { q: '¿Qué hace medible una hipótesis de MVP?', o: ['Condición, población, plazo y un umbral de éxito', 'Que sea optimista', 'Que use la palabra “usuarios”', 'Que la apruebe el docente'], a: 0, e: 'Como el “6 de 10 en dos semanas” del caso LUMEN.' },
    ],
  },
];
