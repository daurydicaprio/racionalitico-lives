# Datos — Racionalítico — Combustibles RD (2019–2026)

Guarda aquí los originales que respaldan las cifras: CSV, XLSX, PDF, capturas
de API o notas de cálculo. El deck es autocontenido, pero esta carpeta conserva
la evidencia y permite reconstruir cualquier número.

- Un archivo por fuente cuando sea posible.
- No edites los originales: agrega una nota de transformación.
- Toda cifra publicada debe estar en `FUENTES.md` y, si aplica, aquí.

## Contenido

- `serie-anual-2019-2026.csv` — gasolina regular, WTI, tipo de cambio, spot
  Gulf Coast, costo del producto, participación en el precio final y prima
  refinada.
- `serie-mundial-2017-2026.csv` — WTI, gasolina refinada por barril equivalente,
  prima del producto sobre el crudo y tipo de cambio, 2017–2026.
- `refidomsa-ampliacion.md` — capacidad de Refidomsa, consumo nacional, costo y
  tiempo de una ampliación incremental y de una refinería nueva.
- `serie-mensual-2026.csv` — WTI y gasolina refinada del Golfo, mes a mes,
  enero–octubre 2026; abre la sección «El precio».
- `precios-locales-2026.csv` — precios oficiales de gasolina Premium y Regular
  al inicio de 2026 y en la semana del 28 nov–4 dic.
- `premium-mensual-2026.csv` — serie mensual de Premium usada en la lámina 20:
  cierres reconstruidos de la serie semanal del MICM (lámina 19). El subsidio
  premium se estima con el subsidio regular, la brecha de precio entre octanajes
  y un diferencial impositivo de ~RD$11.3/gal; septiembre y octubre se anclan a
  los apoyos publicados por MICM (RD$45.81 y RD$26.39). Los meses distintos de
  enero y noviembre son derivados, no cortes oficiales publicados; el subsidio
  premium es una estimación propia.
- `obras-equivalentes.csv` — costo de cada obra y veces que el subsidio cabe
  en ella.
- `notas-serie-anual.md` — fórmulas, verificación y límites de ambos cálculos.

- `consumo-mensual-2026.csv` — galones mensuales usados en la lámina 20.
  Enero–octubre son el volumen de hidrocarburos gravados publicado por la DGII
  (archivo *Volumen HID Octubre 2026.xlsx*). Noviembre y diciembre se proyectan
  con la participación de esos meses en 2025 (18.8% del total enero–octubre):
  145.9M y 167.2M. Total 2026: 1,977.9M de galones, de los cuales 1,664.8M son
  observados. La serie no es un promedio diario fijo: varía con la demanda mensual.
  Para reutilizar la tabla en otro deck, ver
  `.opencode/skills/dd-presentation-racionalitico/references/monthly-subsidy.md`.
