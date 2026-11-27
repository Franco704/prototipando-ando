// Contraste de color según WCAG 2.1 (criterios 1.4.3 y 1.4.6): luminancia relativa y razón de contraste.
export function hexARgb(hex) {
  const h = String(hex).trim().replace(/^#/, '');
  const full = h.length === 3 ? [...h].map((c) => c + c).join('') : h;
  if (!/^[0-9a-f]{6}$/i.test(full)) return null;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
}

export function luminancia(hex) {
  const rgb = hexARgb(hex);
  if (!rgb) return null;
  const [r, g, b] = rgb.map((v) => { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function razon(a, b) {
  const [l1, l2] = [luminancia(a), luminancia(b)];
  if (l1 == null || l2 == null) return null;
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// Texto grande: 24 px, o 18,66 px (14 pt) en negrita. Componentes y gráficos (1.4.11): 3:1.
export function evaluar(texto, fondo) {
  const r = razon(texto, fondo);
  if (r == null) return null;
  return { razon: r, aaNormal: r >= 4.5, aaGrande: r >= 3, aaaNormal: r >= 7, aaaGrande: r >= 4.5, componentes: r >= 3 };
}
