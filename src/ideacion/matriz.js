// Matriz de Ideación (Unidad 2 y Clase 5): puntaje por impacto, factibilidad y originalidad, y cuadrante innovación × realizabilidad.
export const CUADRANTES = {
  1: { nombre: 'Muy realizable y muy innovadora', accion: 'Candidata fuerte para prototipar.' },
  2: { nombre: 'Poco realizable y muy innovadora', accion: 'Guardarla para el largo plazo o cuando haya más recursos; necesita más investigación.' },
  3: { nombre: 'Muy realizable y poco innovadora', accion: 'Solución segura y rápida: útil como temporal o de bajo riesgo.' },
  4: { nombre: 'Poco realizable y poco innovadora', accion: 'Descartarla o dejarla en espera hasta replantearla.' },
};

// Escala de 1 a 5: 4 y 5 cuentan como "muy"; un 3 es neutro y no alcanza
export function cuadrante(innovacion, realizabilidad, corte = 4) {
  const inn = innovacion >= corte, rea = realizabilidad >= corte;
  return inn && rea ? 1 : inn ? 2 : rea ? 3 : 4;
}

export const puntaje = ({ impacto, factibilidad, originalidad }) => impacto + factibilidad + originalidad;

// Las cinco ideas del TP 1 del grupo LUMEN, con sus puntajes
export const IDEAS_LUMEN = [
  { idea: 'Contenedores con QR y comprobante digital de borrado', impacto: 5, factibilidad: 4, originalidad: 5 },
  { idea: 'Contenedor en el hall del edificio con retiro por el consorcio', impacto: 3, factibilidad: 5, originalidad: 2 },
  { idea: 'Tacho que destruye la placa en el momento', impacto: 4, factibilidad: 2, originalidad: 5 },
  { idea: 'Envío prepago por correo', impacto: 3, factibilidad: 3, originalidad: 3 },
  { idea: 'Ranking de reciclaje entre facultades y barrios', impacto: 2, factibilidad: 3, originalidad: 2 },
];
