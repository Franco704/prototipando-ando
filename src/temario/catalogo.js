/* Temario: las 3 fases del cuatrimestre y sus 11 módulos, siguiendo las 7 unidades del programa 2026 de
   Diseño UX para Productos Digitales (Esp. Prof. Ing. Analía Barrionuevo, UTN-FRT). La materia no tiene parciales:
   se aprueba con 5 TP y el Proyecto Integrador, así que la guía se ordena por fase en lugar de por parcial.
   cap = unidad del programa; tp = trabajo práctico que lo aplica. */
export const PARCIALES = [
  { id: 'f1', title: 'Fase I', name: 'Fundamentos: UX, Design Thinking e investigación' },
  { id: 'f2', title: 'Fase II', name: 'Creación: definir, idear, estructurar y prototipar' },
  { id: 'f3', title: 'Fase III', name: 'Validación: usabilidad, accesibilidad y ética' },
];

export const MODULOS = [
  { id: 'm1', unit: 'f1', cap: '1', tp: '—', title: 'Introducción al diseño UX', blurb: 'UX y UI, roles del equipo, los 7 factores de Morville, usabilidad, diseño de interacción y DCU' },
  { id: 'm2', unit: 'f1', cap: '2', tp: '1', title: 'Design Thinking y metodologías', blurb: 'las cinco etapas, pensamiento divergente y convergente, POV, Matriz de Ideación, Design Sprint y Lean UX' },
  { id: 'm3', unit: 'f1', cap: '3', tp: '2', title: 'Investigación de usuarios', blurb: 'UX Research, actitud y comportamiento, entrevistas en profundidad, encuestas y saturación' },
  { id: 'm4', unit: 'f1', cap: '3', tp: '2', title: 'Benchmarking, afinidad, empatía y personas', blurb: 'competencia directa e indirecta, informe de benchmarking, mapa de afinidad, mapa de empatía y proto y user persona' },
  { id: 'm5', unit: 'f1', cap: '4', tp: '3', title: 'Mapas de recorrido', blurb: 'customer journey map, puntos de dolor, insights y preguntas “¿Cómo podríamos…?”' },
  { id: 'm6', unit: 'f2', cap: '5', tp: '3', title: 'Definir, idear y el MVP', blurb: 'usuarios y negocio, POV, storyboard y storytelling, ideación y producto mínimo viable' },
  { id: 'm7', unit: 'f2', cap: '6', tp: '3 y 4', title: 'Arquitectura de la información y flujos', blurb: 'mapa de sitio, card sorting, task flow, user flow y wireflow' },
  { id: 'm8', unit: 'f2', cap: '6', tp: '4', title: 'Wireframes y prototipos', blurb: 'fidelidad, wireframes, prototipos en Figma y con IA, y cómo probarlos' },
  { id: 'm9', unit: 'f3', cap: '6', tp: '5', title: 'Evaluación de usabilidad', blurb: 'heurísticas de Nielsen, severidad, test de usabilidad, métricas y SUS' },
  { id: 'm10', unit: 'f3', cap: '6', tp: '5', title: 'Accesibilidad', blurb: 'WCAG 2.1 AA, los principios POUR, contraste, teclado, lectores de pantalla e ISO 9241' },
  { id: 'm11', unit: 'f3', cap: '7', tp: 'integrador', title: 'Diseño ético e inclusivo', blurb: 'sesgos, patrones oscuros, privacidad, diversidad, sostenibilidad y el pitch final' },
];
