/* El Proyecto Integrador Final, el hilo conductor de la cursada: investigación con usuarios reales → análisis y personas → ideación →
   prototipo → pruebas de usabilidad → documentación y pitch. Hitos de la cátedra: semana 8 (investigación), 12 (prototipo) y 15 (pitch).
   Aprobación directa: los 5 TP aprobados y el Proyecto Integrador con nota superior a 7. */
export const PROYECTO = {
  titulo: 'Proyecto Integrador Final',
  resumen: 'Un mismo problema, trabajado de punta a punta durante el cuatrimestre por un equipo de 2 a 5 integrantes: se investiga con usuarios reales, se analiza, se idea, se prototipa en Figma, se prueba y se presenta en un pitch final. Cada TP es un tramo de este proyecto.',
  fases: [
    { semana: 8, nombre: 'Investigación', hitos: [
      { t: 'Elegir el problema y el público (TP 1)', d: 'Una categoría, un problema específico, ¿qué problema resuelven? y ¿quién es el público?, sin pensar todavía en la solución.' },
      { t: 'Empatizar y definir (TP 1)', d: 'Desktop Research con al menos 3 fuentes, 3 a 5 conversaciones informales, declaración inicial y reajustada, y POV.' },
      { t: 'Idear y profundizar con IA (TP 1)', d: '15 ideas o más, Matriz de Ideación sobre 5, idea ganadora justificada y auditoría de fuentes de la investigación con IA.' },
      { t: 'Benchmarking formal (TP 2)', d: '5 productos directos e indirectos, los criterios de la clase más uno propio, tablas y fortalezas y debilidades.' },
      { t: 'Entrevistas en profundidad (TP 2)', d: '4 a 6 personas que vivan el problema, guion de 6 a 8 preguntas abiertas, grabación con consentimiento.' },
      { t: 'Síntesis y persona validada (TP 2)', d: 'Mapa de afinidad, mapa de empatía, ficha de la user persona con lo que cambió respecto de la proto persona, y POV revisado.' },
    ] },
    { semana: 12, nombre: 'Prototipo', hitos: [
      { t: 'Recorrido y oportunidades', d: 'Customer journey map del estado actual con sus puntos de dolor y preguntas “¿Cómo podríamos…?”.' },
      { t: 'Storyboard y MVP (TP 3)', d: 'Storyboard en tres actos; funciones imprescindibles, deseables y secundarias; hipótesis con criterio de éxito.' },
      { t: 'Arquitectura validada (TP 3)', d: 'Mapa de sitio inicial, card sorting con personas del perfil y mapa validado con lo que cambió y por qué.' },
      { t: 'Flujos (TP 4)', d: 'Dos tareas, la principal elegida y justificada; task flow, user flow con estados y wireflow con disparador, acción y destino.' },
      { t: 'Prototipo navegable (TP 4)', d: 'En Figma (o con IA, partiendo de las decisiones del proceso), con todos los estados de la tarea principal.' },
    ] },
    { semana: 15, nombre: 'Validación y pitch', hitos: [
      { t: 'Evaluación heurística', d: 'Al menos 3 evaluadores por separado, con las 10 heurísticas y la severidad de cada problema.' },
      { t: 'Test de usabilidad (TP 5)', d: '5 personas del perfil, tareas como escenarios, pensar en voz alta; efectividad, tiempo y SUS; cambios y nueva ronda.' },
      { t: 'Revisión de accesibilidad', d: 'Contraste AA, estados con texto además de color, recorrido con teclado y lector de pantalla, etiquetas en los formularios.' },
      { t: 'Revisión ética', d: 'Privacidad desde el diseño, sin patrones engañosos, y quién podría quedar afuera.' },
      { t: 'Documentación y pitch', d: 'El recorrido completo como una historia con evidencia, demo de la tarea principal, resultados y próximos pasos; ensayado con reloj.' },
    ] },
  ],
  entregables: ['Documento del proyecto con cada etapa y su evidencia (los TP integrados y corregidos).', 'Prototipo navegable en Figma, con enlace.', 'Informe de evaluación: heurística, test de usabilidad con métricas y revisión de accesibilidad.', 'Presentación del pitch final.'],
  rubrica: [['Investigación con usuarios reales y síntesis (persona, journey)', 25], ['Definición e ideación justificadas con evidencia', 20], ['Arquitectura, flujos y prototipo coherentes con el MVP', 20], ['Evaluación de usabilidad y accesibilidad, con iteración', 20], ['Pitch: historia clara, evidencia y defensa', 15]],
};
