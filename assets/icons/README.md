# Iconos

Biblioteca de iconos de línea para las láminas: **24×24**, trazo **1.75**,
`currentColor`, sin relleno salvo puntos explícitos. Se leen a 20 px y heredan
el color del texto, así que funcionan en dark y light sin variantes.

- **30 iconos** en tres categorías: comida (10), energía (10) y economía (10).
- Manifiesto: `icons.json`.
- Preview navegable: abre `preview.html` en el navegador.
- Sprite generado: `sprite.svg`; no se edita a mano.

## Estructura

```
assets/icons/
  icons.json          # manifiesto: categorías, nombres, etiquetas y archivos
  sprite.svg          # generado: <symbol id="i-<nombre>"> para usar en decks
  preview.html        # generado: catálogo con búsqueda, tamaño y tema
  comida/             # manzana, pera, mango, aguacate, plátano, naranja,
                      # maíz, arroz, pescado, huevo
  energia/            # rayo, torre, panel-solar, aerogenerador, medidor,
                      # enchufe, bateria, barril, sol, bombilla
  economia/           # moneda, billete, factura, barras, tendencia,
                      # billetera, carrito, banco, porcentaje, balanza
```

## Uso en un deck

1. Pega el sprite una vez dentro del `<body>`, antes de las láminas:

   ```bash
   npm run icons:build -- --inline
   ```

   El resultado es un `<svg>` oculto con un `<symbol>` por icono. No ocupa
   espacio ni pide red; el deck sigue siendo un solo archivo offline.

2. Usa el icono con `currentColor`:

   ```html
   <svg class="icon" width="20" height="20" aria-hidden="true">
     <use href="#i-rayo"/>
   </svg>
   ```

3. CSS mínimo (ya vive en el shell del deck):

   ```css
   .icon {
     fill: none;
     stroke: currentColor;
     stroke-width: 1.75;
     stroke-linecap: round;
     stroke-linejoin: round;
     vertical-align: -0.15em;
   }
   ```

   Para acento, cambia el color del contenedor, no el SVG:
   `<span style="color: var(--accent-text)">…</span>`.

## Reglas

- **Un icono no es una ilustración.** A 20 px debe leerse; si necesita detalle,
  no va. Los iconos acompañan una etiqueta o un dato, no la sustituyen.
- **Trazo 1.75, grid 24.** No mezcles rellenos, sombras ni degradados.
- **Solo `currentColor`.** Nada de hex, `rgb()` ni `var(--…)` dentro del SVG:
  el color se hereda del contexto.
- **Sin texto dentro del SVG.** El nombre va en el HTML o en `aria-label`.
- **Decorativo por defecto:** `aria-hidden="true"` si la etiqueta ya está al
  lado. Si el icono comunica solo, añade `role="img"` y `<title>`.
- **Máximo un icono por idea.** No conviertas una lámina en una fila de
  pictogramas.
- **No dupliques el path.** Usa el sprite y `<use>`; si un icono se repite en
  dos decks, ya está aquí.

## Añadir o cambiar un icono

1. Crea `assets/icons/<categoría>/<nombre>.svg` con `viewBox="0 0 24 24"`,
   `fill="none"`, `stroke="currentColor"` y trazo 1.75.
2. Añádelo a `icons.json` con `name`, `label`, `file` y `tags`.
3. Ejecuta `npm run icons:build`.
4. Revisa `preview.html` en dark, light y a 20 px.
5. Si el icono se usa en un deck, actualiza el sprite embebido y el HTML.

El build valida que el archivo exista, que el `viewBox` sea 24×24, que no haya
colores literales, scripts, estilos ni referencias externas.

## Comandos

```bash
npm run icons:build              # valida y regenera sprite.svg + preview.html
npm run icons:build -- --check   # solo valida
npm run icons:build -- --inline  # imprime el sprite para pegar en un deck
npm run icons:build -- --json    # resumen del manifiesto
```

## Criterio de estilo

Los iconos son **de línea, geométricos y con remates redondos**, para convivir
con la tipografía y los gráficos SVG del sistema. No son emoji, no son
ilustraciones y no compiten con el titular. La comida usa formas cerradas y
reconocibles; la energía, objetos del sistema eléctrico; la economía, símbolos
de dinero, precio y decisión.
