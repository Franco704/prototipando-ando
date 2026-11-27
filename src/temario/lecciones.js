// Las lecciones de cada unidad, en orden de cursada.
import intro from './fundamentos/introduccion-ux.js';
import dt from './fundamentos/design-thinking.js';
import research from './fundamentos/investigacion.js';
import sintesis from './fundamentos/sintesis.js';
import journey from './fundamentos/recorridos.js';
import definir from './creacion/definir-e-idear.js';
import arquitectura from './creacion/arquitectura.js';
import prototipos from './creacion/prototipos.js';
import evaluacion from './validacion/evaluacion.js';
import accesibilidad from './validacion/accesibilidad.js';
import etica from './validacion/etica.js';

export const LESSONS = [intro, dt, research, sintesis, journey, definir, arquitectura, prototipos, evaluacion, accesibilidad, etica].flat();
