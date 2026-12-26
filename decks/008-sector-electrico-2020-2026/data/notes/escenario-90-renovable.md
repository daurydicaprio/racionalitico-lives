# Nota de cálculo — escenario 90 % renovable

> **Estado:** estimación de orden de magnitud recibida el 12 dic 2026. No es un
> dato oficial ni una proyección validada. Sirve para dimensionar la discusión,
> no para afirmar un costo exacto.

## 1. Supuestos

| Supuesto | Valor | Fuente / estado |
|---|---:|---|
| Demanda máxima actual | ~4,300 MW | Material recibido; MEM reporta 4,077.97 MW. Verificar. |
| Demanda máxima 2030 | ~5,070 MW | Proyección del material; verificar CNE/PEN. |
| Demanda máxima 2035 | ~6,000 MW | Proyección del material; verificar. |
| Generación anual 2026 | ~22,000 GWh | Enero 2026: 1,797 GWh; crecimiento ~5 %/año. |
| Generación objetivo 90 % | ~27,000 GWh/año | 90 % de ~30,000 GWh/año. |
| Generación renovable existente | ~6,000 GWh/año | Incluye hidro, biomasa, eólica, solar y distribuida. |
| Generación adicional necesaria | ~21,000 GWh/año | 27,000 − 6,000. |
| Factor solar | 21–22 % | 1 MW solar ≈ 1.85–1.93 GWh/año. |
| Capacidad solar nueva | ~10,000 MW | 21,000 / 1.88 ≈ 11,170 MW; se redondea a 10,000 MW + 1,500 MW eólicos. |
| Capacidad eólica nueva | ~1,500 MW | Apoyo nocturno/tarde. |
| Baterías | ~36,000 MWh | 4,500 MW × 8 h. |
| Costo solar | US$0.75–0.90M/MW | Benchmark 2026; verificar IRENA. |
| Costo eólico | US$1.3–1.5M/MW | Benchmark 2026; verificar. |
| Costo BESS | US$250–320k/MWh | Benchmark 2026; verificar. |
| Red y estabilidad | US$2,500–3,500M | Subestaciones, líneas y condensadores. |

## 2. Cálculo

### Capacidad solar

```text
21,000 GWh/año ÷ 1.88 GWh/año por MW ≈ 11,170 MW
```

El material redondea a **10,000 MW solares + 1,500 MW eólicos** para compensar
la producción eólica y mantener el orden de magnitud.

### Costo por componente

```text
Solar:   10,000 MW × US$0.75–0.90M/MW = US$7,500–9,000M
Eólica:   1,500 MW × US$1.30–1.50M/MW = US$1,950–2,250M
BESS:    36,000 MWh × US$250–320k/MWh = US$9,000–11,500M
Red:                                   US$2,500–3,500M
Total:                                 US$20,950–26,250M
```

### Ritmo anual

```text
10 años: US$20,950–26,250M ÷ 10 = US$2,095–2,625M/año
 7 años: US$20,950–26,250M ÷ 7  = US$2,993–3,750M/año
```

El material redondea a **US$2,100–2,625M/año** en 10 años y
**US$3,000–3,750M/año** en 7 años.

## 3. Comparación con el ritmo actual

- Ritmo actual del sector: ~US$900–1,300M/año.
- Para 10 años: habría que duplicar el ritmo.
- Para 7 años: habría que triplicarlo.
- Meta oficial citada: 30–35 % renovable hacia 2030, no 90 %.

## 4. Advertencias

1. **No es un plan.** Es un ejercicio de capex con supuestos redondeados.
2. **Falta el costo de operación, mantenimiento, financiamiento y terreno.**
3. **La red no es un accesorio:** sin transmisión e inercia, 90 % de inversores
   puede desestabilizar el sistema.
4. **El almacenamiento de 8 horas es un supuesto:** hay que modelar demanda
   nocturna, horas pico, reserva y degradación.
5. **El uso de suelo es material:** 10,000 MW solares requieren 15,000–20,000
   hectáreas planas cerca de líneas de alta tensión, según el material.
6. **Los costos cambian:** actualizar con IRENA 2026 y cotizaciones reales.
7. **La comparación con Uruguay no es directa:** Uruguay tiene interconexión
   regional y presas antiguas como respaldo.

## 5. Fuentes de referencia

- CNE, *Demanda eléctrica del país se duplicaría hacia 2038*.
- CNE, *Inversiones en sector energético sobrepasarán los US$1,300 millones*.
- pv magazine / IRENA, costos solar y almacenamiento 2026.
- Kinpower, costos de solar y baterías 2026.
- MEM, demanda máxima histórica.

Todas están en `data/fuentes-iniciales.md`. Ninguna respalda todavía el cálculo
completo; es una libreta de trabajo.
