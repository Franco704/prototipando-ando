// Opciones de respuesta de una encuesta: deben ser exhaustivas (sin huecos) y excluyentes (sin solaparse).
// Cada opción es un intervalo [desde, hasta) en la misma unidad; hasta = null significa "o más".
export function revisarOpciones(opciones, minimo = 0) {
  const ord = opciones.map((o, i) => ({ ...o, i })).sort((a, b) => a.desde - b.desde);
  const solapes = [], huecos = [];
  if (ord.length && ord[0].desde > minimo) huecos.push([minimo, ord[0].desde]);
  for (let k = 1; k < ord.length; k++) {
    const prev = ord[k - 1], cur = ord[k];
    const finPrev = prev.hasta == null ? Infinity : prev.hasta;
    if (cur.desde < finPrev) solapes.push([prev.i, cur.i]);
    else if (cur.desde > finPrev) huecos.push([finPrev, cur.desde]);
  }
  const abierta = ord.some((o) => o.hasta == null);
  return { solapes, huecos, abierta, ok: !solapes.length && !huecos.length && abierta };
}
