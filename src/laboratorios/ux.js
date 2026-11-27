// Laboratorios de la materia: cada uno pone en práctica una herramienta del proceso de diseño.
import { $, esc, num } from '../nucleo/dom.js';
import { evaluar } from '../accesibilidad/contraste.js';
import { puntajeSus, interpretarSus, SUS_ITEMS, problemasEncontrados } from '../evaluacion/metricas.js';
import { revisarOpciones } from '../investigacion/encuestas.js';
import { curvaSaturacion, puntoDeSaturacion, ENTREVISTAS_EJEMPLO } from '../investigacion/saturacion.js';
import { cuadrante, puntaje, CUADRANTES, IDEAS_LUMEN } from '../ideacion/matriz.js';
import { ponderar, CRITERIOS, BENCH_LUMEN } from '../investigacion/benchmark.js';
import { similitud, grupos, TARJETAS_LUMEN, SORTEO_LUMEN } from '../arquitectura/card-sorting.js';
import { PANTALLAS, caminoMasCorto } from '../arquitectura/wireflow.js';
import { puntosDeDolor, JOURNEY_JULIAN } from '../recorridos/journey.js';

const pct = (x) => `${num(x * 100, 0)} %`;

// Panal de Morville: puntuá un producto en las 7 facetas y mirá su forma
function panal(el) {
  const F = ['Útil', 'Usable', 'Deseable', 'Ubicable', 'Accesible', 'Creíble', 'Valioso'];
  const v = [4, 2, 3, 2, 1, 4, 4];
  el.innerHTML = `
    <div class="campos">${F.map((f, i) => `<label>${f} <input type="range" min="0" max="5" value="${v[i]}" data-i="${i}"><output>${v[i]}</output></label>`).join('')}</div>
    <svg class="radar" viewBox="-120 -120 240 240" role="img" aria-label="Gráfico de las siete facetas"></svg>
    <p class="lab-salida" aria-live="polite"></p>`;
  const pintar = () => {
    const ang = (i) => (Math.PI * 2 * i) / F.length - Math.PI / 2;
    const pt = (i, r) => `${num(Math.cos(ang(i)) * r * 18, 1).replace(',', '.')},${num(Math.sin(ang(i)) * r * 18, 1).replace(',', '.')}`;
    $('.radar', el).innerHTML = `${[1, 2, 3, 4, 5].map((r) => `<polygon class="r-anillo" points="${F.map((_, i) => pt(i, r)).join(' ')}"/>`).join('')}
      <polygon class="r-valor" points="${v.map((x, i) => pt(i, x)).join(' ')}"/>
      ${F.map((f, i) => `<text x="${pt(i, 6.1).split(',')[0]}" y="${pt(i, 6.1).split(',')[1]}" class="r-t">${f}</text>`).join('')}`;
    const min = Math.min(...v), flojas = F.filter((_, i) => v[i] === min);
    $('.lab-salida', el).innerHTML = `La faceta más débil: <strong>${flojas.join(' y ').toLowerCase()}</strong>. Una buena experiencia necesita las siete: un producto útil y valioso que nadie encuentra o que no se puede usar con un lector de pantalla no llega a quien lo necesita.`;
  };
  el.addEventListener('input', (e) => { const i = e.target.dataset.i; if (i == null) return; v[+i] = +e.target.value; e.target.nextElementSibling.textContent = e.target.value; pintar(); });
  pintar();
}

// El problema de las hornallas de Norman: con un mal mapeo, los usuarios se equivocan de perilla
function hornallas(el) {
  let modo = 'malo', objetivo = 0, intentos = 0, errores = 0;
  const NOM = ['adelante a la izquierda', 'atrás a la izquierda', 'atrás a la derecha', 'adelante a la derecha'];
  // Posición de cada hornalla en la mesada: [x, y]
  const POS = [[0, 1], [0, 0], [1, 0], [1, 1]];
  // Con mal mapeo, las perillas van en fila en un orden que no se deduce; con buen mapeo, imitan la disposición
  const ORDEN = { malo: [1, 0, 3, 2], bueno: [0, 1, 2, 3] };
  el.innerHTML = `
    <div class="lab-acciones"><button class="btn sm" type="button" data-m="malo" aria-pressed="true">Perillas en fila</button><button class="btn sm" type="button" data-m="bueno" aria-pressed="false">Perillas como las hornallas</button></div>
    <p class="hornalla-consigna" aria-live="polite"></p>
    <div class="cocina"><div class="mesada">${POS.map(([x, y], i) => `<span class="hornalla" data-h="${i}" style="--x:${x};--y:${y}"></span>`).join('')}</div><div class="perillas"></div></div>
    <p class="lab-salida" aria-live="polite"></p>`;
  const nuevo = () => { objetivo = Math.floor(Math.random() * 4); $('.hornalla-consigna', el).innerHTML = `Encendé la hornalla de <strong>${NOM[objetivo]}</strong>.`; el.querySelectorAll('.hornalla').forEach((h) => h.classList.toggle('objetivo', +h.dataset.h === objetivo)); };
  const pintar = () => {
    const per = $('.perillas', el);
    per.className = `perillas ${modo}`;
    per.innerHTML = ORDEN[modo].map((h, k) => `<button type="button" class="perilla" data-h="${h}" style="--x:${POS[h][0]};--y:${POS[h][1]}" aria-label="Perilla ${k + 1}"></button>`).join('');
    nuevo();
  };
  el.addEventListener('click', (e) => {
    const m = e.target.closest('[data-m]');
    if (m) { modo = m.dataset.m; intentos = errores = 0; el.querySelectorAll('[data-m]').forEach((b) => b.setAttribute('aria-pressed', b === m)); $('.lab-salida', el).textContent = ''; pintar(); return; }
    const p = e.target.closest('.perilla');
    if (!p) return;
    intentos++;
    const ok = +p.dataset.h === objetivo;
    if (!ok) errores++;
    const h = el.querySelector(`.hornalla[data-h="${p.dataset.h}"]`);
    h.classList.add(ok ? 'encendida' : 'error');
    setTimeout(() => { h.classList.remove('encendida', 'error'); if (ok) nuevo(); }, 650);
    $('.lab-salida', el).innerHTML = `${ok ? 'Correcto.' : 'Esa perilla enciende otra hornalla.'} Llevás <strong>${errores} ${errores === 1 ? 'error' : 'errores'}</strong> en ${intentos} intentos. ${modo === 'malo' ? 'Probá después con las perillas ubicadas como las hornallas: el mapeo natural hace innecesario el aprendizaje.' : 'Con un mapeo natural, la disposición de los controles dice cuál maneja cuál.'}`;
  });
  pintar();
}

// Constructor de POV con revisión: usuario, necesidad e insight
function pov(el) {
  el.innerHTML = `
    <label class="bloque">Usuario: ¿quién es? <textarea data-k="u" rows="2">Julián, un profesional de 26 años que vive en un departamento en el centro y acumula celulares viejos en el cajón</textarea></label>
    <label class="bloque">Necesidad: ¿qué necesita? <textarea data-k="n" rows="2">entregarlos cerca de su recorrido habitual y en un lugar en el que confíe</textarea></label>
    <label class="bloque">Insight: ¿por qué? <textarea data-k="i" rows="2">porque le preocupa que alguien recupere sus fotos y cuentas, y siente que reciclar le exige un esfuerzo que no entra en su semana</textarea></label>
    <blockquote class="pov-final" aria-live="polite"></blockquote>
    <ul class="revision" aria-live="polite"></ul>`;
  const SOLUCION = /\b(app|aplicaci[oó]n|plataforma|sistema|web|bot|contenedor|software)\b/i;
  const EMOCION = /\b(miedo|preocupa|culpa|frustra|ansiedad|confi|siente|vergüenza|tranquil|inseguridad|desconf|aburr|solo|sola)\w*/i;
  const calc = () => {
    const [u, n, i] = ['u', 'n', 'i'].map((k) => $(`[data-k="${k}"]`, el).value.trim());
    $('.pov-final', el).textContent = `${u || '[Usuario]'} necesita ${n || '[necesidad]'} ${i || '[insight]'}.`.replace(/\s+/g, ' ');
    const checks = [
      [u.split(/\s+/).length >= 8, 'El usuario es específico (contexto, no solo “los usuarios”).', 'Describí a una persona concreta con su contexto: “los usuarios” no orienta ninguna decisión.'],
      [!SOLUCION.test(n), 'La necesidad está planteada sin la solución.', 'La necesidad nombra una solución (app, plataforma…): eso cierra la ideación antes de tiempo. Escribí lo que la persona necesita lograr.'],
      [EMOCION.test(i), 'El insight tiene una razón emocional o de contexto.', 'El insight explica el porqué profundo: miedo, culpa, frustración, confianza. Si solo repite la necesidad, todavía no es un insight.'],
      [/^porque\b/i.test(i), 'El insight arranca con “porque”, como en el modelo de la cátedra.', 'Empezá el insight con “porque…” para que se lea como la razón de la necesidad.'],
    ];
    $('.revision', el).innerHTML = checks.map(([ok, si, no]) => `<li class="${ok ? 'bien' : 'mal'}">${ok ? si : no}</li>`).join('');
  };
  el.addEventListener('input', calc);
  calc();
}

// Matriz de ideación: puntajes y ubicación en innovación × realizabilidad
function matrizIdeas(el) {
  const ideas = IDEAS_LUMEN.map((x) => ({ ...x, innovacion: x.originalidad, realizabilidad: x.factibilidad }));
  const pintar = () => {
    const orden = [...ideas].map((x, i) => ({ ...x, i, p: puntaje(x), c: cuadrante(x.innovacion, x.realizabilidad) })).sort((a, b) => a.c - b.c || b.p - a.p);
    el.innerHTML = `
      <div class="tabla"><table><thead><tr><th scope="col">Idea</th><th scope="col">Impacto</th><th scope="col">Factibilidad</th><th scope="col">Originalidad</th><th scope="col">Total</th></tr></thead><tbody>
      ${ideas.map((x, i) => `<tr><td><input aria-label="Idea ${i + 1}" data-i="${i}" data-k="idea" value="${esc(x.idea)}"></td>${['impacto', 'factibilidad', 'originalidad'].map((k) => `<td><input aria-label="${k} de la idea ${i + 1}" type="number" min="1" max="5" data-i="${i}" data-k="${k}" value="${x[k]}"></td>`).join('')}<td><strong>${puntaje(x)}</strong></td></tr>`).join('')}</tbody></table></div>
      <p class="lab-nota">La innovación toma la originalidad y la realizabilidad toma la factibilidad (escala de 1 a 5: 4 y 5 cuentan como “muy”).</p>
      <div class="cuadrantes">${[2, 1, 4, 3].map((c) => `<div class="cuad" data-c="${c}"><p>${CUADRANTES[c].nombre}</p><ul>${orden.filter((x) => x.c === c).map((x) => `<li>${esc(x.idea)} <small>(${x.p})</small></li>`).join('')}</ul></div>`).join('')}<span class="eje-y">Innovación</span><span class="eje-x">Realizabilidad</span></div>
      <p class="lab-salida">${(() => { const g = orden.find((x) => x.c === 1); return g ? `Ganadora sugerida: <strong>${esc(g.idea)}</strong>, en el cuadrante 1 con ${g.p} puntos. ${CUADRANTES[1].accion}` : 'Ninguna idea quedó en el cuadrante 1: volvé a idear o ajustá el alcance de las del cuadrante 2.'; })()}</p>`;
    el.querySelectorAll('input').forEach((inp) => inp.addEventListener('change', () => {
      const x = ideas[+inp.dataset.i], k = inp.dataset.k;
      if (k === 'idea') x.idea = inp.value; else x[k] = Math.max(1, Math.min(5, +inp.value || 1));
      x.innovacion = x.originalidad; x.realizabilidad = x.factibilidad;
      pintar();
    }));
  };
  pintar();
}

// Benchmarking ponderado con la tabla del TP 2
function benchmark(el) {
  const pesos = CRITERIOS.map(() => 1);
  el.innerHTML = `
    <div class="tabla"><table><thead><tr><th scope="col">Producto</th>${CRITERIOS.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
      <tbody>${BENCH_LUMEN.map((p) => `<tr><td>${p.nombre} <small>(${p.tipo})</small></td>${p.notas.map((n) => `<td>${n}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <h4>¿Qué pesa más para tu producto?</h4>
    <div class="campos">${CRITERIOS.map((c, i) => `<label>${c} <input type="range" min="0" max="3" value="1" data-i="${i}"><output>×1</output></label>`).join('')}</div>
    <ol class="barras" aria-live="polite"></ol>`;
  const calc = () => {
    const r = ponderar(BENCH_LUMEN, CRITERIOS, pesos);
    $('.barras', el).innerHTML = r.map((x) => `<li><span class="barras-t">${x.nombre}: fuerte en ${x.fortaleza.toLowerCase()}, débil en ${x.debilidad.toLowerCase()}</span><span class="barras-b" style="--p:${x.total / 10}"></span><span class="barras-v">${num(x.total, 1)}</span></li>`).join('');
  };
  el.addEventListener('input', (e) => { const i = e.target.dataset.i; if (i == null) return; pesos[+i] = +e.target.value; e.target.nextElementSibling.textContent = `×${e.target.value}`; calc(); });
  calc();
}

// Mapa de afinidad: cada nota a un grupo, con nombres propios
function afinidad(el, cfg) {
  const asign = cfg.notas.map(() => '');
  let nombres = [...cfg.grupos];
  const pintar = () => {
    el.innerHTML = `
      <p class="lab-nota">Pregunta de investigación: <strong>${cfg.pregunta}</strong></p>
      <div class="grupos-nombres">${nombres.map((n, g) => `<label>Grupo ${g + 1} <input data-g="${g}" value="${esc(n)}"></label>`).join('')}<button class="btn sm" type="button" data-act="grupo">Agregar un grupo</button></div>
      <ul class="notas">${cfg.notas.map((n, i) => `<li class="nota-post" data-g="${asign[i]}"><p>${n}</p><label class="sr-only" for="${cfg.id}-n${i}">Grupo de la nota</label><select id="${cfg.id}-n${i}" data-n="${i}"><option value="">Sin agrupar</option>${nombres.map((x, g) => `<option value="${g}" ${asign[i] === String(g) ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select></li>`).join('')}</ul>
      <div class="clusters">${nombres.map((x, g) => `<section class="cluster" data-g="${g}"><h4>${esc(x)}</h4><ul>${cfg.notas.filter((_, i) => asign[i] === String(g)).map((n) => `<li>${n}</li>`).join('') || '<li class="vacio">Todavía sin notas</li>'}</ul></section>`).join('')}</div>
      <p class="lab-salida" aria-live="polite">${asign.filter((a) => a === '').length ? `Quedan ${asign.filter((a) => a === '').length} notas sin agrupar.` : 'Todas las notas tienen grupo. Revisá que cada nombre diga algo que responda la pregunta de investigación.'}</p>`;
    el.querySelectorAll('[data-n]').forEach((s) => s.addEventListener('change', () => { asign[+s.dataset.n] = s.value; pintar(); el.querySelector(`#${CSS.escape(s.id)}`)?.focus(); }));
    el.querySelectorAll('[data-g]').forEach((i) => i.tagName === 'INPUT' && i.addEventListener('change', () => { nombres[+i.dataset.g] = i.value || `Grupo ${+i.dataset.g + 1}`; pintar(); }));
    $('[data-act="grupo"]', el).addEventListener('click', () => { nombres = [...nombres, `Grupo ${nombres.length + 1}`]; pintar(); });
  };
  pintar();
}

// Ficha de persona: la anatomía de la Clase 3, con la revisión de cada bloque
function persona(el) {
  el.innerHTML = `
    <div class="persona-form">
      <div class="campos">
        <label>Nombre <input data-k="nombre" value="Julián Ríos"></label>
        <label>Ocupación <input data-k="ocupacion" value="Analista contable"></label>
        <label>Edad <input data-k="edad" type="number" value="26"></label>
        <label>Ciudad <input data-k="ciudad" value="San Miguel de Tucumán"></label>
      </div>
      <label class="bloque">Frase que lo resume <input data-k="frase" value="“Lo guardo por las dudas, algún día lo arreglo.”"></label>
      <label class="bloque">Sobre el usuario (50 a 60 palabras) <textarea data-k="bio" rows="3">Vive solo en un departamento chico del centro y trabaja en una consultora. Cambia de celular cada dos años y guarda los viejos en un cajón. Le importa el ambiente, pero su semana no le deja tiempo para trámites. Desconfía de dejar sus equipos en manos desconocidas porque ahí quedaron fotos, chats y cuentas.</textarea></label>
      <label class="bloque">Objetivos (uno por línea) <textarea data-k="obj" rows="3">Deshacerse de los equipos sin desviarse de su recorrido
Tener la certeza de que sus datos se borraron
Dejar de acumular aparatos en el cajón</textarea></label>
      <label class="bloque">Frustraciones (una por línea) <textarea data-k="fru" rows="3">Los puntos de reciclaje quedan lejos
Los horarios coinciden con su trabajo
No sabe quién recibe el equipo ni qué hace con él</textarea></label>
      <label class="bloque">Motivaciones (una por línea) <textarea data-k="mot" rows="3">Cuidar el ambiente
Recuperar espacio en casa
Sentirse en control de sus datos</textarea></label>
      <label>Manejo de tecnología (1 a 5) <input data-k="tec" type="range" min="1" max="5" value="4"><output>4</output></label>
    </div>
    <article class="ficha-persona" aria-live="polite"></article>
    <ul class="revision" aria-live="polite"></ul>`;
  const v = (k) => $(`[data-k="${k}"]`, el).value.trim();
  const lineas = (k) => v(k).split('\n').map((x) => x.trim()).filter(Boolean);
  const calc = () => {
    $('[data-k="tec"]', el).nextElementSibling.textContent = v('tec');
    const palabras = v('bio').split(/\s+/).filter(Boolean).length;
    const l = (t, xs) => `<section><h5>${t}</h5><ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></section>`;
    $('.ficha-persona', el).innerHTML = `
      <header><span class="avatar" aria-hidden="true">${esc(v('nombre').split(' ').map((p) => p[0]).join('').slice(0, 2))}</span><div><h4>${esc(v('nombre'))}</h4><p>${esc(v('ocupacion'))}, ${esc(v('edad'))} años, ${esc(v('ciudad'))}</p></div></header>
      <blockquote>${esc(v('frase'))}</blockquote>
      <p>${esc(v('bio'))}</p>
      <div class="ficha-cols">${l('Objetivos', lineas('obj'))}${l('Frustraciones', lineas('fru'))}${l('Motivaciones', lineas('mot'))}</div>
      <p class="tec">Tecnología <span class="puntos" style="--n:${v('tec')}"></span></p>`;
    const checks = [
      [palabras >= 50 && palabras <= 60, `La biografía tiene ${palabras} palabras (entre 50 y 60).`, `La biografía tiene ${palabras} palabras: la consigna pide entre 50 y 60.`],
      [lineas('obj').length >= 3, 'Tiene al menos 3 objetivos.', 'Faltan objetivos: al menos 3, concretos y alcanzables.'],
      [lineas('fru').length >= 3 && lineas('mot').length >= 3, 'Tiene al menos 3 frustraciones y 3 motivaciones.', 'Se piden al menos 3 frustraciones y 3 motivaciones.'],
      [v('frase').length > 10, 'Tiene una frase identificatoria.', 'Agregá una frase que el equipo recuerde y que resuma a la persona.'],
    ];
    $('.revision', el).innerHTML = checks.map(([ok, si, no]) => `<li class="${ok ? 'bien' : 'mal'}">${ok ? si : no}</li>`).join('') + '<li>Falta la justificación: ¿por qué esta persona representa a una porción significativa del público? Escribila en el informe.</li>';
  };
  el.addEventListener('input', calc);
  calc();
}

// Opciones de respuesta de una encuesta: exhaustivas y excluyentes
function opciones(el) {
  let ops = [{ desde: 1, hasta: 2 }, { desde: 2, hasta: 4 }, { desde: 4, hasta: 6 }];
  const pintar = () => {
    const r = revisarOpciones(ops);
    el.innerHTML = `
      <p class="lab-nota">Pregunta: <strong>“En promedio, ¿cuántas horas estudiás por día?”</strong>. Cada opción va desde un valor (incluido) hasta otro (excluido); dejá “hasta” vacío para “o más”.</p>
      <ol class="ops">${ops.map((o, i) => `<li><label>Desde <input type="number" min="0" step="0.5" data-i="${i}" data-k="desde" value="${o.desde}"></label><label>Hasta <input type="number" min="0" step="0.5" data-i="${i}" data-k="hasta" value="${o.hasta ?? ''}" placeholder="o más"></label><span class="op-txt">${o.hasta == null ? `${num(o.desde)} h o más` : `De ${num(o.desde)} a menos de ${num(o.hasta)} h`}</span><button class="btn sm" type="button" data-quitar="${i}" aria-label="Quitar la opción ${i + 1}">Quitar</button></li>`).join('')}</ol>
      <div class="lab-acciones"><button class="btn sm" type="button" data-act="mas">Agregar una opción</button><button class="btn sm" type="button" data-act="ok">Ver una versión correcta</button></div>
      <ul class="revision" aria-live="polite">
        <li class="${r.solapes.length ? 'mal' : 'bien'}">${r.solapes.length ? `Hay opciones que se solapan: ${r.solapes.map(([a, b]) => `${a + 1} y ${b + 1}`).join(', ')}. Alguien que estudia justo en el límite no sabe cuál elegir.` : 'Las opciones son excluyentes: ningún valor cae en dos.'}</li>
        <li class="${r.huecos.length ? 'mal' : 'bien'}">${r.huecos.length ? `Quedan huecos: ${r.huecos.map(([a, b]) => `de ${num(a)} a ${num(b)} h`).join(', ')}. Hay personas sin opción.` : 'No hay huecos desde 0 h.'}</li>
        <li class="${r.abierta ? 'bien' : 'mal'}">${r.abierta ? 'La última opción es abierta (“o más”).' : 'Falta una opción abierta al final: quien estudia más que el máximo no tiene respuesta.'}</li>
      </ul>`;
    el.querySelectorAll('input').forEach((inp) => inp.addEventListener('change', () => { const o = ops[+inp.dataset.i]; o[inp.dataset.k] = inp.value === '' ? null : +inp.value; if (o.desde == null) o.desde = 0; pintar(); }));
    el.querySelectorAll('[data-quitar]').forEach((b) => b.addEventListener('click', () => { ops.splice(+b.dataset.quitar, 1); pintar(); }));
    $('[data-act="mas"]', el).addEventListener('click', () => { const u = ops.at(-1); ops.push({ desde: u?.hasta ?? 0, hasta: null }); pintar(); });
    $('[data-act="ok"]', el).addEventListener('click', () => { ops = [{ desde: 0, hasta: 1 }, { desde: 1, hasta: 3 }, { desde: 3, hasta: 5 }, { desde: 5, hasta: null }]; pintar(); });
  };
  pintar();
}

// Saturación: temas nuevos por entrevista
function saturacion(el) {
  let n = 4;
  const pintar = () => {
    const curva = curvaSaturacion(ENTREVISTAS_EJEMPLO.slice(0, n));
    const punto = puntoDeSaturacion(curva, 2);
    const max = 8;
    el.innerHTML = `
      <label class="bloque">Entrevistas realizadas: <output>${n}</output> <input type="range" min="1" max="${ENTREVISTAS_EJEMPLO.length}" value="${n}" data-k="n"></label>
      <div class="sat" aria-hidden="true">${curva.map((c) => `<span style="--a:${c.acumulados / max};--n:${c.nuevos / max}"><i>${c.entrevista}</i></span>`).join('')}</div>
      <p class="lab-ley"><span class="ley-acum"></span> Temas acumulados <span class="ley-nuevo"></span> Temas nuevos en esa entrevista</p>
      <p class="lab-salida" aria-live="polite">${curva.at(-1).acumulados} temas distintos en ${n} ${n === 1 ? 'entrevista' : 'entrevistas'}. ${punto ? `<strong>Saturación desde la entrevista ${punto}</strong>: las siguientes ya no aportan temas nuevos.` : 'Todavía aparecen temas nuevos: seguí entrevistando.'}</p>`;
    $('[data-k="n"]', el).addEventListener('input', (e) => { n = +e.target.value; pintar(); $('[data-k="n"]', el).focus(); });
  };
  pintar();
}

// Customer journey map: la curva emocional y los puntos de dolor
function journey(el) {
  const etapas = JOURNEY_JULIAN.map((e) => ({ ...e }));
  const pintar = () => {
    const W = 600, H = 180, x = (i) => 50 + (i * (W - 100)) / (etapas.length - 1), y = (v) => H / 2 - v * 32;
    const dolor = puntosDeDolor(etapas);
    el.innerHTML = `
      <div class="journey-scroll"><svg class="journey" viewBox="0 0 ${W} ${H + 30}" role="img" aria-label="Curva emocional del recorrido">
        <line x1="30" x2="${W - 30}" y1="${H / 2}" y2="${H / 2}" class="j-cero"/>
        <polyline points="${etapas.map((e, i) => `${x(i)},${y(e.emocion)}`).join(' ')}" class="j-curva"/>
        ${etapas.map((e, i) => `<circle cx="${x(i)}" cy="${y(e.emocion)}" r="7" class="${e.emocion <= -1 ? 'j-dolor' : 'j-punto'}"/><text x="${x(i)}" y="${H + 22}" class="j-t">${i + 1}</text>`).join('')}
      </svg></div>
      <ol class="etapas">${etapas.map((e, i) => `<li><strong>${e.etapa}</strong><span>${e.accion}</span><em>${e.piensa}</em><label>Emoción <input type="range" min="-2" max="2" value="${e.emocion}" data-i="${i}"><output>${e.emocion > 0 ? '+' : ''}${e.emocion}</output></label></li>`).join('')}</ol>
      <p class="lab-salida" aria-live="polite">Puntos de dolor (emoción −1 o menos): <strong>${dolor.join(', ') || 'ninguno'}</strong>. Cada valle es una oportunidad: reformulalo como “¿Cómo podríamos…?”.</p>`;
    el.querySelectorAll('input').forEach((inp) => inp.addEventListener('input', () => { etapas[+inp.dataset.i].emocion = +inp.value; pintar(); el.querySelector(`input[data-i="${inp.dataset.i}"]`).focus(); }));
  };
  pintar();
}

// Card sorting: la matriz de similitud del TP 3 y tu propio ordenamiento
function cardSorting(el) {
  const participantes = SORTEO_LUMEN.map((g) => g.map((x) => [...x]));
  let umbral = 0.7;
  const pintar = () => {
    const m = similitud(participantes, TARJETAS_LUMEN.length);
    const gs = grupos(m, umbral);
    el.innerHTML = `
      <div class="tabla"><table class="similitud"><thead><tr><th scope="col">Tarjeta</th>${TARJETAS_LUMEN.map((_, j) => `<th scope="col">${j + 1}</th>`).join('')}</tr></thead>
        <tbody>${TARJETAS_LUMEN.map((t, i) => `<tr><th scope="row">${i + 1}. ${t}</th>${m[i].map((v, j) => `<td style="--v:${i === j ? 0 : v}">${i === j ? '–' : pct(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
      <label class="bloque">Juntas en al menos el <output>${pct(umbral)}</output> de los participantes <input type="range" min="0.3" max="1" step="0.05" value="${umbral}" data-k="u"></label>
      <p class="lab-salida" aria-live="polite">Con ${participantes.length} participantes, emergen ${gs.length} grupos: ${gs.map((g) => `<strong>${g.join('-')}</strong>`).join(', ')}. ${gs.some((g) => g.length === 1 && g[0] === 3) ? 'La tarjeta 3 queda sola: nadie se pone de acuerdo sobre dónde va, y por eso el grupo LUMEN la movió en el mapa de sitio.' : ''}</p>
      <details class="lab-mas"><summary>Hacé tu propio ordenamiento y sumalo como participante ${participantes.length + 1}</summary>
        <ul class="mono-lista">${TARJETAS_LUMEN.map((t, i) => `<li><label>${i + 1}. ${t} <select data-t="${i + 1}"><option value="A">Grupo A</option><option value="B">Grupo B</option><option value="C">Grupo C</option><option value="D">Grupo D</option></select></label></li>`).join('')}</ul>
        <button class="btn sm" type="button" data-act="sumar">Sumar mi ordenamiento</button></details>`;
    $('[data-k="u"]', el).addEventListener('input', (e) => { umbral = +e.target.value; pintar(); $('[data-k="u"]', el).focus(); });
    $('[data-act="sumar"]', el).addEventListener('click', () => {
      const por = {};
      el.querySelectorAll('[data-t]').forEach((s) => { (por[s.value] ||= []).push(+s.dataset.t); });
      participantes.push(Object.values(por));
      pintar();
    });
  };
  pintar();
}

// Wireflow navegable: recorré la tarea y compará tus toques con el camino más corto
function wireflow(el) {
  let actual = 'lista', toques = 0;
  const meta = 'descargado', minimo = caminoMasCorto(PANTALLAS, 'lista', meta).length - 1;
  const pintar = () => {
    const p = PANTALLAS[actual];
    el.innerHTML = `
      <p class="lab-nota">Tarea: <strong>descargá el comprobante de borrado de un equipo cuyo borrado ya esté verificado</strong>.</p>
      <div class="telefono"><div class="pantalla ${p.estado || ''}"><p class="p-titulo">${p.titulo}</p><p>${p.texto}</p>${p.acciones.map(([t, d]) => `<button type="button" class="p-accion" data-d="${d}">${t}</button>`).join('')}</div>
        <nav class="p-tabs" aria-label="Pestañas del prototipo"><span>Puntos</span><span>Entregar</span><span aria-current="true">Mis entregas</span></nav></div>
      <p class="lab-salida" aria-live="polite">${actual === meta ? `Tarea completa en <strong>${toques} ${toques === 1 ? 'toque' : 'toques'}</strong>; el camino más corto tiene ${minimo}. ${toques > minimo ? 'Cada toque extra es una señal para revisar los rótulos o el orden de la lista.' : '¡Camino óptimo!'}` : `Toques: ${toques}.`}</p>
      <div class="lab-acciones"><button class="btn sm" type="button" data-act="reset">Empezar de nuevo</button></div>`;
    el.querySelectorAll('[data-d]').forEach((b) => b.addEventListener('click', () => { actual = b.dataset.d; toques++; pintar(); $('.p-accion', el)?.focus(); }));
    $('[data-act="reset"]', el).addEventListener('click', () => { actual = 'lista'; toques = 0; pintar(); });
  };
  pintar();
}

// Cuestionario SUS
function sus(el) {
  el.innerHTML = `
    <p class="lab-nota">Pensá en una app que uses (el campus virtual, tu home banking) y respondé del 1 (muy en desacuerdo) al 5 (muy de acuerdo).</p>
    <ol class="sus">${SUS_ITEMS.map((t, i) => `<li><span>${t}</span><span class="likert" role="radiogroup" aria-label="Ítem ${i + 1}">${[1, 2, 3, 4, 5].map((v) => `<label><input type="radio" name="${el.closest('.lab')?.id || 'sus'}-${i}" value="${v}" ${v === 3 ? 'checked' : ''}><span>${v}</span></label>`).join('')}</span></li>`).join('')}</ol>
    <p class="lab-salida grande" aria-live="polite"></p>`;
  const calc = () => {
    const r = SUS_ITEMS.map((_, i) => +(el.querySelectorAll('.sus > li')[i].querySelector('input:checked')?.value || 0));
    const p = puntajeSus(r), int = interpretarSus(p);
    $('.lab-salida', el).innerHTML = `Puntaje SUS: <strong>${num(p, 1)}</strong> de 100: usabilidad <strong>${int.adjetivo}</strong>, ${int.sobrePromedio ? 'por encima' : 'por debajo'} del promedio de referencia (68). Ojo: no es un porcentaje. Los ítems pares están redactados en negativo y suman al revés.`;
  };
  el.addEventListener('change', calc);
  calc();
}

// ¿Cuántos usuarios hacen falta? La curva de Nielsen y Landauer
function cincoUsuarios(el) {
  el.innerHTML = `
    <div class="campos"><label>Usuarios por ronda <input type="range" min="1" max="15" value="5" data-k="n"><output>5</output></label><label>Probabilidad de que un usuario encuentre un problema (L) <input type="range" min="0.1" max="0.5" step="0.01" value="0.31" data-k="l"><output>0,31</output></label></div>
    <svg class="curva" viewBox="0 0 320 150" role="img" aria-label="Proporción de problemas encontrados según la cantidad de usuarios"></svg>
    <p class="lab-salida" aria-live="polite"></p>`;
  const calc = () => {
    const n = +$('[data-k="n"]', el).value, L = +$('[data-k="l"]', el).value;
    $('[data-k="n"]', el).nextElementSibling.textContent = n; $('[data-k="l"]', el).nextElementSibling.textContent = num(L);
    const x = (k) => 20 + (k - 1) * 20, y = (p) => 130 - p * 115;
    $('.curva', el).innerHTML = `<line x1="20" x2="300" y1="130" y2="130" class="c-eje"/><polyline class="c-linea" points="${Array.from({ length: 15 }, (_, k) => `${x(k + 1)},${y(problemasEncontrados(k + 1, L))}`).join(' ')}"/><circle cx="${x(n)}" cy="${y(problemasEncontrados(n, L))}" r="5" class="c-punto"/>`;
    $('.lab-salida', el).innerHTML = `Con <strong>${n}</strong> usuarios se encuentra cerca del <strong>${pct(problemasEncontrados(n, L))}</strong> de los problemas. Por eso Nielsen recomienda varias rondas de 5 usuarios con iteraciones en el medio, en vez de una sola ronda grande.`;
  };
  el.addEventListener('input', calc);
  calc();
}

// Contraste WCAG
function contraste(el) {
  el.innerHTML = `
    <div class="campos"><label>Texto <input type="color" data-k="t" value="#7a7f8c"></label><label>Fondo <input type="color" data-k="f" value="#ffffff"></label></div>
    <div class="muestra"><p class="m-normal">Inscripción a exámenes: hasta el viernes</p><p class="m-grande">Texto grande de 24 px</p></div>
    <ul class="revision" aria-live="polite"></ul>`;
  const calc = () => {
    const t = $('[data-k="t"]', el).value, f = $('[data-k="f"]', el).value, r = evaluar(t, f);
    $('.muestra', el).style.cssText = `color:${t};background:${f}`;
    $('.revision', el).innerHTML = `<li class="info">Razón de contraste: <strong>${num(r.razon, 2)}:1</strong></li>
      <li class="${r.aaNormal ? 'bien' : 'mal'}">AA, texto normal (4,5:1): ${r.aaNormal ? 'cumple' : 'no cumple'}</li>
      <li class="${r.aaGrande ? 'bien' : 'mal'}">AA, texto grande y componentes (3:1): ${r.aaGrande ? 'cumple' : 'no cumple'}</li>
      <li class="${r.aaaNormal ? 'bien' : 'mal'}">AAA, texto normal (7:1): ${r.aaaNormal ? 'cumple' : 'no cumple'}</li>`;
  };
  el.addEventListener('input', calc);
  calc();
}

export const LUX = { panal, hornallas, pov, matrizIdeas, benchmark, afinidad, persona, opciones, saturacion, journey, cardSorting, wireflow, sus, cincoUsuarios, contraste };
