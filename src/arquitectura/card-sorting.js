// Card sorting: matriz de similitud (en qué proporción de participantes dos tarjetas quedaron juntas) y grupos por umbral.
export function similitud(participantes, n) {
  const m = Array.from({ length: n }, () => Array(n).fill(0));
  for (const grupos of participantes) for (const g of grupos) for (const a of g) for (const b of g) m[a - 1][b - 1]++;
  return m.map((fila) => fila.map((v) => v / participantes.length));
}

// Componentes conexos con similitud ≥ umbral (enlace simple): una forma rápida de leer los grupos que emergen
export function grupos(matriz, umbral) {
  const n = matriz.length, visto = new Array(n).fill(false), out = [];
  for (let i = 0; i < n; i++) {
    if (visto[i]) continue;
    const pila = [i], g = [];
    visto[i] = true;
    while (pila.length) {
      const a = pila.pop(); g.push(a + 1);
      for (let b = 0; b < n; b++) if (!visto[b] && matriz[a][b] >= umbral) { visto[b] = true; pila.push(b); }
    }
    out.push(g.sort((x, y) => x - y));
  }
  return out;
}

export const TARJETAS_LUMEN = ['Buscar puntos de entrega', 'Ver horarios y equipos aceptados', 'Entender cómo se borran los datos', 'Registrar un equipo', 'Mostrar el QR de entrega', 'Consultar el estado de la entrega', 'Descargar el comprobante de borrado'];
// Agrupaciones de los 7 participantes del card sorting abierto del TP 3 del grupo LUMEN (P1 a P7)
export const SORTEO_LUMEN = [
  [[1, 2], [3, 4, 5], [6, 7]],
  [[1, 2], [3], [4, 5], [6, 7]],
  [[1, 2, 3], [4, 5], [6, 7]],
  [[1, 2], [3, 4, 5, 6], [7]],
  [[1, 2, 3], [4, 5], [6, 7]],
  [[1, 2, 3], [4, 5], [6, 7]],
  [[1, 2], [3, 7], [4, 5], [6]],
];
