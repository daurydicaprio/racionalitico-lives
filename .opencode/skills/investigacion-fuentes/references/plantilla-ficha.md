# Plantilla de ficha de fuente

Copia esta ficha por cada dato verificado. Si el dato es derivado, incluye la
fórmula y el redondeo final. Si hay conflicto, anota ambas cifras.

```md
### [Tema] — [dato]

- **Afirmación:** qué se va a decir en la lámina, en una frase.
- **Valor:** cifra exacta (sin redondear) y cifra publicada.
- **Unidad:** GWh / MWh / MW / US$ / RD$ / ¢/kWh / % / veces.
- **Período:** año completo, ene–ago, ene–sep, etc.
- **Corte:** fecha de corte del informe o de la serie.
- **Fuente:** [Nivel A/B] Organismo, *Título*, fecha, página/tabla.
- **URL:** enlace directo al PDF o a la publicación.
- **Acceso:** AAAA-MM-DD.
- **Cálculo:** fórmula y sustitución, si es derivado.
- **Contraste:** segunda fuente o verificación aritmética.
- **Confianza:** Alta / Media / Baja — razón.
- **Nota:** caveats, revisiones, conflictos, cambios de metodología.
```

## Ejemplo

```md
### Pérdidas MEM 2026 — energía comprada no facturada

- **Afirmación:** “Sobre cada kWh comprado, 40.2% no se factura.”
- **Valor:** 40.2%.
- **Unidad:** % de la energía comprada en el MEM.
- **Período:** ene–ago 2026.
- **Corte:** agosto 2026.
- **Fuente:** Nivel A — MEM, *Informe de Desempeño del Sector Eléctrico —
  agosto 2026*, tabla de pérdidas.
- **URL:** https://mem.gob.do/…
- **Acceso:** 2026-11-28.
- **Cálculo:** dato publicado; no derivado.
- **Contraste:** coherencia con compras y energía facturada del mismo informe.
- **Confianza:** Alta — fuente primaria y serie consistente.
- **Nota:** no confundir con pérdida total (43.9%, 100% − CRI).
```

## Reglas de la ficha

- Una ficha = un dato. No mezcles varios indicadores.
- La URL debe abrir el documento, no la portada del portal.
- Si el PDF no tiene URL estable, guarda una copia local y anota la ruta.
- Si la cifra es una proyección, dilo en **Valor** y en **Nota**.
- Si la fuente es prensa, explica por qué no hay fuente A/B.
- Si dos fuentes oficiales difieren, agrega una sección **Conflicto** con ambas
  y la decisión del deck.
