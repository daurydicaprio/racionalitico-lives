# Maqueta narrativa — deck 008

> **Estado:** estructura de trabajo, sin láminas construidas. El HTML no se ha
> generado. Esta maqueta sirve para decidir el orden, el argumento y qué láminas
> del deck 001 se reutilizan.

## 1. Tesis provisional

El sector eléctrico dominicano **mejoró en capacidad renovable, inversión
privada y almacenamiento entre 2020 y 2026**, pero esa mejora no equivale a
electricidad firme y barata. La pregunta no es “¿hay más sol?” sino “¿cuánto
cuesta convertir ese sol en electricidad disponible a las 8 de la noche?”.

La narrativa debe evitar dos trampas:

- **“Todo está mal”**: ignora la inversión, la capacidad instalada y los
  avances de CEPM.
- **“Todo está resuelto”**: ignora almacenamiento, red, gas, pérdidas,
  subsidio y costo de ser isla.

## 2. Secuencia propuesta

| # | Bloque | Lámina de trabajo | Pregunta que responde |
|---:|---|---|---|
| 1–7 | Apertura fija | Portada, tesis, método, verdad, Toy' Jalto, mentira colectiva, posverdad | Encuadre editorial. |
| 8 | Punto de partida | Qué recibió el gobierno en 2020 | ¿De dónde se partía? |
| 9 | Lo que cambió | Capacidad renovable 2020 vs 2026 | ¿Cuánto creció? |
| 10 | El sol | Solar, techos y generación distribuida | ¿Quién tiró del cambio? |
| 11 | La noche | Pico 7–11 p. m. y primeras baterías | ¿Por qué el sol no basta? |
| 12 | La inversión | US$3,000M renovables y US$11,360M total | ¿Cuánto dinero entró? |
| 13 | Público y privado | >95 % privado; EGEHID, ETED y subsidio | ¿Quién puso el dinero? |
| 14 | La comparación | Costa Rica, Paraguay y Uruguay | ¿Podemos compararnos? |
| 15 | La geografía | Ríos cortos, isla, sin interconexión | ¿Por qué no copiamos su modelo? |
| 16 | El costo | Solar + baterías + red; escenario 90 % | ¿Cuánto costaría el salto? |
| 17 | El gas | Respaldo firme y contratos largos | ¿Por qué no solo renovables? |
| 18 | CEPM | Prepago, red inteligente, tarifa real | ¿Por qué allí no se va la luz? |
| 19 | EDEESTE | Frontera, pérdidas y subsidio | ¿Qué pasa del otro lado? |
| 20 | Nueva York–Nueva Jersey | Vivir en Higüey, trabajar en Punta Cana | ¿Qué revela ese commuting? |
| 21 | El impuesto | El 25 % que falta explicar | ¿Qué grava y por qué? |
| 22 | Balance | Lo que mejoró y lo que falta | ¿Todo está mal? |
| 23 | Cierre | Piensa, verifica, decide | ¿Qué debe quedar? |
| 24 | Fuentes | Archivo público | ¿Dónde se verifica? |

La numeración es provisional. Al construir, se ajusta a los actos y a las
láminas del 001 que se reutilicen.

## 3. Láminas del 001 candidatas

| 001 | Título | Uso propuesto | Tipo de adaptación |
|---:|---|---|---|
| 14 | Dilema 2020 | Foto del punto de partida | Reutilizar con corte 2020. |
| 15 | 2019 vs 2020 | Comparación base | Reutilizar si aporta al arranque. |
| 17 | Isla y Choques | Sistema aislado y vulnerabilidad | Reutilizar; añadir interconexión. |
| 18 | Punta Catalina, 752 MW y costo | Inversión pública y contrato | Reutilizar como caso de costo. |
| 21 | Matriz 2019 vs 2026 | Capacidad por fuente | **Núcleo del deck**; actualizar a 2020 vs 2026. |
| 22 | Más capacidad, más renovables y más subsidio | Capacidad, renovables y costo fiscal | **Núcleo**; separar capacidad de generación. |
| 25 | Origen del Precio kWh | Formación del precio | Reutilizar para explicar tarifa. |
| 27 | ¿Y si yo viviera en Punta Cana, R.D.? | CEPM vs EDEESTE | **Núcleo**; adaptar a la comparación. |
| 28 | La luz en la región | Tarifas comparadas | Reutilizar; actualizar países y fuentes. |
| 29 | Pérdidas y apagones | Calidad y pérdidas | Reutilizar; separar EDE y CEPM. |
| 34 | Pérdidas 2026 vs 2020 | Mejora de pérdidas | Reutilizar como evidencia de avance. |
| 39 | Subsidios vs PIB | Costo fiscal | Reutilizar para el balance. |
| 42 | Metro vs 1 Año | Costo de oportunidad | Opcional; puede sobrar. |
| 44 | Las 3 EDE | Distribución estatal | Reutilizar para explicar EDEESTE. |

Regla: una lámina del 001 se reutiliza solo si su dato sigue vigente y su
footnote se actualiza. No se copia la cifra sin revisar el corte.

## 4. Decisiones pendientes

1. **Veredicto:** ¿el deck responde “sí, mejoró”, “mejoró pero no alcanza” o
   “depende de qué se mida”? La tesis debe cerrarse antes de escribir láminas.
2. **Público:** académico, empresarial, político o inversionistas. Cambia el
   nivel de detalle técnico y el tono.
3. **Duración:** 30, 45 o 60 minutos. Define cuántas láminas del 001 se
   reutilizan.
4. **Impuesto del 25 %:** identificarlo antes de dedicarle una lámina.
5. **Comparación regional:** ¿se usan cifras de tarifa, de participación
   renovable o ambas? No mezclar capacidad con generación.
6. **CEPM:** ¿se trata como modelo exitoso, como excepción tarifaria o como
   evidencia de que la calidad depende del pago? La respuesta cambia el cierre.
7. **Datos oficiales:** confirmar matriz, inversión, demanda y tarifas antes de
   construir. La maqueta no se publica con cifras sin verificar.

## 5. Material guardado

- `data/investigacion-inicial.md` — síntesis completa de los datos recibidos,
  con advertencias y cifras en conflicto.
- `data/fuentes-iniciales.md` — fuentes con URL comprobada, fuentes oficiales
  por conseguir y reglas para pasar a `deck.json → sources`.
- `data/README.md` — procedencia y estructura de la carpeta de datos.
- `deck.json` — esqueleto del deck, con la apertura fija y láminas de trabajo.
  **No se ha construido el HTML.**
