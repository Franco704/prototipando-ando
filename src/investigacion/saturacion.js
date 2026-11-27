// Saturación: el punto en que las entrevistas nuevas ya no aportan temas nuevos.
export function curvaSaturacion(entrevistas) {
  const vistos = new Set();
  return entrevistas.map((temas, i) => {
    const nuevos = temas.filter((t) => !vistos.has(t));
    nuevos.forEach((t) => vistos.add(t));
    return { entrevista: i + 1, nuevos: nuevos.length, acumulados: vistos.size };
  });
}

// Primera entrevista a partir de la cual hay `racha` entrevistas seguidas sin temas nuevos (o null)
export function puntoDeSaturacion(curva, racha = 2) {
  for (let i = 0; i + racha <= curva.length; i++) if (curva.slice(i, i + racha).every((c) => c.nuevos === 0)) return curva[i].entrevista;
  return null;
}

// Temas que aparecieron en las entrevistas de un proyecto de reciclaje electrónico (ejemplo de la guía, basado en el caso LUMEN)
export const ENTREVISTAS_EJEMPLO = [
  ['acumulacion', 'privacidad', 'distancia'],
  ['privacidad', 'horarios', 'repararlo-algun-dia'],
  ['acumulacion', 'confianza-institucion', 'distancia'],
  ['privacidad', 'borrado-propio', 'regalar'],
  ['horarios', 'confianza-institucion'],
  ['acumulacion', 'privacidad'],
  ['distancia', 'regalar'],
  ['privacidad', 'horarios'],
];
