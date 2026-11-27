/* Unidad 1: introducción al diseño UX. Clases 1 y 2 de la cátedra (presentación y "UX: la experiencia de usuario"). */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'ux-y-ui',
    module: 'm1',
    title: 'UX y UI: qué es cada una y quién hace qué',
    keywords: 'UX experiencia de usuario UI interfaz de usuario proceso iterativo investigación diseño de interacción prototipado iteración roles UX researcher UX writer UI designer frontend motion Design Thinking UCD Lean UX arquitectura de la información content strategy usabilidad Don Norman',
    tldr: 'La <strong>UX</strong> (experiencia de usuario) es <mark>todo lo que la persona siente, percibe y resuelve</mark> al usar un producto; la <strong>UI</strong> (interfaz) son los elementos visuales y táctiles con los que interactúa. UX es la lógica y está presente de principio a fin; UI le da forma visual en una segunda etapa. El proceso UX es iterativo: investigar, diseñar la interacción, prototipar y probar, e iterar. Para recordar: <strong>UX es proceso; UI es forma; juntos hacen el producto</strong>.',
    goals: ['Definir UX y UI y explicar cómo se relacionan.', 'Describir las cuatro etapas del proceso UX.', 'Reconocer los roles de un equipo de diseño y qué hace cada uno.', 'Explicar por qué el diseño centrado en el usuario importa hoy.'],
    body: `
      <h2>Por qué importa</h2>
      <p>El usuario dejó de ser un elemento pasivo: hoy está en el centro del desarrollo. Y no alcanza con la estética: facilidad de uso, ergonomía, simplicidad y accesibilidad son una condición, no un extra. Normas como la <strong>ISO 9241</strong> (ergonomía de la interacción) y las pautas <strong>WCAG 2.1 AA</strong> marcan la calidad de uso en el mundo profesional, y todo ingeniero que diseña software tiene que garantizarlas.</p>
      ${def('', 'El verdadero problema es que los diseñadores no escuchan a los usuarios… Un buen diseño requiere investigación, empatía y validación constante. Si no entendés el contexto, la cultura y los sueños de tu usuario, estás diseñando a ciegas.', 'Adaptación del capítulo 1 de “The Design of Everyday Things”, Don Norman')}

      <h2>UX y UI</h2>
      ${table(['', 'UX: experiencia de usuario', 'UI: interfaz de usuario'], [
        ['Qué es', 'Todo lo que el usuario siente, percibe y resuelve al interactuar con el producto.', 'Los elementos visuales y táctiles con los que interactúa directamente.'],
        ['Se ocupa de', 'La lógica y la funcionalidad.', 'Cómo esa lógica se traduce en una interfaz atractiva y utilizable.'],
        ['Cuándo', 'Todo el desarrollo: desde que se piensa, analiza e investiga hasta las pruebas de usabilidad.', 'Desde una segunda etapa: incorpora los elementos visuales y gráficos.'],
        ['Ejemplo', 'Decide cuál va a ser el llamado a la acción (“Agregar al carrito”).', 'Decide su color, iconografía y tipografía para que sea accesible.'],
      ])}
      <p>La UI incluye botones (que indican claramente qué acción hacen), menús de navegación, tipografía (legible y con jerarquía), íconos (intuitivos sin texto adicional), colores (que resaltan lo importante y son accesibles) y espaciado y alineación (que evitan que se sienta abrumadora). La interacción ocurre por clics, toques, deslizamientos y gestos; y la accesibilidad exige contraste adecuado, tamaños de fuente ajustables y compatibilidad con lectores de pantalla.</p>
      ${note('Sin una interfaz bien diseñada, incluso un sistema con buena UX puede volverse confuso o frustrante. Y una interfaz linda sobre una lógica mal pensada es una experiencia accidental.', 'tip')}
      ${lab(0)}

      <h2>Un proceso iterativo y colaborativo</h2>
      ${flow('<strong>Investigación y análisis</strong>: entrevistas, encuestas y estudios de comportamiento para entender quiénes serán los usuarios.', '<strong>Diseño de interacción</strong>: se planifican los flujos de tareas y las acciones que el usuario podrá hacer.', '<strong>Prototipado y pruebas</strong>: prototipos rápidos y económicos, probados con usuarios reales.', '<strong>Iteración y mejora</strong>: ajustes según los resultados, repitiendo el ciclo las veces que haga falta.')}
      ${terms([
        ['Metodologías clave', '<strong>Design Thinking</strong> (empatizar, definir, idear, prototipar, testear), <strong>diseño centrado en el usuario</strong> (el usuario como referencia en todas las fases) y <strong>Lean UX</strong> (ciclos rápidos de prueba y error, la rapidez antes que la perfección).'],
        ['Especialidades', '<strong>Investigación de usuarios</strong> (información para decidir), <strong>arquitectura de la información</strong> (organizar el contenido para que sea claro y navegable), <strong>usabilidad</strong> (fácil de usar y a la altura de las expectativas) y <strong>estrategia de contenido</strong> (contenido relevante y útil).'],
      ])}

      <h2>El equipo detrás del producto</h2>
      ${table(['Rol', 'Qué hace'], [
        ['<strong>UX Researcher</strong>', 'Investiga para entender a los usuarios: entrevistas, encuestas y pruebas.'],
        ['<strong>UX Writer</strong>', 'Redacta los textos de la interfaz: botones, instrucciones, mensajes claros.'],
        ['<strong>UI Designer</strong>', 'Crea la apariencia visual: colores, tipografías, íconos e imágenes.'],
        ['<strong>UI Frontend Developer</strong>', 'Convierte los diseños en código que funciona en distintos dispositivos.'],
        ['<strong>UI Motion Designer</strong>', 'Diseña animaciones y transiciones que dan retroalimentación visual.'],
      ])}
      ${note('“¿Es posible estacionar los martes a las 8?” El cartel de estacionamiento del ejemplo de la clase muestra todo el problema: información desordenada, sin contexto, rojo y negro que no se distinguen, letra chica. El rediseño agrupa por día y horario, usa un color para “permitido” y otro para “prohibido” y una tipografía legible: <strong>sin tener en cuenta al usuario, no se puede hacer UX</strong>.', 'exam')}`,
    labs: [{
      type: 'clasificar', title: '¿Es una decisión de UX o de UI?',
      categorias: ['UX', 'UI'],
      items: [
        { t: 'Decidir que el pago se haga en una sola pantalla en lugar de tres.', c: 0, e: 'Es el flujo de la tarea: lógica y funcionalidad.' },
        { t: 'Elegir el azul del botón “Pagar” y su tamaño de letra.', c: 1, e: 'Forma visual del elemento.' },
        { t: 'Entrevistar a cinco estudiantes sobre cómo se inscriben a materias.', c: 0, e: 'Investigación de usuarios.' },
        { t: 'Definir el ícono que acompaña a “Mis entregas”.', c: 1, e: 'Iconografía.' },
        { t: 'Ordenar el menú según las tareas más frecuentes de los usuarios.', c: 0, e: 'Arquitectura de la información.' },
        { t: 'Ajustar el espaciado entre tarjetas para que la pantalla no abrume.', c: 1, e: 'Espaciado y alineación.' },
        { t: 'Escribir qué pasa si el pago falla y cómo reintentarlo.', c: 0, e: 'Es el manejo del error en el flujo; el texto concreto lo pule el UX Writer.' },
      ],
    }],
    quiz: [
      { q: '¿Qué resume mejor la relación entre UX y UI?', o: ['UX es la lógica y el proceso; UI es la forma en que esa lógica se ve y se toca', 'UX es el diseño visual y UI es la programación', 'Son sinónimos', 'UI se hace primero y UX después'], a: 0, e: 'UX está presente de principio a fin; UI aporta la estética desde una segunda etapa.' },
      { q: '¿Quién redacta los textos de los botones y los mensajes de error?', o: ['El UX Writer', 'El UX Researcher', 'El UI Motion Designer', 'El Frontend Developer'], a: 0, e: 'Los textos de la interfaz son su especialidad.' },
      { q: '¿Cuál es la primera etapa del proceso UX según la cátedra?', o: ['Investigación y análisis', 'Prototipado y pruebas', 'Diseño visual', 'Iteración y mejora'], a: 0, e: 'Investigación, diseño de interacción, prototipado y pruebas, iteración.' },
      { q: 'Lean UX se caracteriza por…', o: ['ciclos rápidos de prueba y error, priorizando la rapidez sobre la perfección', 'una documentación exhaustiva antes de diseñar', 'diseñar sin usuarios', 'hacer el diseño visual primero'], a: 0, e: 'Aprender rápido con versiones mínimas.' },
      { q: '¿Qué normas marcan la calidad de uso en el mundo profesional según la clase de presentación?', o: ['ISO 9241 y WCAG 2.1 AA', 'ISO 9001 y COBIT', 'ISO 27001 y PCI', 'IEEE 830 y UML'], a: 0, e: 'Ergonomía de la interacción y accesibilidad web.' },
    ],
  },
  {
    id: 'usabilidad-e-interaccion',
    module: 'm1',
    title: 'Morville, usabilidad, interacción y DCU',
    keywords: 'diseño emocional Norman visceral conductual reflexivo Peter Morville panal 7 factores útil usable deseable ubicable accesible creíble valioso Jakob Nielsen usabilidad facilidad de aprendizaje eficiencia recordación errores satisfacción modelos mentales mapeo encontrabilidad feedback Apple Maps DCU diseño centrado en el usuario análisis diseño validación contexto de uso experiencias diseñadas accidentales Heinz errores comunes',
    tldr: 'Peter Morville describe <mark>siete facetas</mark> de una buena experiencia: <strong>útil, usable, deseable, ubicable, accesible, creíble y valiosa</strong>. La usabilidad, para Jakob Nielsen, tiene cinco componentes: <strong>aprendizaje, eficiencia, recordación, errores y satisfacción</strong>. El diseño de interacción trabaja con los <strong>modelos mentales</strong>, el <strong>mapeo</strong> y el <strong>feedback</strong>. El <strong>DCU</strong> responde quién usará el sistema y qué tareas hará, en tres fases: análisis, diseño y validación.',
    goals: ['Enumerar y explicar los 7 factores de Morville.', 'Definir usabilidad y sus 5 componentes según Nielsen.', 'Explicar modelos mentales, mapeo, encontrabilidad y feedback.', 'Describir las fases y la planificación del DCU.', 'Distinguir experiencias diseñadas y accidentales, y los errores comunes.'],
    body: `
      <h2>Los 7 factores de Peter Morville</h2>
      <p>Pionero de la UX y de la arquitectura de la información, Morville propuso un panal de siete facetas que construyen una buena experiencia:</p>
      ${table(['Faceta', 'Pregunta que responde'], [
        ['<strong>Útil</strong>', '¿Resuelve una necesidad real?'],
        ['<strong>Usable</strong>', '¿Es fácil de usar?'],
        ['<strong>Deseable</strong>', '¿La imagen, la marca y el diseño generan emoción y aprecio?'],
        ['<strong>Ubicable</strong> (encontrable)', '¿Se encuentra el producto, y dentro de él, lo que se busca?'],
        ['<strong>Accesible</strong>', '¿Lo pueden usar personas con discapacidades?'],
        ['<strong>Creíble</strong>', '¿Los usuarios confían en lo que les dice?'],
        ['<strong>Valioso</strong>', '¿Aporta valor al usuario y al negocio?'],
      ])}
      ${lab(0)}

      <h2>Usabilidad según Jakob Nielsen</h2>
      ${def('Usabilidad', 'Facilidad con que las personas pueden utilizar una herramienta particular o cualquier otro objeto fabricado por humanos con el fin de alcanzar un objetivo concreto.', 'Jakob Nielsen')}
      ${table(['Componente', 'Pregunta'], [
        ['<strong>Facilidad de aprendizaje</strong>', '¿Qué tan fácil es hacer las tareas básicas la primera vez?'],
        ['<strong>Eficiencia</strong>', 'Una vez aprendido, ¿qué tan rápido se hacen las tareas?'],
        ['<strong>Recordación</strong>', '¿Es fácil retomarlo después de un tiempo sin usarlo?'],
        ['<strong>Errores</strong>', '¿Cuántos, qué tan graves y qué tan fácil es recuperarse?'],
        ['<strong>Satisfacción</strong>', '¿Qué tan agradable es usarlo?'],
      ])}

      <h2>Diseño de interacción</h2>
      ${terms([
        ['Modelos mentales', 'Las expectativas que el usuario se forma sobre cómo funciona un sistema. No siempre coinciden entre personas distintas, ni con el modelo del diseñador.'],
        ['Encontrabilidad', 'Si un usuario no encuentra una función, para él simplemente no existe.'],
        ['Feedback', 'El sistema responde de inmediato confirmando si la acción tuvo éxito.'],
        ['Mapeo', 'La relación entre los controles que se manipulan y sus efectos. Un buen mapeo hace las acciones intuitivas.'],
      ])}
      ${lab(1)}
      <p>El caso de <strong>Apple Maps</strong> de la clase muestra un rediseño de interacción: el mismo objetivo (llegar a un destino) con menos pasos y menos fricción. Reducir pasos es una mejora directa de la eficiencia y la satisfacción.</p>

      <h2>Diseño centrado en el usuario (DCU)</h2>
      <p>El DCU responde dos preguntas: <strong>¿quién usará el sistema?</strong> y <strong>¿qué tareas hará con él?</strong>. Es iterativo, con tres fases:</p>
      ${table(['Fase', 'Qué se hace'], [['1. Análisis', 'Comprender el contexto: metas, usuarios, tareas y arquitectura de la información.'], ['2. Diseño', 'Modelo conceptual, navegación, wireframes y prototipos de baja a alta fidelidad.'], ['3. Validación', 'Evaluaciones heurísticas y pruebas de usabilidad para ajustar antes del lanzamiento.']])}
      ${flow('Especificar el contexto de uso.', 'Especificar los requisitos.', 'Producir soluciones de diseño.', 'Evaluar (y volver a empezar si hace falta).')}
      ${note('La planificación en cuatro pasos es la de la norma <strong>ISO 9241-210</strong> (diseño centrado en las personas).', 'tip')}

      <h2>Diseño emocional</h2>
      <p>El programa de la Unidad 1 incluye el <strong>diseño emocional</strong>: no alcanza con que algo funcione, también importa lo que hace sentir. Don Norman (<em>Emotional Design</em>, 2004) distingue tres niveles en que un producto nos afecta:</p>
      ${table(['Nivel', 'Qué responde', 'Ejemplo'], [
        ['<strong>Visceral</strong>', 'La primera impresión, inmediata: la apariencia, los colores, la forma.', '“¡Qué linda app!” antes de usarla.'],
        ['<strong>Conductual</strong>', 'La experiencia de uso: si funciona, si es eficiente, si da control. Es el terreno de la usabilidad.', 'Pagar en dos toques sin errores.'],
        ['<strong>Reflexivo</strong>', 'Lo que significa después: la imagen de uno mismo, el recuerdo, el orgullo o la culpa.', '“Reciclé mis celulares y tengo la constancia: hice lo correcto.”'],
      ])}
      ${note('Los tres niveles se conectan con lo que viene en la materia: el <strong>insight</strong> de un POV suele ser reflexivo (culpa, miedo, confianza); el test de usabilidad mide lo conductual; el SUS y las entrevistas capturan lo que la persona siente. Norman lo resume en que <strong>lo atractivo funciona mejor</strong>: las personas toleran mejor los pequeños problemas de un producto que les gusta.', 'tip')}

      <h2>Experiencias diseñadas y accidentales</h2>
      ${table(['Diseñadas', 'Accidentales'], [['El equipo investiga y considera emociones y necesidades en todo el proceso: buena usabilidad y navegación intuitiva. Ejemplo: una app bancaria simple con funciones de seguridad que dan tranquilidad.', 'Surgen cuando no se tiene en cuenta al usuario: puede ser atractivo pero incómodo. Ejemplo: un e-commerce lindo con menús confusos y una búsqueda que no funciona.']])}
      <p>El envase de ketchup <strong>Heinz</strong> invertido es una experiencia diseñada: por gravedad, el ketchup siempre está disponible en la boca del envase.</p>
      <h3>Errores comunes que hacen fracasar la UX</h3>
      ${flow('No hablar con los usuarios.', 'No identificar al público objetivo.', 'No definir el problema antes de resolverlo.', 'Diseñar para uno mismo.', 'Ignorar los objetivos del negocio.', 'Pensar solo en la interfaz, y no en todo el recorrido (interacción, soporte, posventa).')}`,
    labs: [
      { type: 'panal', title: 'El panal de Morville de un producto', intro: 'Puntuá del 0 al 5 un producto que conozcas en cada faceta. Arranca con un ejemplo: un sitio de trámites útil y creíble, pero difícil de usar y poco accesible.' },
      { type: 'hornallas', title: 'Mapeo: las hornallas de Norman', intro: 'El ejemplo clásico de Don Norman: cuatro hornallas y cuatro perillas. Probá encender la que se pide con las perillas en fila y después con las perillas dispuestas como las hornallas.' },
    ],
    quiz: [
      { q: '¿Cuál de estas NO es una de las 7 facetas de Morville?', o: ['Rentable', 'Ubicable', 'Creíble', 'Accesible'], a: 0, e: 'Útil, usable, deseable, ubicable, accesible, creíble y valioso.' },
      { q: '“¿Es fácil retomar el producto tras un tiempo sin usarlo?” corresponde al componente de…', o: ['recordación', 'eficiencia', 'facilidad de aprendizaje', 'satisfacción'], a: 0, e: 'Recordación (memorability).' },
      { q: 'Una función que existe pero ningún usuario encuentra…', o: ['para el usuario, no existe: falla la encontrabilidad', 'es un problema de UI solamente', 'es una experiencia diseñada', 'mejora la eficiencia'], a: 0, e: 'Si no se encuentra, no existe.' },
      { q: 'El mapeo es…', o: ['la relación entre los controles y los efectos que producen', 'el mapa de sitio del producto', 'el journey map', 'la respuesta del sistema a una acción'], a: 0, e: 'La respuesta inmediata es el feedback.' },
      { q: 'El DCU responde dos preguntas clave:', o: ['¿quién usará el sistema? y ¿qué tareas hará con él?', '¿cuánto cuesta? y ¿cuándo se entrega?', '¿qué tecnología usar? y ¿qué base de datos?', '¿qué colores? y ¿qué tipografía?'], a: 0, e: 'El usuario y sus tareas en el centro.' },
      { q: 'Un sitio de compras atractivo con menús confusos es un ejemplo de experiencia…', o: ['accidental', 'diseñada', 'deseable', 'accesible'], a: 0, e: 'Surge cuando no se tiene en cuenta al usuario.' },
      { q: 'Según Norman, el recuerdo y el significado que deja un producto (“hice lo correcto”) corresponden al nivel…', o: ['reflexivo', 'visceral', 'conductual', 'funcional'], a: 0, e: 'Visceral: primera impresión; conductual: el uso; reflexivo: lo que significa después.' },
      { q: '¿Cuál es un error común que hace fracasar la UX?', o: ['Diseñar para uno mismo', 'Hablar con los usuarios', 'Definir el problema antes de resolverlo', 'Considerar el soporte y la posventa'], a: 0, e: 'Basarse en la experiencia propia en lugar de una perspectiva objetiva.' },
    ],
  },
];
