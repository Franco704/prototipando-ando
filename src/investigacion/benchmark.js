// Benchmarking con criterios ponderados: total por producto, ranking, y su mejor y peor criterio.
export function ponderar(productos, criterios, pesos) {
  const suma = pesos.reduce((a, b) => a + b, 0) || 1;
  return productos.map((p) => {
    const total = p.notas.reduce((a, n, i) => a + n * pesos[i], 0) / suma;
    const max = Math.max(...p.notas), min = Math.min(...p.notas);
    return { nombre: p.nombre, tipo: p.tipo, total, fortaleza: criterios[p.notas.indexOf(max)], debilidad: criterios[p.notas.indexOf(min)] };
  }).sort((a, b) => b.total - a.total);
}

export const CRITERIOS = ['Eficiencia de navegación', 'Facilidad de uso', 'Consistencia', 'Estética visual', 'Relevancia del contenido', 'Confianza y trazabilidad'];
// Tabla del TP 2 del grupo LUMEN (notas de 1 a 10; el último criterio es el propio del grupo)
export const BENCH_LUMEN = [
  { nombre: 'Google Maps', tipo: 'indirecto', notas: [8, 7, 7, 6, 9, 5] },
  { nombre: 'ALBA Step Up', tipo: 'directo', notas: [8, 8, 8, 7, 8, 7] },
  { nombre: 'ecoATM', tipo: 'directo', notas: [9, 9, 9, 8, 9, 7] },
  { nombre: 'Apple Trade In', tipo: 'indirecto', notas: [8, 8, 9, 10, 9, 8] },
  { nombre: 'Blancco', tipo: 'indirecto', notas: [6, 5, 8, 9, 9, 10] },
];
