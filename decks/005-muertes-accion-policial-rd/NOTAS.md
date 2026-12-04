# Racionalítico — Muertes por acción policial RD (2000–20 nov 2026)

Deck de 31 láminas sobre las muertes registradas en presuntos intercambios de
disparos o por acción policial en República Dominicana. Cubre la serie
2000–2026, el pico de 2026, el perfil y la geografía de los casos, el contexto
de la delincuencia 2016–2026, la comparación regional, los totales por gobierno
y por presidente, los cambios de etiqueta oficial, la auditoría de las cifras,
la evidencia sobre disuasión y el debate sobre la pena de muerte.

- **Hallazgo:** 6,340 muertes acumuladas entre 2000 y el 20 de noviembre de 2026.
- **2026:** 284 muertes al 20 de noviembre; máximo desde 2011, no récord absoluto.
- **Gobiernos:** Fernández I concentra el mayor bloque (1,437); Abinader II ya
  suma 698 en menos de tres años, con 2024–2026 incompleto.
- **Presidentes:** al sumar sus bloques, Leonel Fernández acumula 2,787; Danilo
  Medina, 1,380; Luis Abinader, 1,172; Hipólito Mejía, 1,001. Total: 6,340.
- **Delincuencia:** la serie comparable de homicidios intencionales empieza en
  2018. La tasa cae de 9.9 a 8.7 entre 2018 y 2025 (−12%), con un pico de 12.4
  en 2022; 2026 va en 7.0 anualizada. RD (8.7) queda por debajo de la mediana
  regional (17.6) y es la tasa más baja del Caribe. La lámina 15 compara 13
  países latinoamericanos y añade la población total de cada uno.
- **Matiz:** la baja de homicidios intencionales coincide con más peso de las
  intervenciones legales: 23.0% de los homicidios generales en S1 2026.
- **Advertencia:** el acumulado de 6,074 del brief no se reproduce; la suma año
  por año da 6,340 (diferencia: 266). La cascada de la lámina 23 lo explica.
- **Límite:** la serie cuenta muertes, no califica jurídicamente cada caso como
  ejecución extrajudicial.
- **Evidencia:** la fuerza letal no disuade ni gana confianza; el patrullaje en
  puntos calientes y la disuasión focalizada sí reducen el crimen (lámina 25,
  Mummolo 2018, Igarapé 2018 y NASEM 2018).
- **Pena de muerte:** la Constitución de 2024 la prohíbe (art. 37). La lámina 27
  separa ese hecho de la opinión del autor (“Yo digo”): para delitos sin
  remedio, debería aplicarse solo por ley, con debate y debido proceso, nunca por
  ejecución sumaria.

## Estructura

| Acto | Láminas | Contenido |
|---|---|---|
| Apertura y método | 1–7 | Portada, tesis, método, Toy' Jalto, mentira colectiva, posverdad, cinco series. |
| El hallazgo 2026 | 8–12 | Radiografía, meses, geografía, perfil, brecha de transparencia. |
| La delincuencia en contexto | 13–16 | Tabla 2016–2026, caída comparable, comparación regional, composición de homicidios. |
| El caso y la serie | 17–24 | Panel homicidios vs. acción policial, curva completa, tabla anual, círculos por gobierno, barra por presidente, promedios, cascada del acumulado, timeline. |
| Auditoría, debate y cierre | 25–30 | Evidencia sobre disuasión, límites, pena de muerte, prescripción, cierre. |
| Fuentes | 31 | Ledger completo con corte, unidad, confianza y láminas. |

## Archivos

- `deck.json` — fuente única de verdad: metadatos, fuentes y 31 láminas.
- `racionalitico-muertes-accion-policial-rd.html` — deck generado, offline y
  autocontenido. No editar a mano.
- `guion.md` — guion lámina por lámina generado desde el spec.
- `FUENTES.md` — ledger de fuentes generado desde el spec.
- `AUDITORIA.md` — verificación aritmética, discrepancias, fronteras
  metodológicas y estado de los enlaces.
- `data/processed/serie-2000-2026.csv` — serie anual con tramo, etiqueta y fuente.
- `data/processed/gobiernos-2000-2026.csv` — totales por bloque de gobierno; suma 6,340.
- `data/processed/presidentes-2000-2026.csv` — agrupación por presidente y porcentaje del
  total; suma 6,340.
- `data/processed/poblacion-2024.csv` — población total 2024 de los 13 países de la
  comparación regional (Banco Mundial).
- `data/raw/amnesty-2011.pdf` — informe de Amnistía Internacional (2005–2011).
- `data/raw/one-anuario-2024.pdf` — Anuario de la ONE 2024, Cuadro 4.8.
- `data/raw/constitucion-2024.pdf` — Constitución de 2024, artículo 37.
- `data/raw/cadseci-2025.pdf` — Boletín Estadístico de Seguridad Ciudadana 2025
  (tabla 3 y figura 6).
- `data/raw/cadseci-2026-s1.pdf` — Boletín de Seguridad Ciudadana, enero–junio 2026.

## Comandos

```bash
# Construir HTML + guion + fuentes
node .opencode/skills/dd-presentation-racionalitico/scripts/build-deck.mjs muertes-accion-policial-rd

# Validar estructura
node .opencode/skills/dd-presentation-racionalitico/scripts/check-deck.mjs decks/005-muertes-accion-policial-rd/racionalitico-muertes-accion-policial-rd.html

# QA de overflow + capturas
node .opencode/skills/dd-presentation-racionalitico/scripts/qa-deck.mjs decks/005-muertes-accion-policial-rd/racionalitico-muertes-accion-policial-rd.html --shots 1,7,12,15,16,18,20,21,23,25,30 --sizes 1366x768,1920x1080 --themes light,dark
```

## Reglas del deck

- Apertura fija: portada, tesis, método, Toy' Jalto, mentira colectiva y posverdad.
- Una idea por lámina; sin líneas decorativas ni kickers.
- Cada cifra es rastreable a `FUENTES.md` o a un footnote.
- Los tramos con fuente distinta se separan visualmente; no se suman universos
  incompatibles.
- La serie comparable de delincuencia empieza en 2018; 2016–2017 solo tienen
  homicidios generales y se marcan “—”.
- La opinión se marca como opinión; no se mezcla con la serie de datos.
- El HTML conserva el CSS y el JS del deck canónico.
