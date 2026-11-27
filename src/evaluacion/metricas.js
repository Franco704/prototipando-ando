// Métricas de evaluación: SUS, efectividad y eficiencia de un test de usabilidad, y la curva de los cinco usuarios.

// System Usability Scale (Brooke, 1986): 10 ítems de 1 a 5. Impares suman (r − 1); pares suman (5 − r); el total × 2,5 da 0 a 100.
export function puntajeSus(respuestas) {
  if (respuestas.length !== 10 || respuestas.some((r) => !(r >= 1 && r <= 5))) return null;
  return respuestas.reduce((s, r, i) => s + (i % 2 === 0 ? r - 1 : 5 - r), 0) * 2.5;
}

// Escala de adjetivos de Bangor, Kortum y Miller (2009); 68 es el promedio de referencia
export function interpretarSus(p) {
  if (p == null) return null;
  const adjetivo = p >= 85 ? 'excelente' : p >= 72 ? 'buena' : p >= 52 ? 'aceptable (OK)' : p >= 38 ? 'pobre' : 'muy pobre';
  return { adjetivo, sobrePromedio: p >= 68 };
}

export const SUS_ITEMS = [
  'Creo que me gustaría usar este sistema con frecuencia.',
  'Encontré el sistema innecesariamente complejo.',
  'Pensé que el sistema era fácil de usar.',
  'Creo que necesitaría ayuda de una persona con conocimientos técnicos para usarlo.',
  'Encontré que las funciones del sistema estaban bien integradas.',
  'Pensé que había demasiada inconsistencia en el sistema.',
  'Imagino que la mayoría de las personas aprendería a usarlo muy rápido.',
  'Encontré el sistema muy engorroso de usar.',
  'Me sentí muy seguro/a usando el sistema.',
  'Necesité aprender muchas cosas antes de poder usar el sistema.',
];

// Efectividad (tasa de éxito), eficiencia (tiempo medio de quienes completaron) por tarea
export function metricasTarea(sesiones) {
  const ok = sesiones.filter((s) => s.exito);
  return {
    efectividad: sesiones.length ? ok.length / sesiones.length : 0,
    eficiencia: ok.length ? ok.reduce((a, s) => a + s.segundos, 0) / ok.length : null,
    errores: sesiones.reduce((a, s) => a + (s.errores || 0), 0),
  };
}

// Nielsen y Landauer (1993): proporción de problemas encontrados con n usuarios = 1 − (1 − L)^n, con L ≈ 0,31
export const problemasEncontrados = (n, L = 0.31) => 1 - (1 - L) ** n;
