// Pruebas de los motores de los laboratorios con valores conocidos y los datos del caso LUMEN. Uso: node tests/motores.test.js
import assert from 'node:assert';
import { razon, evaluar, hexARgb } from '../src/accesibilidad/contraste.js';
import { puntajeSus, interpretarSus, metricasTarea, problemasEncontrados } from '../src/evaluacion/metricas.js';
import { revisarOpciones } from '../src/investigacion/encuestas.js';
import { curvaSaturacion, puntoDeSaturacion, ENTREVISTAS_EJEMPLO } from '../src/investigacion/saturacion.js';
import { cuadrante, puntaje, IDEAS_LUMEN } from '../src/ideacion/matriz.js';
import { ponderar, CRITERIOS, BENCH_LUMEN } from '../src/investigacion/benchmark.js';
import { similitud, grupos, SORTEO_LUMEN } from '../src/arquitectura/card-sorting.js';
import { PANTALLAS, caminoMasCorto } from '../src/arquitectura/wireflow.js';
import { puntosDeDolor, momentoDeLaVerdad, JOURNEY_JULIAN } from '../src/recorridos/journey.js';

const cerca = (a, b, e = 0.01) => Math.abs(a - b) < e;

// Contraste: negro sobre blanco = 21:1; #777 sobre blanco ≈ 4,48 (no llega a AA)
assert(cerca(razon('#000', '#fff'), 21));
assert(cerca(razon('#777777', '#ffffff'), 4.48));
assert(!evaluar('#777777', '#ffffff').aaNormal && evaluar('#777777', '#ffffff').aaGrande);
assert(evaluar('#595959', '#ffffff').aaNormal);
assert.strictEqual(razon('#fff', '#000'), razon('#000', '#fff'));
assert.strictEqual(hexARgb('#zzz'), null);

// SUS: todo neutro (3) da 50; el mejor caso da 100; el peor, 0
assert.strictEqual(puntajeSus(Array(10).fill(3)), 50);
assert.strictEqual(puntajeSus([5, 1, 5, 1, 5, 1, 5, 1, 5, 1]), 100);
assert.strictEqual(puntajeSus([1, 5, 1, 5, 1, 5, 1, 5, 1, 5]), 0);
assert.strictEqual(puntajeSus([3, 3]), null);
assert.strictEqual(interpretarSus(70).adjetivo, 'aceptable (OK)');
assert(interpretarSus(70).sobrePromedio && !interpretarSus(60).sobrePromedio);
assert.deepStrictEqual(metricasTarea([{ exito: true, segundos: 30 }, { exito: true, segundos: 50, errores: 1 }, { exito: false, segundos: 90, errores: 2 }]), { efectividad: 2 / 3, eficiencia: 40, errores: 3 });
// Cinco usuarios encuentran cerca del 85 % de los problemas
assert(cerca(problemasEncontrados(5), 0.8436, 0.001));
assert(problemasEncontrados(15) > 0.99);

// Opciones de encuesta: el ejemplo malo del material (1–2 / 2–4 / 4–6, sin "o más") y su corrección
const mala = revisarOpciones([{ desde: 1, hasta: 2.0001 }, { desde: 2, hasta: 4.0001 }, { desde: 4, hasta: 6 }]);
assert(mala.solapes.length === 2 && mala.huecos.length === 1 && !mala.abierta);
assert(revisarOpciones([{ desde: 0, hasta: 2 }, { desde: 2, hasta: 4 }, { desde: 4, hasta: 6 }, { desde: 6, hasta: null }]).ok);
assert.deepStrictEqual(revisarOpciones([{ desde: 0, hasta: 2 }, { desde: 3, hasta: null }]).huecos, [[2, 3]]);

// Saturación del ejemplo: a partir de la entrevista 6 no hay temas nuevos
const curva = curvaSaturacion(ENTREVISTAS_EJEMPLO);
assert.deepStrictEqual(curva.map((c) => c.nuevos), [3, 2, 1, 2, 0, 0, 0, 0]);
assert.strictEqual(puntoDeSaturacion(curva, 2), 5);

// Matriz de ideación: la idea ganadora del TP 1 cae en el cuadrante 1 con 14 puntos
assert.strictEqual(puntaje(IDEAS_LUMEN[0]), 14);
assert.strictEqual(cuadrante(5, 4), 1);
assert.strictEqual(cuadrante(3, 3), 4, 'un 3 es neutro: no alcanza para “muy”');
assert.strictEqual(cuadrante(5, 2), 2);
assert.strictEqual(cuadrante(2, 5), 3);
assert.strictEqual(cuadrante(2, 2), 4);

// Benchmarking del TP 2: con pesos iguales, ecoATM y Apple Trade In encabezan; Blancco se destaca en confianza
const rank = ponderar(BENCH_LUMEN, CRITERIOS, [1, 1, 1, 1, 1, 1]);
assert.strictEqual(rank[0].nombre, 'Apple Trade In');
assert.strictEqual(rank.find((r) => r.nombre === 'Blancco').fortaleza, 'Confianza y trazabilidad');
assert.strictEqual(ponderar(BENCH_LUMEN, CRITERIOS, [0, 0, 0, 0, 0, 1])[0].nombre, 'Blancco');

// Card sorting del TP 3: 1-2 y 4-5 siempre juntas (100 %), 6-7 en 5 de 7; la tarjeta 3 es la más dispersa
const m = similitud(SORTEO_LUMEN, 7);
assert(cerca(m[0][1], 1) && cerca(m[3][4], 1) && cerca(m[5][6], 5 / 7));
assert(Math.max(...m[2].filter((_, j) => j !== 2)) < 0.5, 'la tarjeta 3 no tiene una compañera mayoritaria');
assert.deepStrictEqual(grupos(m, 0.7), [[1, 2], [3], [4, 5], [6, 7]]);

// Wireflow: de la lista a la descarga del comprobante hay 2 toques
assert.deepStrictEqual(caminoMasCorto(PANTALLAS, 'lista', 'descargado'), ['lista', 'verificado', 'descargado']);
assert.strictEqual(caminoMasCorto(PANTALLAS, 'pendiente', 'descargado').length, 4);
Object.values(PANTALLAS).forEach((p) => p.acciones.forEach(([, d]) => assert(PANTALLAS[d], `destino inexistente ${d}`)));

// Journey: los valles son los puntos de dolor
assert.deepStrictEqual(puntosDeDolor(JOURNEY_JULIAN), ['Busca dónde llevarlos', 'Evalúa la opción', 'Piensa en sus datos', 'Decide']);
assert.strictEqual(momentoDeLaVerdad(JOURNEY_JULIAN).etapa, 'Evalúa la opción');

console.log('motores OK');
