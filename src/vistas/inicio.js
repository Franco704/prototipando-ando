// Portada: un lienzo de diseño con el wireframe de la guía y sus anotaciones de especificación (redlines), como en una entrega
// a desarrollo. Cada anotación numerada describe una parte real de la guía. Después, las fases, las herramientas y las otras guías.
import { sinMovimiento } from '../nucleo/dom.js';
import { PARCIALES, LECCIONES, PREGUNTAS, PREGUNTAS_INTEGRAL, EXAMENES, TPS, FICHAS, LABS, leccionesDe, modulosDe, etiqueta } from '../temario/indice.js';
import { hechas, hechasDe, aciertos, paraRepasar, siguienteLeccion } from '../estudio/progreso.js';
import { OTRAS_GUIAS } from '../estudio/otras-guias.js';
import { glifo } from '../interfaz/atomos/glifo.js';
import { icono } from '../interfaz/atomos/icono.js';

const REPO = 'https://github.com/Franco704/prototipando-ando';

function filaModulo(m) {
  const total = leccionesDe(m.id).length, h = hechasDe(m.id), a = aciertos(m.id);
  return `<li><a class="mod" href="#/${leccionesDe(m.id)[0].id}">
    <span class="mod-sello" aria-hidden="true">${glifo(m.id, 44)}</span>
    <span class="mod-tag">${etiqueta(m)}</span>
    <span class="mod-tit">${m.title}</span>
    <span class="mod-blurb">${m.blurb[0].toUpperCase()}${m.blurb.slice(1)}.</span>
    <span class="mod-estado"><span class="medidor" aria-hidden="true"><span style="width:${(h / total) * 100}%"></span></span><small>${h === total ? 'Completo' : h ? `${h} de ${total} lecciones` : `${total} ${total === 1 ? 'lección' : 'lecciones'}`}${a != null ? `, ${a} % de aciertos` : ''}</small></span>
  </a></li>`;
}

export function vistaInicio(main) {
  document.title = 'Prototipando Ando: guía de Diseño UX para Productos Digitales';
  const sig = siguienteLeccion();
  const empezado = LECCIONES.some((l) => hechas.has(l.id));
  const pendientes = paraRepasar().length;
  const nTps = TPS.reduce((a, t) => a + t.items.length, 0);
  main.innerHTML = `
    <div class="inicio">
      <section class="portada" aria-labelledby="portada-t">
        <div class="portada-txt">
          <h1 id="portada-t">Prototipando Ando</h1>
          <p class="portada-lede">Guía para aprender <strong>Diseño UX para Productos Digitales</strong> (electiva de 3.er año, UTN-FRT) haciendo lo que hace un equipo de diseño: investigar con personas, definir el problema, idear, prototipar y probar. Con ${LABS.length} laboratorios y un proyecto real resuelto de punta a punta.</p>
          <p class="acciones"><a class="btn primario" href="#/${sig.id}">${empezado ? `Seguir: ${sig.title}` : 'Empezar por la Unidad 1'}</a><a class="btn" href="#/laboratorios">Ver los laboratorios</a></p>
        </div>
        <figure class="lienzo" aria-labelledby="lienzo-t">
          <p class="marco-nombre" aria-hidden="true">Inicio <span>390 × 844</span></p>
          <div class="tel" aria-hidden="true">
            <div class="tel-barra"></div>
            <div class="tel-img"><svg viewBox="0 0 100 60" preserveAspectRatio="none"><path d="M0 0L100 60M100 0L0 60"/></svg></div>
            <div class="tel-linea l1"></div><div class="tel-linea l2"></div>
            <div class="tel-cards"><span></span><span></span><span></span></div>
            <div class="tel-boton"><span class="cota">44</span></div>
            <div class="tel-tabs"><span></span><span></span><span></span></div>
            <span class="pin" style="--x:50%;--y:5%">1</span>
            <span class="pin" style="--x:88%;--y:24%">2</span>
            <span class="pin" style="--x:12%;--y:44%">3</span>
            <span class="pin" style="--x:88%;--y:82%">4</span>
          </div>
          <figcaption id="lienzo-t" class="sr-only">Wireframe de la guía con anotaciones de diseño</figcaption>
          <ol class="anotaciones">
            <li><strong>Las 3 fases</strong> de la cursada, en ${LECCIONES.length} lecciones de las 7 unidades.</li>
            <li><strong>${LABS.length} laboratorios</strong>: POV, Matriz de Ideación, mapa de afinidad, card sorting, SUS, contraste.</li>
            <li><strong>El caso LUMEN</strong>: ${nTps} consignas de los TP 1 a 4, resueltas con un proyecto real.</li>
            <li><strong>Botón principal</strong>: 44 px de alto y contraste AA, como pide la Unidad 6.</li>
          </ol>
        </figure>
      </section>

      <section class="seguir" aria-label="Tu avance">
        <p><strong>${LECCIONES.filter((l) => hechas.has(l.id)).length} de ${LECCIONES.length}</strong> lecciones completas. ${pendientes ? `Tenés <a href="#/repaso">${pendientes} ${pendientes === 1 ? 'pregunta' : 'preguntas'} para repasar</a>.` : 'Las preguntas que falles van a aparecer en Repasar.'}</p>
      </section>

      ${PARCIALES.map((u) => `<section class="parcial-sec" data-u="${u.id}" aria-labelledby="t-${u.id}">
        <h2 id="t-${u.id}"><span class="h2-par">${u.title}</span>${u.name}</h2>
        <ol class="mods">${modulosDe(u.id).map(filaModulo).join('')}</ol>
        <p class="acciones"><a class="btn sm" href="#/simulacro/${u.id}">Simulacro de la ${u.title}</a></p>
      </section>`).join('')}

      <section class="herr-sec" aria-labelledby="t-herr">
        <h2 id="t-herr">Para los TP y las defensas</h2>
        <ul class="herr">
          <li><a href="#/laboratorios">${icono('laboratorios', 26)}<strong>Laboratorios</strong><span>${LABS.length} prácticas interactivas, del panal de Morville al contraste WCAG.</span></a></li>
          <li><a href="#/tps">${icono('tps', 26)}<strong>TP resueltos</strong><span>Los TP 1 a 4 con el caso LUMEN, consigna por consigna.</span></a></li>
          <li><a href="#/proyecto">${icono('final', 26)}<strong>Proyecto Integrador</strong><span>Los hitos de las semanas 8, 12 y 15, hasta el pitch.</span></a></li>
          <li><a href="#/parciales">${icono('parciales', 26)}<strong>Defensas modelo</strong><span>${EXAMENES.length} coloquios con las preguntas típicas, respondidas.</span></a></li>
          <li><a href="#/integral">${icono('integral', 26)}<strong>Repaso integrador</strong><span>${PREGUNTAS_INTEGRAL.length} preguntas que cruzan unidades y 2 casos.</span></a></li>
          <li><a href="#/fichas">${icono('fichas', 26)}<strong>Fichas</strong><span>${FICHAS.length} tarjetas con lo que se pregunta en las defensas.</span></a></li>
          <li><a href="#/repaso">${icono('repasar', 26)}<strong>Repasar</strong><span>${PREGUNTAS.length} preguntas en las lecciones; las que fallás vuelven acá.</span></a></li>
        </ul>
      </section>

      <section class="gracias" aria-labelledby="t-gracias">
        <h2 id="t-gracias">Agradecimientos</h2>
        <p>A <strong>Daniel Escalante</strong> (3K5), que compartió el material de la cursada: las clases y los materiales de lectura de la cátedra, las consignas y las actividades, y los trabajos prácticos de su grupo, el proyecto <strong>LUMEN</strong>, que esta guía usa como caso resuelto, con las personas entrevistadas anonimizadas. Ante cualquier diferencia, vale lo que dice la cátedra.</p>
      </section>

      <section class="otras" aria-labelledby="t-otras">
        <h2 id="t-otras">Otras guías de la UTN</h2>
        ${OTRAS_GUIAS.map((g) => `<h3>${g.anio}</h3><ul class="otras-l">${g.guias.map(([t, d, r]) => `<li><a href="https://franco704.github.io/${r}/">${t}</a><span>${d}</span></li>`).join('')}</ul>`).join('')}
        <p class="muted-s">Código en <a href="${REPO}">GitHub</a>. El progreso se guarda solo en este navegador. Todas las guías en <a href="https://utn-ando.github.io/">UTN Ando</a>.</p>
      </section>
    </div>`;

  // El único movimiento de la portada: las anotaciones aparecen una por una, como si las fuera colocando quien diseña
  if (sinMovimiento()) return null;
  const lienzo = main.querySelector('.lienzo');
  lienzo.classList.add('anotando');
  const t = setTimeout(() => lienzo.classList.remove('anotando'), 2200);
  return () => clearTimeout(t);
}
