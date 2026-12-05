# Voz y títulos llanos

## Principio

Un titular no es un adorno: es la idea que el público debe poder repetir al día
siguiente. Si necesita explicación, no es titular. Si suena a titular de prensa
o a hilo de redes, sobra.

## Reglas duras

1. **Una idea por titular.** Ideal ≤ 60 caracteres; máximo duro 75.
2. **Sin dos puntos.** Nada de “Esto: lo otro”.
3. **Sin doble pregunta.** Una sola interrogante por lámina, y solo si la
   respuesta está en los datos.
4. **Sujeto concreto + verbo + consecuencia.**
5. **Sin jerga ni siglas sin glosar.** Si aparece una sigla, se explica en la
   bajada o en el glosario.
6. **Sin adjetivos vacíos.** “Increíble”, “brutal”, “escandaloso”, “verdadero”
   no son datos.
7. **Sin clickbait.** Prohibido “el verdadero”, “la trampa”, “lo que nadie te
   dice”, “esto es lo que pasa”.
8. **Sin mayúsculas de énfasis.** Sentence case. Las siglas se quedan en
   mayúscula. Excepción: portada y tesis (`cover`, `thesis`) pueden usar
   mayúsculas como recurso de display; el resto de láminas, no.
9. **La bajada no repite el titular.** Aporta unidad, corte o advertencia.
10. **El `title` interno también se escribe llano.** Es el tooltip del dot y
    aparece en `guion.md`.
11. **Sin punto final.** El titular no cierra con punto. Los puntos internos
    que separan dos oraciones se conservan si son necesarios; el último, no.

## Fórmulas útiles

- `[Sujeto] + [verbo] + [consecuencia]`
  - “La fuerza letal no reduce el crimen.”
  - “La gasolina sube por el refino, no por el crudo.”
- `[Cifra] + [qué significa]`
  - “6,340 muertes en 27 años.”
- `[Decisión] + [efecto]`
  - “Amortiguar el precio cuesta más que focalizar.”

## Antes y después

| Antes | Después |
|---|---|
| “El crudo no explica todo: la prima de refino se disparó” | “La gasolina sube por el refino, no por el crudo” |
| “¿Quién tiene la culpa? ¿El estudiante o el profesor?” | “La culpa no es solo del profesor” |
| “¿Matar sin métodos legales sirve para algo?” | “La fuerza letal no reduce el crimen” |
| “La posverdad no miente: te enseña lo que ya crees verdad” | “La posverdad refuerza lo que ya crees” |
| “El costo de oportunidad del subsidio de 2026: alcanza para una sola de estas tres obras” | “El subsidio de 2026 alcanza para una sola obra” |

## Auditoría

```bash
npm run title:audit
npm run title:audit -- --strict
npm run title:audit -- --only 005
```

El auditor lee el `<h2>` **visible** de cada `<section class="slide">` con un
parser que respeta comillas (por eso no pierde `data-key=">"`). No audita
`data-title`, que es una etiqueta interna, salvo que no exista `<h2>`. Marca
longitud, dos puntos, doble pregunta, mayúsculas completas, clickbait, títulos
repetidos y bajadas de más de 140 caracteres. `--strict` falla el comando si
hay cualquier hallazgo. No sustituye la lectura humana: la pasada final se hace
contigo, deck por deck.
