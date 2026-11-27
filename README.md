# Prototipando Ando

Guía de estudio de **Diseño UX para Productos Digitales** (electiva de 3.er año, UTN-FRT; Esp. Prof. Ing. Analía Barrionuevo): https://franco704.github.io/prototipando-ando/

La materia no tiene parciales: se aprueba con 5 TP y el Proyecto Integrador. Por eso la guía se ordena por las **3 fases** de la cursada:

- **Fase I, Fundamentos** (unidades 1 a 4): UX y UI, roles, Morville, usabilidad, diseño de interacción y DCU; Design Thinking, POV, Matriz de Ideación, Design Sprint y Lean UX; UX Research, entrevistas en profundidad y encuestas; benchmarking, mapa de afinidad, mapa de empatía y personas; customer journey map.
- **Fase II, Creación** (unidades 5 y 6): usuarios y negocio, POV, storyboard, ideación y MVP; arquitectura de la información, card sorting, task flow, user flow y wireflow; wireframes y prototipos.
- **Fase III, Validación** (unidades 6 y 7): heurísticas de Nielsen, test de usabilidad y SUS; accesibilidad WCAG 2.1 AA; diseño ético e inclusivo y el pitch.
- **21 lecciones** con **119 preguntas**, cuestionario por módulo, simulacro por fase, repaso de las falladas y un **repaso integrador** (29 preguntas y 2 casos).
- **30 laboratorios** (`#/laboratorios`): panal de Morville, las hornallas de Norman (mapeo), revisor de POV, Matriz de Ideación, benchmarking ponderado, mapa de afinidad con notas, ficha de persona, opciones de encuesta exhaustivas y excluyentes, curva de saturación, journey map con curva emocional, matriz de similitud de un card sorting, wireflow navegable, cuestionario SUS, la curva de los cinco usuarios, contraste WCAG, el análisis de los casos de MVP de la cátedra, y ejercicios de clasificación.
- **TP resueltos** (`#/tps`): los TP 1 a 4 con el **caso LUMEN**, el proyecto del grupo de Daniel Escalante (3K5), con las personas entrevistadas anonimizadas. Las consignas de los TP 3 y 4 se reconstruyeron a partir de la resolución.
- **Defensas modelo** (`#/parciales`): las preguntas típicas del coloquio de cada TP y del Proyecto Integrador, respondidas.
- **Proyecto Integrador** (`#/proyecto`): los hitos de las semanas 8, 12 y 15, tildables.
- **Fichas** (`#/fichas`): 51 tarjetas que se dan vuelta.

Las unidades 4, 6 (evaluación y accesibilidad) y 7 todavía no tienen material de lectura en la carpeta de la cursada: esas lecciones siguen la bibliografía de referencia (Nielsen Norman Group, W3C, Brooke, Brignull) y lo avisan al comienzo.

No necesita instalación ni compilación: HTML, CSS y JavaScript con módulos ES. Como los navegadores no cargan módulos desde `file://`, levantá un servidor estático en la carpeta (`python3 -m http.server`) y abrí `http://localhost:8000`. El progreso se guarda en el navegador de cada persona (claves `ux-*`).

Pruebas: `npm test` (Node 22 o superior). Prueban los motores de los laboratorios con valores conocidos (contraste WCAG, SUS, la curva de Nielsen y Landauer, los datos del caso LUMEN), validan todo el contenido, verifican que no aparezcan los nombres reales de los entrevistados y que **los colores de la propia guía cumplan el contraste AA** en los dos temas.

## Agradecimientos

A **Daniel Escalante** (3K5), que compartió el material de la cursada: las clases y los materiales de lectura de la cátedra, las consignas y las actividades, y los trabajos prácticos de su grupo, el proyecto LUMEN, que la guía usa como caso resuelto.

## Cómo está organizado

El código cuenta de qué trata la materia (arquitectura *screaming*) y la interfaz sigue *atomic design*:

```
index.html                armazón: barra, índice, dock inferior en móvil
src/main.js               raíz de composición: rutas por hash y vistas
src/temario/              lecciones por fase (fundamentos/, creacion/, validacion/), catálogo e índice
src/investigacion/        benchmarking ponderado, opciones de encuesta y saturación
src/ideacion/             Matriz de Ideación
src/recorridos/           customer journey map
src/arquitectura/         card sorting (matriz de similitud) y wireflow
src/evaluacion/           SUS, métricas de usabilidad y la curva de los cinco usuarios
src/accesibilidad/        contraste WCAG
src/laboratorios/         la interfaz de cada laboratorio
src/examenes/             defensas modelo y repaso integrador
src/trabajos-practicos/   los TP resueltos y el Proyecto Integrador
src/estudio/              progreso, preguntas, fichas y otras guías
src/vistas/               páginas
src/interfaz/             atomos/ (íconos, glifos), moleculas/ (redacción), organismos/ (armazón)
styles/                   1-tokens → 2-base → 3-atomos → 4-moleculas → 5-organismos → 6-laboratorios → 7-plantillas
```

El diseño es *mobile-first*: en el celular todo se alcanza desde el dock (Inicio, Índice, Labs, Proyecto, Repasar) y el cajón; desde 1024 px el índice queda fijo y desde 1280 px aparece el riel con las secciones de la lección. La identidad toma el **lienzo de una herramienta de diseño**: grilla de puntos, wireframes en grises, el azul de la selección y el magenta de las *redlines*, las anotaciones de especificación que numeran lo que hay que mirar. La tipografía es **Atkinson Hyperlegible**, diseñada por el Braille Institute para la legibilidad.
