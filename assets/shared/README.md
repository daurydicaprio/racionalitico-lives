# Assets compartidos

Mapas, iconos y figuras reutilizables que no son marca.

- Los assets de varios decks viven aquí. Los de un solo deck, en
  `decks/00X-<slug>/assets/`.
- `map-la-espanola.svg` — **base limpia** de La Española (640×360): Haití + RD
  y etiquetas, sin flechas. Es el mapa que se reutiliza por defecto.
- `map-la-espanola-choques.svg` — **capa opcional** con las 4 flechas de choques
  externos y sus etiquetas. Solo se usa cuando las flechas explican el
  argumento: hoy, 001 lámina 12. En 004 lámina 17 va solo la base.
- Ambos SVG usan tokens con fallback y se copian dentro de la lámina; el deck
  sigue siendo un solo archivo offline.
- **Deuda conocida (dic 2026):** la geometría del mapa es simplificada y
  necesita corrección (Samaná, punta este, costas). Ver `plan.md`, Fase 9.
