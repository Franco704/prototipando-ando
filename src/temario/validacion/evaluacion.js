/* Unidad 6, tercera parte: evaluación de usabilidad. Del programa: “evaluar interfaces mediante usabilidad e inspección heurística”.
   Como el material de esta unidad todavía no está en la carpeta, se sigue a Nielsen (1994, 2000), Brooke (1986) y Bangor y otros (2009),
   más la lectura de diseño centrado en el usuario de David Travis que circuló en la cursada. */
import { note, def, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'heuristicas',
    module: 'm9',
    title: 'Evaluación heurística: las 10 heurísticas de Nielsen',
    keywords: 'evaluación heurística inspección experto Nielsen 1994 diez heurísticas visibilidad del estado coincidencia con el mundo real control y libertad consistencia estándares prevención de errores reconocer antes que recordar flexibilidad eficiencia estética minimalista ayudar a reconocer diagnosticar recuperarse de errores ayuda documentación severidad 0 4 evaluadores',
    tldr: 'Una <strong>evaluación heurística</strong> es una inspección hecha por expertos que revisan la interfaz contra principios reconocidos, sin usuarios. Las más usadas son las <mark>10 heurísticas de Jakob Nielsen</mark> (1994). Cada problema se anota con la heurística que viola y una <strong>severidad de 0 a 4</strong>. Es rápida y barata, y entre 3 y 5 evaluadores encuentran la mayoría de los problemas; pero <strong>complementa, no reemplaza</strong>, el test con usuarios.',
    goals: ['Enumerar y explicar las 10 heurísticas de Nielsen.', 'Asociar un problema de interfaz con la heurística que viola.', 'Calificar la severidad de un problema.', 'Explicar por qué la revisión experta no reemplaza la prueba con usuarios.'],
    body: `
      ${note('El programa pide “evaluar interfaces mediante usabilidad e inspección heurística”. El material de lectura de esta unidad todavía no está en la carpeta de la cursada: la lección sigue a Jakob Nielsen y, cuando llegue el de la cátedra, vale lo que diga.', 'warn')}
      <h2>Las diez heurísticas</h2>
      ${table(['N.º', 'Heurística', 'Qué pide'], [
        ['1', '<strong>Visibilidad del estado del sistema</strong>', 'Informar siempre qué está pasando, con feedback a tiempo: cargando, guardado, paso 2 de 4.'],
        ['2', '<strong>Coincidencia entre el sistema y el mundo real</strong>', 'Hablar el idioma del usuario, con conceptos y orden familiares, no jerga técnica.'],
        ['3', '<strong>Control y libertad del usuario</strong>', 'Salidas de emergencia claras: deshacer, cancelar, volver.'],
        ['4', '<strong>Consistencia y estándares</strong>', 'Lo mismo se llama y se ve igual en todos lados, y se respetan las convenciones de la plataforma.'],
        ['5', '<strong>Prevención de errores</strong>', 'Mejor que un buen mensaje de error es evitar el error: confirmaciones, valores por defecto, restricciones.'],
        ['6', '<strong>Reconocer antes que recordar</strong>', 'Dejar visibles las opciones y la información; no obligar a memorizar de una pantalla a otra.'],
        ['7', '<strong>Flexibilidad y eficiencia de uso</strong>', 'Atajos para expertos que no estorben a los principiantes.'],
        ['8', '<strong>Diseño estético y minimalista</strong>', 'Nada de información irrelevante que compita con la relevante.'],
        ['9', '<strong>Ayudar a reconocer, diagnosticar y recuperarse de errores</strong>', 'Mensajes en lenguaje claro, que digan qué pasó y cómo resolverlo.'],
        ['10', '<strong>Ayuda y documentación</strong>', 'Si hace falta, ayuda fácil de buscar, centrada en la tarea y breve.'],
      ])}
      ${lab(0)}
      <h2>Cómo se hace</h2>
      ${flow('Definir el alcance: qué pantallas y qué tareas se revisan.', 'Cada evaluador recorre la interfaz <strong>por separado</strong> (entre 3 y 5: uno solo encuentra cerca de un tercio de los problemas).', 'Anotar cada problema, dónde está, qué heurística viola y una captura.', 'Asignar la severidad.', 'Unificar las listas y priorizar.')}
      ${table(['Severidad', 'Significado'], [['0', 'No es un problema de usabilidad.'], ['1', 'Cosmético: arreglar si sobra tiempo.'], ['2', 'Menor: prioridad baja.'], ['3', 'Mayor: importante arreglarlo, prioridad alta.'], ['4', 'Catastrófico: hay que arreglarlo antes de lanzar.']])}
      ${note('La severidad combina tres factores: <strong>frecuencia</strong> (¿a cuántos les pasa?), <strong>impacto</strong> (¿qué tan difícil es superarlo?) y <strong>persistencia</strong> (¿se supera una vez o molesta siempre?).', 'tip')}
      ${note('La revisión de un experto compara el diseño con patrones conocidos, pero <strong>no reemplaza las pruebas de usabilidad</strong>: es complementaria. Los expertos no son los usuarios.', 'exam')}`,
    labs: [{
      type: 'clasificar', title: '¿Qué heurística se viola?', categorias: ['1. Visibilidad del estado', '2. Mundo real', '3. Control y libertad', '4. Consistencia', '5. Prevención de errores', '6. Reconocer antes que recordar', '8. Estética y minimalismo', '9. Recuperarse de errores'],
      items: [
        { t: 'Al tocar “Pagar”, la pantalla queda igual varios segundos sin indicar nada.', c: 0, e: 'No hay feedback del estado.' },
        { t: 'Un error dice: “Excepción 0x80070005: acceso denegado”.', c: 7, e: 'No explica qué pasó ni cómo seguir (también choca con la 2).' },
        { t: 'Para borrar una cuenta no hay confirmación y no se puede deshacer.', c: 4, e: 'Prevenir con una confirmación; y la 3 pediría poder deshacer.' },
        { t: 'En una pantalla el botón dice “Guardar” y en otra “Grabar”, con otro color.', c: 3, e: 'Lo mismo debería verse y llamarse igual.' },
        { t: 'El formulario de pago no tiene “Cancelar” ni forma de volver.', c: 2, e: 'Falta una salida de emergencia.' },
        { t: 'Hay que recordar el código del paso 1 para escribirlo en el paso 3.', c: 5, e: 'Debería quedar visible o completarse solo.' },
        { t: 'La app del banco habla de “débitos ACH” y “conciliaciones” a un usuario común.', c: 1, e: 'Jerga en lugar del idioma del usuario.' },
        { t: 'La pantalla de inicio tiene doce banners que compiten con el botón principal.', c: 6, e: 'Información irrelevante que tapa la relevante.' },
      ],
    }],
    quiz: [
      { q: 'Una barra de progreso al subir un archivo responde a la heurística de…', o: ['visibilidad del estado del sistema', 'prevención de errores', 'ayuda y documentación', 'flexibilidad'], a: 0, e: 'El usuario sabe qué está pasando.' },
      { q: '“Reconocer antes que recordar” pide…', o: ['dejar visibles las opciones para no obligar a memorizar', 'que el usuario recuerde sus contraseñas', 'mostrar ayuda en cada pantalla', 'usar menos colores'], a: 0, e: 'Reducir la carga de memoria.' },
      { q: '¿Cuántos evaluadores se recomiendan en una evaluación heurística?', o: ['Entre 3 y 5, trabajando por separado', 'Uno solo', 'Todo el equipo junto', 'Más de 20'], a: 0, e: 'Uno solo encuentra cerca de un tercio de los problemas.' },
      { q: 'Un problema con severidad 4 es…', o: ['catastrófico: se arregla antes de lanzar', 'cosmético', 'menor', 'no es un problema'], a: 0, e: 'Escala de 0 a 4.' },
      { q: 'La evaluación heurística…', o: ['complementa, pero no reemplaza, el test con usuarios', 'reemplaza al test con usuarios', 'solo sirve en papel', 'requiere 100 usuarios'], a: 0, e: 'Los expertos no son los usuarios.' },
      { q: 'Un buen mensaje de error…', o: ['dice en lenguaje claro qué pasó y cómo resolverlo', 'muestra el código técnico', 'pide disculpas sin explicar', 'aparece sin texto'], a: 0, e: 'Heurística 9.' },
    ],
  },
  {
    id: 'test-de-usabilidad',
    module: 'm9',
    title: 'Test de usabilidad y métricas',
    keywords: 'test de usabilidad prueba moderado no moderado presencial remoto tareas escenarios pensar en voz alta think aloud facilitador observador efectividad eficiencia satisfacción tasa de éxito tiempo errores SUS System Usability Scale Brooke 68 cinco usuarios Nielsen Landauer 85 % iterativo rondas David Travis rutas rojas A/B testing',
    tldr: 'En un <strong>test de usabilidad</strong> se observa a personas del perfil haciendo <strong>tareas reales</strong> (las rutas rojas) con el producto o un prototipo, mientras <mark>piensan en voz alta</mark>. Se mide la <strong>efectividad</strong> (¿lo logran?), la <strong>eficiencia</strong> (¿cuánto tardan?) y la <strong>satisfacción</strong> (¿cómo se sienten?, por ejemplo con el cuestionario <strong>SUS</strong>). Con <strong>5 usuarios</strong> aparecen cerca del 85 % de los problemas: mejor varias rondas chicas con iteraciones que una grande.',
    goals: ['Planificar un test: objetivo, perfil, tareas y escenarios, roles.', 'Conducirlo con la técnica de pensar en voz alta sin influir.', 'Medir efectividad, eficiencia y satisfacción.', 'Calcular e interpretar el SUS.', 'Justificar las rondas de cinco usuarios.'],
    body: `
      ${note('Como en la lección anterior, el material de lectura de esta unidad todavía no está en la carpeta: la lección sigue a Nielsen, Brooke y la lectura de David Travis que circuló en la cursada.', 'warn')}
      <h2>Qué es</h2>
      <p>Es el método de <strong>comportamiento</strong> por excelencia: no se pregunta qué opinan, se observa qué hacen (Unidad 3). David Travis lo ubica entre los tres secretos del diseño centrado en el usuario: <strong>foco temprano en el usuario y sus tareas</strong>, <strong>medición empírica del comportamiento</strong> y <strong>diseño iterativo</strong>. Si un cliente reporta que el producto “está roto” y no tiene nada malo, en realidad tiene problemas para usarlo, y eso es un problema de diseño.</p>
      ${terms([['Moderado o no moderado', 'Con un facilitador presente, o la persona sola siguiendo instrucciones (más barato, menos profundo).'], ['Presencial o remoto', 'En el mismo lugar o por videollamada compartiendo pantalla.'], ['Pensar en voz alta', 'Se le pide a la persona que diga lo que piensa mientras usa la interfaz: “busco el botón… creo que es este…”.']])}

      <h2>Cómo se arma</h2>
      ${flow('Definir el objetivo: qué tareas y qué preguntas de diseño.', 'Reclutar personas del perfil (no compañeros por comodidad).', 'Escribir las tareas como <strong>escenarios realistas</strong> sin dar pistas: “Entregaste tu celular la semana pasada y querés saber si ya borraron tus datos”, no “Tocá Mis entregas”.', 'Preparar el guion: bienvenida, consentimiento, aclarar que se prueba el producto y no a la persona, tareas, preguntas finales.', 'Correr una prueba piloto.', 'Conducir: el facilitador no ayuda ni explica; el observador anota tiempos, errores y frases.', 'Analizar y priorizar los problemas; iterar y volver a probar.')}

      <h2>Las tres métricas</h2>
      ${table(['Métrica', 'Mide', 'Cómo'], [['<strong>Efectividad</strong>', 'Cuánta gente logró terminar la tarea.', 'Tasa de éxito: completadas ÷ intentos.'], ['<strong>Eficiencia</strong>', 'Cuánto tardaron en lograrla.', 'Tiempo medio de quienes la completaron; también clics o errores.'], ['<strong>Satisfacción</strong>', 'Cómo se sienten con el diseño.', 'Cuestionarios como el SUS.']])}
      ${def('SUS (System Usability Scale)', 'Cuestionario de 10 afirmaciones que se responden de 1 a 5. Los ítems impares suman (respuesta − 1), los pares (5 − respuesta), y el total se multiplica por 2,5: da un puntaje de 0 a 100.', 'John Brooke, 1986')}
      ${lab(0)}
      ${note('Un SUS de 68 es el promedio de referencia, y el puntaje <strong>no es un porcentaje</strong>: 70 no significa “70 % usable”. Según la escala de Bangor y otros, cerca de 72 es “bueno” y desde 85, “excelente”.', 'exam')}

      <h2>¿Cuántos usuarios?</h2>
      <p>Nielsen y Landauer mostraron que la proporción de problemas encontrados con <em>n</em> usuarios es <strong>1 − (1 − L)ⁿ</strong>, con L ≈ 0,31. Con 5 usuarios aparece cerca del 85 %. Por eso es mejor gastar el presupuesto en <strong>tres rondas de 5 con iteraciones en el medio</strong> que en una de 15: después de arreglar, aparecen problemas nuevos que antes tapaban los viejos.</p>
      ${lab(1)}
      ${note('Cinco usuarios alcanzan para encontrar problemas cualitativos en un perfil. Para métricas cuantitativas confiables o para comparar versiones (A/B testing) hacen falta muchos más.', 'tip')}`,
    labs: [
      { type: 'sus', title: 'Calculá un SUS', intro: 'Respondé el cuestionario sobre una app que uses y mirá cómo se calcula el puntaje.' },
      { type: 'cincoUsuarios', title: '¿Por qué cinco usuarios?', intro: 'La curva de Nielsen y Landauer. Mové la cantidad de usuarios y la probabilidad L.' },
    ],
    exercises: [
      { title: 'Métricas de una ronda de test', level: 2, prompt: '<p>Seis personas intentaron “descargar el comprobante de borrado”. Cuatro lo lograron, en 35, 42, 50 y 61 segundos; dos abandonaron. Los SUS fueron 72,5; 80; 65; 77,5; 55 y 70. Calculá efectividad, eficiencia y SUS medio, e interpretá.</p>', solution: '<p><strong>Efectividad</strong>: 4 de 6 = 67 %. <strong>Eficiencia</strong>: (35 + 42 + 50 + 61) ÷ 4 = 47 segundos, solo entre quienes la completaron. <strong>SUS medio</strong>: 420 ÷ 6 = 70: apenas sobre el promedio de 68.</p><p>Que dos de seis abandonen una ruta roja es un problema serio aunque el SUS sea aceptable: la satisfacción declarada no compensa una tarea que no se completa. Hay que mirar dónde abandonaron (la grabación y las notas del pensamiento en voz alta), corregir y hacer otra ronda.</p>' },
    ],
    quiz: [
      { q: 'En un test de usabilidad, la tarea se presenta…', o: ['como un escenario realista sin pistas sobre dónde tocar', 'como una instrucción paso a paso', 'como una pregunta de sí o no', 'después de mostrarle cómo se hace'], a: 0, e: 'Si se dan pistas, se prueba la consigna y no el diseño.' },
      { q: 'La efectividad mide…', o: ['cuántas personas lograron completar la tarea', 'cuánto tardaron', 'cómo se sintieron', 'cuántas pantallas tiene'], a: 0, e: 'La eficiencia mide el tiempo.' },
      { q: 'Si una persona responde 3 en los diez ítems del SUS, el puntaje es…', o: ['50', '30', '75', '60'], a: 0, e: 'Cada ítem aporta 2 puntos: 20 × 2,5 = 50.' },
      { q: 'Un SUS de 70 significa…', o: ['una usabilidad aceptable, apenas sobre el promedio de 68', 'que el 70 % de los usuarios está satisfecho', 'que 70 tareas fueron exitosas', 'una usabilidad excelente'], a: 0, e: 'No es un porcentaje.' },
      { q: '¿Por qué conviene hacer varias rondas de 5 usuarios en vez de una de 15?', o: ['Porque entre ronda y ronda se corrige y aparecen problemas nuevos', 'Porque 15 usuarios no se consiguen', 'Porque el SUS solo admite 5', 'No conviene'], a: 0, e: 'Diseño iterativo.' },
      { q: 'Durante el test, el facilitador…', o: ['no ayuda ni explica: observa y pide que piense en voz alta', 'muestra cómo se hace si la persona duda', 'defiende el diseño', 'completa las tareas por la persona'], a: 0, e: 'Se prueba el producto, no a la persona.' },
    ],
  },
];
