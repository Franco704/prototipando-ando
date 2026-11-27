// Autocomprobación del contenido: lecciones, preguntas, laboratorios, defensas, TP, fichas y proyecto, y el contraste de la propia guía.
// Uso: node tests/contenido.test.js
import assert from 'node:assert';
import { readFileSync } from 'node:fs';
import { LECCIONES, MODULOS, PREGUNTAS, PREGUNTAS_INTEGRAL, INTEGRAL, EXAMENES, TPS, FICHAS, LABS, leccion } from '../src/temario/indice.js';
import { MODULOS as TODOS, PARCIALES } from '../src/temario/catalogo.js';
import { LABORATORIOS } from '../src/laboratorios/indice.js';
import { PROYECTO } from '../src/trabajos-practicos/proyecto-integrador.js';
import { evaluar } from '../src/accesibilidad/contraste.js';

const ids = new Set();
const basura = /NaN|undefined|\[object Object\]/;
for (const l of LECCIONES) {
  assert(!ids.has(l.id), `id repetido ${l.id}`); ids.add(l.id);
  assert(TODOS.some((m) => m.id === l.module), `módulo inexistente en ${l.id}`);
  assert(l.title && l.tldr && l.body && l.keywords, `lección incompleta ${l.id}`);
  for (const c of l.labs || []) {
    assert(LABORATORIOS[c.type], `laboratorio ${c.type} sin registrar en ${l.id}`);
    if (c.type === 'clasificar') c.items.forEach((it) => assert(it.c >= 0 && it.c < c.categorias.length, `categoría fuera de rango en ${l.id}: ${it.t}`));
  }
  [...l.body.matchAll(/data-lab="(\d+)"/g)].forEach((m) => assert(l.labs?.[+m[1]], `lab(${m[1]}) sin definir en ${l.id}`));
  assert((l.quiz || []).length >= 4, `pocas preguntas en ${l.id}`);
  for (const q of l.quiz) assert(q.a >= 0 && q.a < q.o.length && q.e && new Set(q.o).size === q.o.length, `pregunta mal armada en ${l.id}: ${q.q}`);
  assert(!basura.test(l.body + JSON.stringify(l.exercises || [])), `NaN/undefined en ${l.id}`);
  assert(!/ · /.test(l.body + l.tldr), `punto medio en ${l.id}`);
}
assert.strictEqual(MODULOS.length, TODOS.length, 'hay módulos sin lecciones');
TODOS.forEach((m) => assert(PARCIALES.some((u) => u.id === m.unit), `fase inexistente en ${m.id}`));
INTEGRAL.questions.forEach((q) => { assert(leccion(q.l), `el integrador apunta a una lección inexistente: ${q.l}`); assert(q.a >= 0 && q.a < q.o.length && q.e, `respuesta fuera de rango: ${q.q}`); });
for (const e of EXAMENES) { assert(PARCIALES.some((u) => u.id === e.unit)); for (const [k, t, s, l] of e.items) assert(k && t && s && leccion(l) && !basura.test(s), `pregunta de defensa incompleta ${e.id}#${k} (${l})`); }
for (const tp of TPS) for (const [k, t, s, l] of tp.items) assert(k && t && s && leccion(l) && !basura.test(s), `TP ${tp.n}.${k} incompleto o con lección inexistente (${l})`);
FICHAS.forEach((f) => assert(TODOS.some((m) => m.id === f.m) && f.n && f.f, `ficha mal armada: ${f.n}`));
TODOS.forEach((m) => assert(FICHAS.some((f) => f.m === m.id), `módulo sin fichas: ${m.id}`));
assert.strictEqual(PROYECTO.rubrica.reduce((a, [, p]) => a + p, 0), 100, 'la rúbrica del proyecto no suma 100');

// Privacidad: los nombres reales de los entrevistados del TP 2 no aparecen en la guía
const todo = JSON.stringify([LECCIONES, TPS, EXAMENES, INTEGRAL, FICHAS]);
['Suleiman', 'Omayra', 'Villalva', 'Santillán', 'Veliz'].forEach((n) => assert(!todo.includes(n), `aparece un nombre real: ${n}`));

// Accesibilidad de la propia guía: los textos de cada tema cumplen 4,5:1 sobre el lienzo y sobre las superficies
const css = readFileSync(new URL('../styles/1-tokens.css', import.meta.url), 'utf8');
const tema = (bloque) => Object.fromEntries([...bloque.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(([, k, v]) => [k, v]));
const claro = tema(css.slice(css.indexOf(':root {'), css.indexOf('@media')));
const oscuro = { ...claro, ...tema(css.slice(css.indexOf(":root[data-theme='dark']"), css.indexOf('@media (prefers-color-scheme: dark)'))) };
for (const [nombre, t] of [['claro', claro], ['oscuro', oscuro]]) {
  for (const texto of ['tinta', 'tinta-2', 'tenue', 'acento', 'sello', 'verde', 'error']) for (const fondo of ['papel', 'superficie', 'superficie-2']) {
    const r = evaluar(t[texto], t[fondo]);
    assert(r.aaNormal, `tema ${nombre}: --${texto} sobre --${fondo} da ${r.razon.toFixed(2)}:1 (pide 4,5:1)`);
  }
}
console.log(`contenido OK: ${MODULOS.length} módulos, ${LECCIONES.length} lecciones, ${LABS.length} laboratorios, ${PREGUNTAS.length} preguntas, ${PREGUNTAS_INTEGRAL.length} del integrador, ${EXAMENES.length} defensas, ${TPS.reduce((a, t) => a + t.items.length, 0)} consignas de TP, ${FICHAS.length} fichas; contraste AA en los dos temas`);
