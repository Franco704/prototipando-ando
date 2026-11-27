// #/proyecto: el Proyecto Integrador, guiado por hitos agrupados en los tres hitos de la cátedra (semanas 8, 12 y 15).
import { $ } from '../nucleo/dom.js';
import { almacen } from '../nucleo/almacen.js';
import { PROYECTO as P } from '../trabajos-practicos/proyecto-integrador.js';

export function vistaProyecto(main) {
  document.title = 'Proyecto Integrador, Prototipando Ando';
  const hechos = new Set(almacen.leer('ux-proyecto', []));
  const total = P.fases.reduce((a, f) => a + f.hitos.length, 0);
  let k = 0;
  main.innerHTML = `
    <article class="leccion pagina-tf">
      <h1>${P.titulo}</h1>
      <p class="tldr">${P.resumen}</p>
      <div class="nota exam"><p>Aprobación directa: los <strong>5 TP aprobados</strong> y el Proyecto Integrador con nota <strong>superior a 7</strong>, sin examen final. Asistencia mínima del 75 %.</p></div>
      ${P.fases.map((f) => `<section><h2><span class="h2-par">Semana ${f.semana}</span>${f.nombre}</h2>
        <ol class="hitos">${f.hitos.map((h) => { const i = k++; return `<li><label><input type="checkbox" data-h="${i}" ${hechos.has(i) ? 'checked' : ''}><span><strong>${h.t}</strong>${h.d}</span></label></li>`; }).join('')}</ol></section>`).join('')}
      <p class="hitos-av" aria-live="polite"></p>
      <section><h2>Entregables</h2><ul>${P.entregables.map((e) => `<li>${e}</li>`).join('')}</ul></section>
      <section><h2>Cómo se evalúa</h2><p class="sec-lede">Una rúbrica orientativa, armada con los criterios de los TP; la de la cátedra se entrega con la consigna.</p><div class="tabla"><table><thead><tr><th scope="col">Criterio</th><th scope="col">Peso</th></tr></thead><tbody>${P.rubrica.map(([c, p]) => `<tr><td>${c}</td><td>${p} %</td></tr>`).join('')}</tbody></table></div></section>
      <section><h2>Un proyecto de ejemplo</h2><p>Los <a href="#/tps">TP resueltos</a> recorren el proyecto LUMEN del TP 1 al 4: un buen modelo de cómo cada entrega retoma la anterior.</p></section>
    </article>`;
  const contar = () => { $('.hitos-av', main).textContent = `${hechos.size} de ${total} hitos completos.`; };
  main.addEventListener('change', (e) => {
    if (!e.target.matches('[data-h]')) return;
    const i = +e.target.dataset.h;
    e.target.checked ? hechos.add(i) : hechos.delete(i);
    almacen.guardar('ux-proyecto', [...hechos]);
    contar();
  });
  contar();
}
