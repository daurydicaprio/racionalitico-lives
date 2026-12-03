# Assets de marca

Coloca aquí el logo real cuando esté listo. El deck sigue siendo un solo
archivo: estos assets se embeben (SVG inline o base64) al integrarlos.

## Archivos esperados

| Archivo | Uso | Formato | Tamaño |
|---|---|---|---|
| `logo-mark.svg` | Símbolo cuadrado (topbar y cierre) | SVG, fondo transparente | 1:1, mínimo 64×64 |
| `logo-wordmark.svg` | Logotipo completo con texto | SVG | horizontal |
| `favicon.svg` | Pestaña del navegador | SVG | 32×32 |
| `logo-light.svg` | Variante para tema claro (si aplica) | SVG | — |

## Reglas

- Preferir SVG. Si es PNG, mínimo 1024 px de ancho y fondo transparente.
- El símbolo debe leerse a 20×20 px (topbar).
- Área de respeto: ≥ 25% del ancho del símbolo.
- No incluir sombras ni degradados que dependan del fondo.
- Si el rojo de marca no contrasta en light, incluir variante monocroma.

## Puntos de integración en el deck

- Topbar: `.brand-lockup` (20×20 + wordmark).
- Cierre: `#brandLogoSlot` (72×72).
- Favicon: `<link rel="icon">` en `<head>`.
