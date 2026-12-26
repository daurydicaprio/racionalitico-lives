# NOTAS — deck 008

## Qué es este deck

Segunda parte del deck 001. Pregunta central: **¿ha mejorado el sector eléctrico
dominicano entre 2020 y 2026 o todo sigue mal?** El foco no es repetir el
diagnóstico del 001, sino mirar el período, separar avance de promesa y explicar
por qué el sol, la geografía y la tarifa no se resuelven con una sola respuesta.

## Estado actual

- **Maqueta, no presentación.** El `deck.json` es un esqueleto con la apertura
  fija y láminas de trabajo. **No se ha generado el HTML.**
- Los datos recibidos están guardados en `data/investigacion-inicial.md`.
- Las fuentes con URL comprobada están en `data/fuentes-iniciales.md`.
- La estructura narrativa y las láminas del 001 candidatas están en
  `data/maqueta.md`.
- El deck está en `draft`; no aparece en el home ni se publica.

## Advertencia editorial

El material recibido es una **síntesis de trabajo**, no una fuente primaria.
Muchas cifras son plausibles pero no están verificadas. No se usan en láminas
hasta confirmarlas con MEM, CNE, Organismo Coordinador, BCRD, SIE, EDE, CEPM o
la fuente oficial correspondiente.

Casos que requieren cuidado especial:

- **Capacidad vs generación:** 38.5 % de capacidad limpia no es 38.5 % de
  generación limpia.
- **Pico de demanda:** el material usa 4,300 MW; el MEM reporta 4,077.97 MW
  como máximo histórico. Verificar fecha y definición.
- **Inversión:** US$3,000M en renovables no es lo mismo que US$11,360M del
  sector total.
- **Almacenamiento:** 200 MW de baterías no equivalen a 36,000 MWh de respaldo
  nocturno.
- **Impuesto del 25 %:** no está identificado. No afirmar nada hasta saber qué
  grava y con qué base legal.

## Láminas del 001 que se pueden reutilizar

Núcleo probable: **21** (matriz 2019 vs 2026), **22** (más capacidad, más
renovables y más subsidio), **27** (Punta Cana/CEPM), **28** (la luz en la
región) y **34** (pérdidas 2026 vs 2020). También se evalúan **14**, **15**,
**17**, **18**, **25**, **29**, **39** y **44**. La lista completa y el uso
propuesto están en `data/maqueta.md`.

Regla: una lámina del 001 se reutiliza solo si su dato sigue vigente; se
actualiza el corte, la fuente y el footnote.

## Decisiones pendientes

1. Cerrar la tesis: ¿“mejoró”, “mejoró pero no alcanza” o “depende de qué se
   mida”?
2. Definir público y duración.
3. Identificar el impuesto del 25 %.
4. Verificar matriz renovable, inversión, demanda y tarifas con fuentes
   primarias.
5. Decidir si la comparación regional usa tarifa, participación renovable o
   ambas.
6. Elegir el cierre: CEPM como modelo, como excepción o como espejo de la
   brecha tarifaria.

## Próximo paso

Cuando se decida construir el deck:

1. Confirmar la tesis y el público.
2. Verificar las cifras núcleo y pasarlas a `deck.json → sources`.
3. Adaptar las láminas del 001 seleccionadas.
4. Escribir el resto de las láminas y construir con
   `npm run deck:build -- 008`.
5. Ejecutar `npm run sources:audit -- 008`, `npm run deck:check -- 008`,
   `npm run title:audit -- --only 008` y `npm run legibility:audit -- 008`.
