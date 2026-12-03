# Títulos llanos — referencia rápida

La guía completa vive en `docs/titulos.md`. Esta referencia es la que usa el
pipeline y la que debe consultar el agente antes de escribir un titular.

## Reglas duras

1. Una idea por titular. Ideal ≤ 60 caracteres; máximo duro 75.
2. Sin dos puntos. Nada de “Esto: lo otro”.
3. Sin doble pregunta. Una sola interrogante por lámina.
4. Sujeto concreto + verbo + consecuencia.
5. Sin siglas sin glosar; se explican en la bajada o en el glosario.
6. Sin adjetivos vacíos (“increíble”, “brutal”, “verdadero”).
7. Sin clickbait (“el verdadero”, “la trampa”, “lo que nadie te dice”).
8. Sentence case; las siglas se quedan en mayúscula. Portada y tesis pueden
   usar mayúsculas de display.
9. La bajada no repite el titular; aporta unidad, corte o advertencia.
10. El `title` interno también se escribe llano: es el tooltip del dot y aparece
    en `guion.md`.

## Fórmulas

- `[Sujeto] + [verbo] + [consecuencia]`
  - “La fuerza letal no reduce el crimen.”
  - “La gasolina sube por el refino, no por el crudo.”
- `[Cifra] + [qué significa]`
  - “6,340 muertes en 27 años.”
- `[Decisión] + [efecto]`
  - “Amortiguar el precio cuesta más que focalizar.”

## Auditoría

```bash
npm run title:audit
npm run title:audit -- --strict
npm run title:audit -- --only 005
```

El auditor marca longitud, dos puntos, doble pregunta, mayúsculas completas,
clickbait, títulos repetidos y bajadas de más de 140 caracteres. No sustituye
la lectura humana.
