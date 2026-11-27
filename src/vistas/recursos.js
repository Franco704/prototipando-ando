// Recursos: defensas modelo, TP resueltos, fichas para memorizar y catálogo de laboratorios.
import { $, irA, shuffle } from '../nucleo/dom.js';
import { almacen } from '../nucleo/almacen.js';
import { PARCIALES, MODULOS, EXAMENES, TPS, FICHAS, LABS, leccion, leccionesDe, modulo } from '../temario/indice.js';
import { consigna } from './leccion.js';

const titulo = (u) => `<h2><span class="h2-par">${u.title}</span>${u.name}</h2>`;
const saltos = (prefijo, lista) => `<nav class="filtro" aria-label="Ir a una sección">${lista.map((u) => `<a class="btn sm" href="#${prefijo}-${u.id}" data-salto data-u="${u.id}">${u.title}</a>`).join('')}</nav>`;
const activarSaltos = (main) => main.querySelectorAll('[data-salto]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); irA($(a.getAttribute('href'), main)); }));
const teoria = (id) => { const l = leccion(id); return l ? `<p class="q-link"><a href="#/${l.id}">Ver la teoría: ${l.title}</a></p>` : ''; };
const bloque = (prefijo, items) => items.map((it) => `<div class="consigna">${consigna(prefijo, it)}${teoria(it[3])}</div>`).join('');

export function vistaParciales(main) {
  document.title = 'Defensas modelo, Prototipando Ando';
  main.innerHTML = `
    <article class="leccion pagina-examenes">
      <h1>Defensas modelo</h1>
      <p class="tldr">La materia <strong>no tiene parciales</strong>: se aprueba con los 5 TP y el Proyecto Integrador (aprobación directa con los 5 TP aprobados y el proyecto con más de 7), y cada entrega se defiende. Estas son ${EXAMENES.length} defensas con las preguntas típicas de un coloquio, respondidas con el caso LUMEN y la teoría.</p>
      <div class="nota"><p>Contestá en voz alta, como en la defensa, antes de abrir la respuesta. Las preguntas de aplicación (P) son sobre tu propio proyecto: respondelas con tu caso.</p></div>
      <div class="nota exam"><p>Antes de defender, repasá <a href="#/pitch">lo que marcó la cátedra en la devolución de los TP 1 y 2</a>: cumplir el tiempo, ajustarse a lo pedido sin hablar de la solución, participación equitativa y mucho foco en las entrevistas y la empatía.</p></div>
      ${saltos('px', PARCIALES)}
      ${PARCIALES.map((u) => `<section data-u="${u.id}" id="px-${u.id}">${titulo(u)}
        <p class="acciones"><a class="btn sm" href="#/simulacro/${u.id}">Simulacro de la ${u.title}</a></p>
        ${EXAMENES.filter((e) => e.unit === u.id).map((e) => `<details class="examen"><summary><b>${e.title}</b><span>${e.sub}. ${e.items.length} preguntas</span></summary>
          <div class="examen-cuerpo">${bloque('Pregunta ', e.items)}</div></details>`).join('')}</section>`).join('')}
    </article>`;
  activarSaltos(main);
}

export function vistaTps(main) {
  document.title = 'TP resueltos, Prototipando Ando';
  const n = TPS.reduce((a, t) => a + t.items.length, 0);
  main.innerHTML = `
    <article class="leccion pagina-examenes">
      <h1>Trabajos prácticos resueltos</h1>
      <p class="tldr">Los TP 1 a 4 de la cursada 2026, ${n} consignas resueltas con el caso <strong>LUMEN</strong>: el proyecto del grupo de <strong>Daniel Escalante</strong> (3K5) para reciclar celulares viejos con evidencia del borrado de datos. Cada TP retoma el anterior, así que se ve el recorrido completo de un proyecto. Las personas entrevistadas se nombran con códigos. El TP 5 se suma cuando esté su consigna.</p>
      <div class="nota"><p>La resolución es un ejemplo, no la única respuesta: tu proyecto va a tener otro problema y otra persona. Donde se puede mejorar, hay una nota al pie de la consigna.</p></div>
      <nav class="filtro" aria-label="Ir a un TP">${TPS.map((t) => `<a class="btn sm" href="#tp-${t.n}" data-salto>TP ${t.n}</a>`).join('')}</nav>
      ${TPS.map((t) => `<section id="tp-${t.n}"><h2><span class="h2-par">TP ${t.n}</span>${t.titulo}</h2><p class="muted-s">${t.nota}</p>${bloque('Consigna ', t.items)}</section>`).join('')}
    </article>`;
  activarSaltos(main);
}

// Fichas: tarjetas que se dan vuelta, con autoevaluación (sabía / repasar) guardada en el navegador
const sabidas = new Set(almacen.leer('ux-fichas', []));
export function vistaFichas(main, arg) {
  document.title = 'Fichas, Prototipando Ando';
  const m = modulo(arg) || MODULOS[0];
  const deck = FICHAS.filter((f) => f.m === m.id);
  const key = (f) => `${f.m}:${f.n}`;
  let orden = deck.filter((f) => !sabidas.has(key(f))), i = 0;
  if (!orden.length) orden = [...deck];
  main.innerHTML = `
    <article class="leccion pagina-fichas">
      <h1>Fichas</h1>
      <p class="tldr">${FICHAS.length} tarjetas con las definiciones y listas que aparecen en las defensas. Pensá la respuesta, dale vuelta y decí si la sabías: las que sabés salen del mazo.</p>
      <label class="campos"><span>Módulo</span><select data-k="m">${PARCIALES.map((u) => `<optgroup label="${u.title}">${MODULOS.filter((x) => x.unit === u.id).map((x) => `<option value="${x.id}" ${x === m ? 'selected' : ''}>U${x.cap}: ${x.title} (${FICHAS.filter((f) => f.m === x.id).length})</option>`).join('')}</optgroup>`).join('')}</select></label>
      <div class="mazo" aria-live="polite"></div>
      <details class="lab-mas"><summary>Ver todas las fichas del módulo</summary><dl class="fichas">${deck.map((f) => `<div class="ficha"><dt>${f.n}</dt><dd>${f.f}${f.d ? `<small>${f.d}</small>` : ''}</dd></div>`).join('')}</dl></details>
      <p><a href="#/${leccionesDe(m.id)[0].id}">Ir a la teoría de la Unidad ${m.cap}</a></p>
    </article>`;
  $('[data-k="m"]', main).addEventListener('change', (e) => { location.hash = `#/fichas/${e.target.value}`; });
  const mazo = $('.mazo', main);
  const pintar = () => {
    const quedan = deck.filter((f) => !sabidas.has(key(f))).length;
    if (i >= orden.length) {
      mazo.innerHTML = `<div class="mazo-fin"><p><strong>${quedan ? `Te quedan ${quedan} por repasar.` : 'Sabés todo el mazo.'}</strong></p><p class="acciones"><button class="btn primario" type="button" data-act="otra">${quedan ? 'Repasar las que faltan' : 'Volver a empezar'}</button></p></div>`;
      $('[data-act="otra"]', mazo).addEventListener('click', () => { if (!quedan) deck.forEach((f) => sabidas.delete(key(f))); almacen.guardar('ux-fichas', [...sabidas]); orden = shuffle(deck.filter((f) => !sabidas.has(key(f)))); i = 0; pintar(); });
      return;
    }
    const f = orden[i];
    mazo.innerHTML = `
      <p class="mazo-cuenta">Ficha ${i + 1} de ${orden.length}. Sabés ${deck.length - quedan} de ${deck.length}.</p>
      <button class="tarjeta" type="button" aria-pressed="false" aria-label="${f.n}. Tocá para ver la respuesta">
        <span class="tarjeta-cara frente"><span class="tarjeta-t">${f.n}</span>${f.d ? `<span class="tarjeta-pista">Pista: ${f.d}</span>` : ''}</span>
        <span class="tarjeta-cara dorso">${f.f}</span>
      </button>
      <p class="acciones"><button class="btn" type="button" data-act="no">Repasar</button><button class="btn primario" type="button" data-act="si">La sabía</button></p>`;
    const t = $('.tarjeta', mazo);
    t.addEventListener('click', () => { const v = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', v); });
    mazo.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => {
      b.dataset.act === 'si' ? sabidas.add(key(f)) : sabidas.delete(key(f));
      almacen.guardar('ux-fichas', [...sabidas]);
      i++; pintar(); $('.tarjeta, [data-act="otra"]', mazo)?.focus();
    }));
  };
  pintar();
}

// Catálogo: todos los laboratorios de la guía, por capítulo
export function vistaLaboratorios(main) {
  document.title = 'Laboratorios, Prototipando Ando';
  main.innerHTML = `
    <article class="leccion pagina-labs">
      <h1>Laboratorios</h1>
      <p class="tldr">${LABS.length} laboratorios para aprender haciendo: escribir y revisar un POV, ubicar ideas en la Matriz de Ideación, armar un mapa de afinidad y una persona, leer un card sorting, recorrer un wireflow, calcular un SUS y medir contraste. Cada uno vive dentro de su lección, junto a la teoría que explica.</p>
      ${PARCIALES.map((u) => `<section data-u="${u.id}">${titulo(u)}
        <ol class="labs-lista">${LABS.filter(({ l }) => modulo(l.module).unit === u.id).map(({ cfg, l }) => `<li><a href="#/${l.id}"><span class="labs-cap">Unidad ${modulo(l.module).cap}</span><strong>${cfg.title}</strong><span>${l.title}</span></a></li>`).join('')}</ol></section>`).join('')}
    </article>`;
}
