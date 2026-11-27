/* Unidad 7: diseño ético e inclusivo (sesgos, diversidad, privacidad, impacto social) y el pitch del Proyecto Integrador.
   Como el material de esta unidad todavía no está en la carpeta, se sigue a Brignull (patrones engañosos), Microsoft Inclusive Design
   y la privacidad desde el diseño (Cavoukian), más la Ley 25.326 que la cátedra ya citó en la Clase 4. */
import { note, table, lab, flow, terms } from '../../interfaz/moleculas/redaccion.js';

export default [
  {
    id: 'diseno-etico',
    module: 'm11',
    title: 'Diseño ético e inclusivo',
    keywords: 'ética sesgos confirmación falso consenso diseñar para uno mismo diversidad inclusión Microsoft inclusive design reconocer la exclusión resolver para uno extender a muchos patrones oscuros engañosos dark patterns Brignull confirmshaming costos ocultos suscripción trampa preguntas trampa urgencia falsa privacidad desde el diseño Cavoukian Ley 25.326 consentimiento minimización sostenibilidad impacto social',
    tldr: 'Diseñar es decidir por otros, y esas decisiones pueden <strong>excluir</strong> o <strong>manipular</strong>. Los <strong>sesgos</strong> del equipo (diseñar para uno mismo, el falso consenso) se contrarrestan con investigación diversa. El diseño inclusivo propone <mark>resolver para una persona y extender a muchas</mark>. Los <strong>patrones engañosos</strong> (<em>dark patterns</em>) empujan al usuario contra su interés: avergonzarlo, esconder costos, hacer imposible darse de baja. La <strong>privacidad desde el diseño</strong> pide pedir solo los datos necesarios, con consentimiento claro.',
    goals: ['Reconocer los sesgos del equipo de diseño y cómo contrarrestarlos.', 'Aplicar los principios del diseño inclusivo.', 'Identificar patrones engañosos.', 'Aplicar la privacidad desde el diseño y la Ley 25.326.', 'Considerar el impacto social y ambiental del producto.'],
    body: `
      ${note('El programa ubica en la Unidad 7 los sesgos, la diversidad, la privacidad y el impacto social, como tema transversal a la cursada. Su material de lectura todavía no está en la carpeta: la lección sigue la bibliografía de referencia del área.', 'warn')}
      <h2>Sesgos del equipo</h2>
      ${terms([['Diseñar para uno mismo', 'Uno de los errores comunes de la Unidad 1: tomar la experiencia propia como si fuera la del usuario.'], ['Falso consenso', 'Creer que los demás piensan como el equipo.'], ['Sesgo de confirmación', 'Buscar en la investigación solo lo que confirma la idea. Por eso el TP 2 vale tanto si confirma como si corrige la proto persona.'], ['Muestras homogéneas', 'Entrevistar solo a compañeros de la facultad deja afuera a quienes más sufren el problema.']])}

      <h2>Diseño inclusivo</h2>
      ${table(['Principio (Microsoft Inclusive Design)', 'Qué significa'], [['<strong>Reconocer la exclusión</strong>', 'La exclusión ocurre cuando resolvemos problemas con nuestros propios sesgos.'], ['<strong>Aprender de la diversidad</strong>', 'Las personas que se adaptan todos los días a diseños que no las contemplan son expertas en el problema.'], ['<strong>Resolver para uno, extender a muchos</strong>', 'Lo que se diseña para una discapacidad permanente beneficia a quien la tiene temporal o situacional (subtítulos, rampas, modo oscuro).']])}

      <h2>Patrones engañosos</h2>
      <p>Harry Brignull los nombró en 2010: diseños que engañan al usuario para que haga algo que no quería.</p>
      ${table(['Patrón', 'Ejemplo'], [['<strong>Confirmshaming</strong>', '“No, gracias, prefiero seguir pagando de más.”'], ['<strong>Costos ocultos</strong>', 'El cargo por servicio aparece en el último paso del pago.'], ['<strong>Suscripción trampa</strong>', 'Registrarse es un toque; darse de baja exige llamar por teléfono en horario de oficina.'], ['<strong>Preguntas trampa</strong>', '“Desmarcá esta casilla si no querés dejar de recibir ofertas.”'], ['<strong>Urgencia o escasez falsas</strong>', '“¡Quedan 2! 14 personas lo están mirando”, aunque no sea cierto.'], ['<strong>Agregados a escondidas</strong>', 'Un seguro que se suma solo al carrito.'], ['<strong>Publicidad disfrazada</strong>', 'Un anuncio con forma de botón de descarga.']])}
      ${lab(0)}
      ${note('Un patrón engañoso puede mejorar una métrica del negocio a corto plazo, pero destruye la confianza (la faceta “creíble” de Morville) y en muchos países ya es ilegal. Mediar entre usuario y negocio (Unidad 5) no incluye engañar al usuario.', 'exam')}

      <h2>Privacidad desde el diseño</h2>
      ${flow('Pedir solo los datos necesarios para la función (minimización).', 'Explicar para qué se usa cada dato, en lenguaje claro, antes de pedirlo.', 'Pedir consentimiento explícito, sin casillas premarcadas.', 'Que la opción más privada sea la que viene por defecto.', 'Dejar ver, corregir y borrar los propios datos.', 'Cuidar los datos de la investigación: anonimato y grabaciones solo para el equipo.')}
      <p>En Argentina, la <strong>Ley 25.326</strong> de protección de datos personales exige el consentimiento informado y da derecho a acceder, rectificar y suprimir los datos. El caso LUMEN muestra que la privacidad también es una necesidad de diseño: el miedo a que recuperen sus datos era la barrera principal de su persona.</p>

      <h2>Impacto social y sostenibilidad</h2>
      <p>Toda decisión tiene consecuencias más allá de la pantalla: quién queda afuera, qué hábitos se fomentan, cuánta energía consume un producto pesado. El objetivo de la materia es formar ingenieros que integren <strong>usabilidad, accesibilidad, equidad y sostenibilidad</strong>.</p>`,
    labs: [{
      type: 'clasificar', title: 'Reconocé el patrón engañoso', categorias: ['Confirmshaming', 'Costos ocultos', 'Suscripción trampa', 'Pregunta trampa', 'Urgencia falsa'],
      items: [
        { t: 'Para rechazar el newsletter hay que tocar “No, no me interesa ahorrar”.', c: 0, e: 'Avergüenza al usuario para que acepte.' },
        { t: 'El precio de la entrada sube un 20 % en la pantalla de confirmación por “cargos de servicio”.', c: 1, e: 'El costo aparece al final.' },
        { t: 'La prueba gratis se activa con un toque y se cancela solo por carta certificada.', c: 2, e: 'Fácil entrar, difícil salir.' },
        { t: '“No desmarques esta casilla si no querés dejar de recibir promociones.”', c: 3, e: 'La doble negación confunde a propósito.' },
        { t: 'Un contador dice que la oferta termina en 10 minutos, y al recargar vuelve a empezar.', c: 4, e: 'La urgencia es falsa.' },
      ],
    }],
    quiz: [
      { q: '“Resolver para uno, extender a muchos” significa…', o: ['lo que se diseña para una discapacidad beneficia a muchas otras personas', 'diseñar para un único usuario promedio', 'copiar la solución de un competidor', 'diseñar primero para el equipo'], a: 0, e: 'Como los subtítulos o las rampas.' },
      { q: '¿Qué es el confirmshaming?', o: ['Avergonzar al usuario en el texto de la opción de rechazo', 'Confirmar dos veces una acción destructiva', 'Mostrar el estado del sistema', 'Un mensaje de error claro'], a: 0, e: 'Es un patrón engañoso.' },
      { q: 'Según la privacidad desde el diseño, la opción por defecto debe ser…', o: ['la más privada', 'la más rentable', 'compartir todo', 'la que eligió el equipo de marketing'], a: 0, e: 'Y sin casillas premarcadas.' },
      { q: '¿Por qué un patrón engañoso es una mala decisión aunque suba una métrica?', o: ['Porque destruye la confianza del usuario y puede ser ilegal', 'Porque baja la velocidad de la app', 'Porque cuesta más desarrollarlo', 'No es una mala decisión'], a: 0, e: 'Afecta la faceta “creíble”.' },
      { q: 'Entrevistar solo a compañeros de la facultad por comodidad genera…', o: ['un sesgo de muestra que deja afuera a quienes viven el problema', 'una muestra probabilística', 'saturación inmediata', 'mayor certeza numérica'], a: 0, e: 'El TP 2 lo pide explícitamente: personas que vivan el problema.' },
    ],
  },
  {
    id: 'pitch',
    module: 'm11',
    title: 'Documentar y presentar: el pitch final',
    keywords: 'pitch presentación final proyecto integrador estructura problema persona evidencia solución demo prototipo resultados de usabilidad aprendizajes próximos pasos tiempo storytelling diapositivas defensa preguntas',
    tldr: 'El <strong>pitch</strong> cierra el Proyecto Integrador: en pocos minutos cuenta <mark>el recorrido completo como una historia</mark>, con la persona como héroe. Va del <strong>problema</strong> y la <strong>evidencia</strong> (lo que mostraron las entrevistas), a la <strong>solución</strong> y una <strong>demo</strong> del prototipo, a los <strong>resultados del test</strong> y los <strong>próximos pasos</strong>. Cada afirmación se respalda con lo que se investigó y se probó.',
    goals: ['Estructurar un pitch con el recorrido del proyecto.', 'Respaldar cada decisión con evidencia.', 'Preparar la defensa ante las preguntas del jurado.'],
    body: `
      <h2>Una historia con evidencia</h2>
      <p>El pitch usa el storytelling de la Unidad 5: un héroe (la persona), un conflicto (su problema) y una resolución (la solución probada). La diferencia con una presentación de ventas es que acá <strong>cada decisión se justifica con lo que se investigó</strong>.</p>
      ${table(['Parte', 'Qué mostrar', 'Tiempo orientativo'], [
        ['<strong>El problema</strong>', 'Con un dato fuerte y una frase textual de un entrevistado.', '1 min'],
        ['<strong>La persona</strong>', 'Quién es, qué necesita y por qué (el POV validado).', '1 min'],
        ['<strong>La evidencia</strong>', 'Qué mostraron el benchmarking, las entrevistas y el mapa de afinidad; qué cambió respecto de los supuestos.', '1 a 2 min'],
        ['<strong>La solución</strong>', 'La idea ganadora y por qué (Matriz de Ideación), y el alcance del MVP.', '1 min'],
        ['<strong>La demo</strong>', 'La tarea principal en el prototipo, en vivo o grabada.', '1 a 2 min'],
        ['<strong>Los resultados</strong>', 'Métricas del test (efectividad, eficiencia, SUS) y qué se cambió por lo que se observó.', '1 min'],
        ['<strong>Próximos pasos</strong>', 'Qué se iteraría, la hipótesis a validar después y las funciones de versiones futuras.', '30 s'],
      ])}
      ${note('La presentación del grupo LUMEN se titula “Reciclar tecnología sin perder confianza” y recorre el problema, la hipótesis del TP 1, el benchmarking, las entrevistas y la persona validada. Un buen título dice la conclusión, no solo el tema.', 'tip')}

      <h2>Lo que marcó la cátedra en la devolución de los TP 1 y 2</h2>
      <p>Al empezar la Clase 5, la docente hizo una devolución general de las defensas. Es la mejor lista de control para la próxima:</p>
      ${table(['En la forma', 'En el contenido', 'Para destacar'], [[
        '<ul><li><strong>Cumplir el tiempo límite</strong>: la mayoría no lo cumplió.</li><li>Ajustar la presentación a lo solicitado.</li><li>Cuidar el diseño de la presentación.</li><li>Participación equitativa de todos los integrantes.</li></ul>',
        '<ul><li>Trabajar en el entendimiento del problema.</li><li><strong>No hablar de la solución</strong> cuando no se pide: ajustarse a lo solicitado.</li></ul>',
        '<ul><li>Hacer hincapié en las <strong>entrevistas</strong>.</li><li>El nivel de <strong>empatía</strong>: un aspecto muy importante del trabajo.</li></ul>',
      ]])}
      ${note('“Ajustarse al tiempo y a lo que se pide también es parte del trabajo.”', 'exam')}

      <h2>Evaluar entre pares</h2>
      <p>En la Clase 3 cada grupo evaluó el TP 1 de otro con la rúbrica: marcar <strong>Destacado, Logrado o A reforzar</strong> en cada uno de los cinco criterios y escribir un comentario breve en cada uno, que es <strong>la parte más importante</strong>, más que la casilla. Hacerlo con el propio trabajo antes de entregar es la mejor revisión.</p>

      <h2>La defensa</h2>
      <p>Después del pitch llegan las preguntas, y suelen ir a las decisiones: ¿por qué esa idea y no otra? ¿Cómo saben que el problema es real? ¿Qué cambió después de las entrevistas? ¿Qué hipótesis valida el MVP? ¿Qué harían distinto? Las <a href="#/parciales">defensas modelo</a> de esta guía tienen preguntas así para cada TP.</p>
      ${flow('Repasar las decisiones de cada TP y su justificación.', 'Tener a mano la evidencia: frases, tablas, capturas.', 'Reconocer los límites (muestra por conveniencia, pocas entrevistas) sin esconderlos.', 'Ensayar con reloj.', 'Repartir quién responde cada tema.')}
      ${note('Si algo no funcionó, contalo: <strong>pivotar con evidencia vale tanto como confirmar</strong>. Lo que se evalúa es la honestidad y la profundidad del proceso.', 'exam')}`,
    quiz: [
      { q: 'En el pitch, cada decisión de diseño se respalda con…', o: ['la evidencia de la investigación y de las pruebas', 'la opinión del equipo', 'lo que hace la competencia', 'la estética de la interfaz'], a: 0, e: 'Es lo que lo diferencia de una presentación de ventas.' },
      { q: '¿Quién es el héroe de la historia del pitch?', o: ['La persona usuaria', 'El equipo', 'El producto', 'El docente'], a: 0, e: 'Como en el storytelling de la Unidad 5.' },
      { q: 'Si el test mostró que una parte de la solución no funcionaba, en el pitch conviene…', o: ['contarlo y mostrar qué se cambió o qué se haría', 'ocultarlo', 'culpar a los usuarios', 'no mostrar el test'], a: 0, e: 'Iterar con evidencia es parte del proceso.' },
      { q: 'Según la devolución de la cátedra sobre los TP 1 y 2, ¿qué error cometió la mayoría de los grupos?', o: ['No cumplir el tiempo límite de la presentación', 'No usar Figma', 'Entrevistar demasiadas personas', 'No mostrar la solución'], a: 0, e: 'Y además pidió no hablar de la solución cuando no se pedía.' },
      { q: 'Un buen título de presentación…', o: ['dice la conclusión, como “Reciclar tecnología sin perder confianza”', 'solo nombra la materia', 'es el nombre de la app', 'es una pregunta genérica'], a: 0, e: 'Orienta al público desde el principio.' },
    ],
  },
];
