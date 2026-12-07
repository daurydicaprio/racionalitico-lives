# Roadmap de Racionalítico

Documento de planificación a futuro. No describe el estado técnico actual ni
reemplaza `plan.md`: registra prioridades, fases y reglas para cuando toque
escalar. El build y los decks siguen como están hoy.

## 1. Estado actual: prioridad inmediata

- Mantener el generador estático actual: `npm run site:build` → `public/`, y
  los decks HTML tal como están.
- No introducir frameworks, CMS, backend ni base de datos mientras no se cierre
  esta fase.
- Prioridad editorial: los **lives de Racionalítico**, bajo la idea «el dato
  vence al relato». Contrastar narrativas con datos y fuentes, y publicar las
  presentaciones.
- El dominio propio es **opcional hoy**. Se puede operar con el subdominio
  actual `https://racionalitico.daurydicaprio.com/` y referir en los lives a la
  descripción del proyecto.
- Cuando se compre el dominio definitivo:
  1. Conectarlo en Cloudflare Pages (**Custom Domain / DNS**).
  2. Actualizar canónicos, `homepage`, README, releases y enlaces internos.
  3. Mantener una redirección desde el subdominio anterior si se quieren
     conservar los enlaces ya compartidos.

## 2. Enfoque editorial y de producto

- Postura racional por encima de etiquetas rígidas de izquierda/derecha.
- Contrastar datos y explicar sesgos, omisiones, populismo o partidismo con
  respeto y evidencia.
- El foco es la afirmación y su sustento, no la descalificación personal.

### Fases previstas

Solo después de consolidar los lives y los decks:

- **a) Artículos y blog editorial.** Texto largo, fichas y análisis con fuentes.
- **b) Medidor de comunicadores y piezas.** Análisis punto por punto y desglose
  por rubros —por ejemplo: sesgado, incompleto, populista, partidista— con un
  promedio y un criterio público y explicable.
- **c) Periódico automatizado con IA.** Conectado al ecosistema del proyecto,
  con revisión y criterios editoriales definidos.

Cada fase necesita su propia definición de alcance, fuentes, metodología y
criterios de calidad antes de implementarse.

## 3. Arquitectura y medición

- Evaluar **Astro** (que ya usa Vite por debajo) para combinar contenido
  estático rápido —artículos, fichas y decks— con islas interactivas donde haga
  falta.
- Evaluar un apartado interactivo o SPA **solo si la complejidad del medidor lo
  exige**. No adoptarlo por defecto.
- Empezar únicamente con el **criterio del autor**.
- Si en el futuro se habilita votación o medición de usuarios:
  - Mantener separados el criterio editorial y la medición de usuarios.
  - Definir metodología, escalas y forma de comunicar los resultados.
  - Evaluar mecanismos antifraude y anti-bots; por ejemplo, autenticación única
    con una cuenta de Google si se requiere un voto por cuenta.
- La decisión de arquitectura se toma con necesidades y métricas reales, no por
  anticipación.

## 4. Regla de ejecución al escalar

Antes de iniciar cualquiera de las fases futuras:

1. Detenerse a investigar las mejores prácticas actuales, las opciones técnicas
   y el mejor camino.
2. Comparar alternativas por coste, mantenimiento, rendimiento y esfuerzo
   editorial.
3. Preguntar y confirmar con el autor los detalles clave, incluido si ya compró
   el dominio definitivo o sigue en el subdominio.
4. No implementar hasta tener una decisión explícita.

## 5. Decisiones pendientes

- [ ] Fecha o criterio para cerrar la fase de lives.
- [ ] Dominio definitivo comprado y conectado.
- [ ] Alcance y metodología del medidor.
- [ ] Stack del blog y del periódico.
- [ ] Política de votación y antifraude, si aplica.

## 6. Fuera de alcance por ahora

- No migrar el sitio ni el build.
- No añadir backend, base de datos ni autenticación.
- No abrir votaciones ni medición de usuarios.
- No automatizar la publicación con IA.
