// Átomo: el glifo de cada módulo, dibujado como un wireframe de baja fidelidad (cajas grises y una línea de anotación).
const G = {
  m1: '<rect x="8" y="10" width="48" height="44" rx="3"/><path class="w" d="M14 20h36M14 28h24M14 36h30"/><rect class="r" x="14" y="42" width="16" height="6" rx="2"/>', // pantalla UX/UI
  m2: '<circle cx="12" cy="32" r="6"/><circle cx="32" cy="32" r="6"/><circle cx="52" cy="32" r="6"/><path class="r" d="M18 32h8M38 32h8M52 24c0-10-40-10-40 0"/>', // etapas e iteración
  m3: '<circle cx="22" cy="24" r="8"/><path d="M10 50c0-10 24-10 24 0"/><path class="r" d="M38 18h16v12H44l-6 5z"/>', // entrevista
  m4: '<rect x="8" y="10" width="20" height="16" rx="2"/><rect x="36" y="10" width="20" height="16" rx="2"/><rect x="8" y="34" width="20" height="16" rx="2"/><rect class="r" x="36" y="34" width="20" height="16" rx="2"/>', // notas de afinidad
  m5: '<path class="r" d="M6 30c8-10 14 10 22 4s10-18 18-8 8 14 12 10"/><path d="M6 50h52"/>', // curva del journey
  m6: '<rect x="6" y="14" width="14" height="14" rx="2"/><rect x="25" y="14" width="14" height="14" rx="2"/><rect x="44" y="14" width="14" height="14" rx="2"/><rect class="r" x="6" y="36" width="52" height="14" rx="2"/>', // storyboard y MVP
  m7: '<rect x="24" y="6" width="16" height="10" rx="2"/><rect x="6" y="40" width="14" height="10" rx="2"/><rect x="25" y="40" width="14" height="10" rx="2"/><rect class="r" x="44" y="40" width="14" height="10" rx="2"/><path d="M32 16v12M13 28h38M13 28v12M32 28v12M51 28v12"/>', // mapa de sitio
  m8: '<rect x="18" y="4" width="28" height="56" rx="5"/><path class="w" d="M23 14h18M23 20h12"/><rect class="r" x="23" y="44" width="18" height="7" rx="2"/>', // prototipo móvil
  m9: '<circle cx="28" cy="28" r="14"/><path class="r" d="M38 38l14 14"/><path class="w" d="M21 28l5 5 9-10"/>', // evaluación
  m10: '<circle cx="32" cy="14" r="5"/><path d="M18 24h28M32 24v14l-8 16M32 38l8 16"/><circle class="r" cx="32" cy="32" r="26"/>', // accesibilidad
  m11: '<path d="M32 8l20 8v14c0 12-9 20-20 24-11-4-20-12-20-24V16z"/><path class="r" d="M24 31l6 6 11-12"/>', // ética
};
export const glifo = (id, tam = 64) => `<svg class="glifo" viewBox="0 0 64 64" width="${tam}" height="${tam}" aria-hidden="true" focusable="false">${G[id] || G.m1}</svg>`;
