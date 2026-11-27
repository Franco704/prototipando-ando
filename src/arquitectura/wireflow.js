// Wireflow de la tarea "Consultar el estado y descargar el comprobante" (TP 4 del grupo LUMEN):
// cada pantalla tiene disparadores (botones) que llevan a otra pantalla.
export const PANTALLAS = {
  lista: { titulo: 'Mis entregas', texto: 'Tus equipos entregados.', acciones: [['Samsung Galaxy A32, UTN FRT: Borrado verificado', 'verificado'], ['Motorola Moto G, Supermercado Centro: Borrado pendiente', 'pendiente'], ['iPhone 8, UTN FRT: Borrado no verificado', 'noVerificado']] },
  verificado: { titulo: 'Estado: verificado', texto: 'Registro, recepción, tratamiento y resultado del borrado: completos.', estado: 'ok', acciones: [['Descargar comprobante de borrado', 'descargado'], ['Volver a Mis entregas', 'lista']] },
  pendiente: { titulo: 'Estado: pendiente', texto: 'El borrado todavía no fue verificado. El comprobante estará disponible cuando se confirme.', estado: 'pendiente', acciones: [['Volver a Mis entregas', 'lista']] },
  noVerificado: { titulo: 'Estado: no verificado', texto: 'No pudimos verificar el borrado de este equipo: no hay comprobante de éxito.', estado: 'error', acciones: [['Contactar a soporte', 'soporte'], ['Volver a Mis entregas', 'lista']] },
  descargado: { titulo: '¡Comprobante descargado!', texto: 'Samsung Galaxy A32, UTN FRT. Borrado verificado.', estado: 'ok', acciones: [['Volver a Mis entregas', 'lista']] },
  soporte: { titulo: 'Soporte', texto: 'Pantalla provisoria (fuera del alcance del prototipo).', acciones: [['Volver a Mis entregas', 'lista']] },
};

// Camino más corto entre dos pantallas (cantidad mínima de toques), por búsqueda en anchura
export function caminoMasCorto(pantallas, desde, hasta) {
  const previo = { [desde]: null }, cola = [desde];
  while (cola.length) {
    const p = cola.shift();
    if (p === hasta) break;
    for (const [, destino] of pantallas[p].acciones) if (!(destino in previo)) { previo[destino] = p; cola.push(destino); }
  }
  if (!(hasta in previo)) return null;
  const camino = [];
  for (let p = hasta; p != null; p = previo[p]) camino.unshift(p);
  return camino;
}
