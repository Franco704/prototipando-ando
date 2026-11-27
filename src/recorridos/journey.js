// Customer journey map: etapas con acciones, pensamientos, emoción (−2 a +2) y oportunidades. Los puntos de dolor son los valles.
export const puntosDeDolor = (etapas) => etapas.filter((e) => e.emocion <= -1).map((e) => e.etapa);
export const momentoDeLaVerdad = (etapas) => etapas.reduce((min, e) => (e.emocion < min.emocion ? e : min), etapas[0]);

// El recorrido actual de Julián (user persona del caso LUMEN) para deshacerse de un celular viejo
export const JOURNEY_JULIAN = [
  { etapa: 'Descubre el problema', accion: 'Encuentra dos celulares viejos en el cajón.', piensa: '“Algún día los arreglo.”', emocion: 0 },
  { etapa: 'Busca dónde llevarlos', accion: 'Busca puntos de reciclaje en el celular durante un descanso.', piensa: '“¿Dónde se deja esto?”', emocion: -1 },
  { etapa: 'Evalúa la opción', accion: 'El punto queda lejos y atiende en horario laboral.', piensa: '“No me queda de paso.”', emocion: -2 },
  { etapa: 'Piensa en sus datos', accion: 'Recuerda las fotos y cuentas que siguen en el equipo.', piensa: '“¿Y si alguien recupera mis fotos?”', emocion: -2 },
  { etapa: 'Decide', accion: 'Vuelve a guardar el celular en el cajón.', piensa: '“Mejor lo dejo para otro día.”', emocion: -1 },
];
