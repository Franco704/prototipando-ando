// Registro de laboratorios: cada lección pide uno por su tipo (labs: [{ type, title, ... }]).
import { $, esc } from '../nucleo/dom.js';
import { LG } from './genericos.js';
import { LUX } from './ux.js';

export const LABORATORIOS = { ...LG, ...LUX };

let n = 0;
export function montarLaboratorio(el, cfg) {
  const fn = LABORATORIOS[cfg.type];
  const id = `lab${++n}`;
  if (!fn) { el.innerHTML = `<p class="nota warn">Laboratorio desconocido: ${esc(cfg.type)}</p>`; return; }
  el.innerHTML = `<section class="lab" id="${id}" aria-labelledby="${id}-t">
    <header class="lab-head"><p class="lab-tipo">Laboratorio</p><h3 class="lab-title" id="${id}-t">${cfg.title}</h3></header>
    ${cfg.intro ? `<p class="lab-intro">${cfg.intro}</p>` : ''}
    <div class="lab-body"></div></section>`;
  try { fn($('.lab-body', el), { ...cfg, id }); }
  catch (err) { $('.lab-body', el).innerHTML = `<p class="nota warn">No se pudo iniciar el laboratorio: ${esc(err.message)}</p>`; console.error(err); }
}
