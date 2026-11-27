/* Unidad 6, primera parte: arquitectura de la información, card sorting y flujos. Aplicados en los TP 3 y 4 del grupo LUMEN;
   la teoría sigue a Nielsen Norman Group (Spencer, Card Sorting, 2009; Laubheimer y Kaplan, User journeys vs. user flows) y Hoober. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'arquitectura-y-card-sorting',
    module: 'm7',
    title: 'Arquitectura de la información y card sorting',
    keywords: 'arquitectura de la información organización etiquetado navegación búsqueda mapa de sitio jerárquico secuencial matricial card sorting abierto cerrado híbrido moderado individual tarjetas participantes matriz de similitud dendrograma Trello Optimal Workshop tree testing',
    tldr: 'La <strong>arquitectura de la información</strong> organiza y rotula el contenido para que se encuentre: la estructura se dibuja en un <strong>mapa de sitio</strong>. Para validarla con personas reales se usa el <strong>card sorting</strong>: cada participante agrupa tarjetas (una por función) y nombra los grupos. Es <strong>abierto</strong> (los participantes crean los grupos), <strong>cerrado</strong> (los grupos ya existen) o <strong>híbrido</strong>. La <mark>matriz de similitud</mark> muestra qué tarjetas van juntas y cuáles generan dudas.',
    goals: ['Definir arquitectura de la información y sus sistemas.', 'Leer y dibujar un mapa de sitio.', 'Diferenciar card sorting abierto, cerrado e híbrido.', 'Analizar un card sorting con una matriz de similitud y ajustar el mapa de sitio.'],
    body: `
      <h2>Arquitectura de la información</h2>
      <p>Es una de las especialidades de UX (Unidad 1): organizar y estructurar el contenido para que sea claro y navegable. Responde dos preguntas: <strong>¿dónde está cada cosa?</strong> y <strong>¿cómo se llama?</strong>. Rosenfeld y Morville la dividen en cuatro sistemas: <strong>organización</strong> (cómo se agrupa), <strong>etiquetado</strong> (cómo se nombra), <strong>navegación</strong> (cómo se mueve el usuario) y <strong>búsqueda</strong>.</p>
      <h3>El mapa de sitio</h3>
      ${table(['Tipo', 'Estructura', 'Cuándo'], [['<strong>Jerárquico</strong>', 'Un inicio y secciones que se abren en subsecciones (un árbol).', 'Lo más común: apps y sitios con secciones claras.'], ['<strong>Secuencial</strong>', 'Pasos en orden fijo.', 'Procesos guiados: un registro, un pago.'], ['<strong>Matricial</strong>', 'Varios caminos entre contenidos relacionados.', 'Contenido que se explora de muchas formas.']])}
      <p>El mapa inicial del grupo LUMEN era jerárquico: <strong>Inicio</strong> lleva a <strong>Puntos de entrega</strong>, <strong>Entregar un equipo</strong> y <strong>Mis entregas</strong>, cada una con solo las funciones imprescindibles del MVP.</p>

      <h2>Card sorting</h2>
      ${def('Card sorting', 'Técnica en la que los participantes agrupan tarjetas con temas o funciones en las categorías que les resultan lógicas. Muestra cómo las personas esperan encontrar la información.', 'Donna Spencer, Card Sorting (2009)')}
      ${table(['Tipo', 'Cómo', 'Para qué'], [['<strong>Abierto</strong>', 'Cada participante arma y nombra sus grupos.', 'Descubrir cómo las personas organizan y nombran: al principio.'], ['<strong>Cerrado</strong>', 'Las categorías ya existen; se ubican las tarjetas.', 'Validar una estructura ya propuesta.'], ['<strong>Híbrido</strong>', 'Hay categorías, pero se pueden crear nuevas.', 'Validar y descubrir a la vez.']])}
      ${flow('Definir el objetivo: qué estructura se quiere validar.', 'Preparar las tarjetas: una por función o contenido, con nombres claros y numeradas.', 'Elegir modalidad (individual, para que no se influyan) y soporte (papel, Trello, Optimal Workshop).', 'Reclutar participantes del perfil de la persona (entre 5 y 15).', 'Pedir que agrupen, nombren y expliquen en voz alta por qué.', 'Analizar: agrupaciones que se repiten, tarjetas que generan confusión y nombres propuestos.', 'Ajustar el mapa de sitio y explicar qué cambió y por qué.')}
      ${lab(0)}
      ${note('En el TP 3 del grupo LUMEN, las tarjetas 1-2 y 4-5 quedaron juntas en el 100 % de los casos; la tarjeta 3 (“Entender cómo se borran los datos”) fue la más dispersa. Las personas la veían como <strong>información para decidir</strong>, no como un paso de la entrega: por eso pasó de “Entregar un equipo” a “Puntos de entrega”, con un enlace desde el registro.', 'exam')}
      <p>Para validar la estructura resultante se puede hacer un <strong>tree testing</strong>: se muestra solo el árbol de navegación, sin diseño, y se pide encontrar algo. Si la gente acierta el camino, la arquitectura funciona.</p>`,
    labs: [{ type: 'cardSorting', title: 'Matriz de similitud del card sorting', intro: 'Las agrupaciones de los 7 participantes del TP 3 del grupo LUMEN. Mové el umbral para ver qué grupos emergen y sumá tu propio ordenamiento.' }],
    quiz: [
      { q: 'En un card sorting abierto…', o: ['los participantes crean y nombran sus propios grupos', 'las categorías ya están definidas', 'el equipo agrupa las tarjetas', 'no hay tarjetas'], a: 0, e: 'El cerrado valida categorías existentes.' },
      { q: '¿Para qué sirve la matriz de similitud?', o: ['Para ver en qué proporción de participantes dos tarjetas quedaron juntas', 'Para medir el contraste de colores', 'Para ordenar las ideas por innovación', 'Para calcular el SUS'], a: 0, e: 'Revela grupos sólidos y tarjetas conflictivas.' },
      { q: '¿Por qué el card sorting se hace individualmente?', o: ['Para que los participantes no se influyan entre sí', 'Porque es más rápido', 'Porque no se pueden juntar', 'Para ahorrar tarjetas'], a: 0, e: 'Cada mirada cuenta por separado.' },
      { q: 'Los cuatro sistemas de la arquitectura de la información son…', o: ['organización, etiquetado, navegación y búsqueda', 'color, tipografía, íconos y espaciado', 'empatizar, definir, idear y testear', 'datos, procesos, interfaz y red'], a: 0, e: 'Según Rosenfeld y Morville.' },
      { q: 'Para validar solo la estructura de navegación, sin diseño, se usa…', o: ['un tree testing', 'un A/B testing', 'una encuesta Likert', 'un journey map'], a: 0, e: 'Se pide encontrar algo en el árbol.' },
    ],
  },
  {
    id: 'flujos',
    module: 'm7',
    title: 'Task flow, user flow y wireflow',
    keywords: 'task flow flujo de tarea user flow flujo de usuario wireflow disparador acción destino decisiones estados error vacío pendiente diagrama rombo rectángulo camino feliz casos alternativos tarea principal rutas rojas',
    tldr: 'Tres diagramas para pensar cómo se recorre el producto. El <strong>task flow</strong> muestra los pasos de <strong>una tarea</strong> en un único camino, igual para todos. El <strong>user flow</strong> agrega los puntos de entrada, las <mark>decisiones y los casos alternativos</mark> de un tipo de usuario: errores, estados vacíos, pendientes. El <strong>wireflow</strong> combina el flujo con las pantallas (wireframes) y marca en cada conexión <strong>disparador, acción y destino</strong>.',
    goals: ['Diferenciar task flow, user flow y wireflow.', 'Incluir decisiones, errores y estados en un user flow.', 'Describir una interacción como disparador, acción y destino.', 'Elegir la tarea principal de un prototipo.'],
    body: `
      <h2>Tres diagramas</h2>
      ${table(['Diagrama', 'Qué muestra', 'Ejemplo del caso LUMEN'], [
        ['<strong>Task flow</strong>', 'Los pasos de una tarea, en un camino lineal, igual para cualquier usuario.', 'Abrir Mis entregas → elegir el equipo → ver el estado → descargar el comprobante.'],
        ['<strong>User flow</strong>', 'El recorrido de un tipo de usuario con sus decisiones y ramas: qué pasa si el borrado está pendiente, si falla la carga, si no hay entregas.', 'Si el estado es verificado, descarga; si es pendiente, se informa sin botón de descarga; si no se verificó, se ofrece soporte.'],
        ['<strong>Wireflow</strong>', 'El flujo dibujado con las pantallas: cada flecha es una interacción.', 'La tarjeta del Samsung (disparador) carga su estado (acción) y abre “Estado: verificado” (destino).'],
      ])}
      <p>En los diagramas se usan rectángulos para las pantallas o pasos, rombos para las decisiones y flechas para las transiciones. Además del <strong>camino feliz</strong>, hay que dibujar los <strong>estados</strong>: error de carga, lista vacía, pendiente, error de descarga, confirmación.</p>
      ${lab(0)}
      ${note('Para elegir la <strong>tarea principal</strong> del prototipo, el grupo LUMEN tomó la que ataca la preocupación central de su persona (la privacidad): consultar el estado y descargar el comprobante. Y fijó una regla de diseño: el comprobante solo aparece si el borrado está verificado; registrar el equipo o mostrar el QR <strong>no</strong> equivale a confirmar el borrado.', 'exam')}
      <h3>Disparador, acción y destino</h3>
      ${terms([['Disparador', 'Lo que hace el usuario: tocar una tarjeta, presionar un botón.'], ['Acción', 'Lo que hace el sistema: carga el estado de esa entrega.'], ['Destino', 'Dónde termina: la pantalla “Estado”, con el comprobante o la etapa del borrado.']])}
      <p>Nombrar cada conexión así es lo que después permite armar el prototipo navegable sin ambigüedades: en Figma o en una herramienta de IA, cada botón tiene un destino.</p>
      ${note('Las tareas que más importan son las <strong>rutas rojas</strong>: las críticas o las más frecuentes. Tienen que ser rápidas y suaves, aunque otras funciones queden menos a mano.', 'tip')}`,
    labs: [{ type: 'wireflow', title: 'Recorré el wireflow', intro: 'Una versión navegable del wireflow del TP 4 del grupo LUMEN. Hacé la tarea y compará tus toques con el camino más corto.' }],
    quiz: [
      { q: '¿Qué agrega un user flow respecto de un task flow?', o: ['Las decisiones y los casos alternativos de un tipo de usuario', 'Los colores de la interfaz', 'La investigación con usuarios', 'El presupuesto'], a: 0, e: 'El task flow es un único camino lineal.' },
      { q: 'En un wireflow, “tocar la tarjeta del dispositivo” es…', o: ['el disparador', 'la acción', 'el destino', 'un estado vacío'], a: 0, e: 'La acción la hace el sistema; el destino es la pantalla a la que llega.' },
      { q: 'En un diagrama de flujo, las decisiones se dibujan con…', o: ['rombos', 'círculos', 'estrellas', 'líneas punteadas'], a: 0, e: 'Rectángulos para pasos o pantallas.' },
      { q: '¿Por qué hay que diseñar el estado “pendiente” y el de error?', o: ['Porque el usuario los va a encontrar, y sin diseño quedan confusos o engañosos', 'Porque lo pide la herramienta', 'No hace falta: solo el camino feliz', 'Para que haya más pantallas'], a: 0, e: 'Por ejemplo, nunca mostrar una constancia de éxito si no se verificó.' },
      { q: 'Las rutas rojas son…', o: ['las tareas críticas o más frecuentes, que tienen que ser rápidas y suaves', 'los errores del sistema', 'las pantallas en rojo', 'los flujos que se descartan'], a: 0, e: 'David Travis, en la lectura de diseño centrado en el usuario.' },
    ],
  },
];
