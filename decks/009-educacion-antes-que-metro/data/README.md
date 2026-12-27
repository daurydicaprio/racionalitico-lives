# Datos — Educación antes que Metro (deck 009)

El deck es autocontenido, pero esta carpeta conserva la evidencia y permite
reconstruir cualquier número.

## Estado

Material de investigación recibido el **26 dic 2026**. La verificación con
fuentes primarias se completó el **27 dic 2026** para las 29 fuentes del deck
(ver `deck.json → sources` y `FUENTES.md`). Las cifras que no pudieron
sostenerse con fuente primaria, corte y perímetro comparable se retiraron y
quedaron documentadas en la lámina «Lo que no se puede afirmar» y en
`MATERIAL-009-2026`.

El deck se construyó como versión `0.2.0` en estado `draft`, sin emitir.

## Contenido

| Archivo | Qué contiene |
|---|---|
| `investigacion-inicial.md` | Dossier recibido el 26 dic 2026; se conserva como antecedente, no como fuente. |
| `processed/comparativa-costa-rica-rd.csv` | Indicadores del deck con estado (`verificado`, `derivado`, `descartado`). |
| `notes/metodologia-pendiente.md` | Decisiones metodológicas, perímetros y cifras retiradas. |
| `fuentes-iniciales.md` | Pista inicial y mapa de fuentes primarias finalmente usadas. |
| `raw/` | Evidencia descargada (PDF, HTML y JSON del Banco Mundial). Ignorada por git; se registra aquí su SHA-256. |

## Decisiones de perímetro

- **Gasto educativo RD:** serie consolidada MINERD + MESCyT / PIB nominal
  (2003–2024) del informe de la SIIE. No se mezcla con la serie «función
  educación» ni con la serie del Banco Mundial. Promedios propios simples:
  1.92 % (2003–2012) y 4.07 % (2013–2024).
- **Gasto educativo CR:** la métrica del PEN («inversión social pública en
  educación») y la del Banco Mundial (`SE.XPD.TOTL.GD.ZS`) son series
  distintas; se presentan por separado y no se comparan directamente.
- **PISA 2025:** CR tomado del MEP; RD del brief país del Banco Mundial. Los
  promedios OCDE y ALC se citan solo cuando la fuente los reporta.
- **Empleo:** CR T3 2026 (INEC) y RD T2 2026 (BCRD); trimestres y encuestas
  distintas, comparación de magnitud.
- **Línea 2C:** RD$29,850 M es costo total de obra; el 9.5 % lo compara con un
  solo año de gasto educativo ejecutado (2024). No es servicio de deuda.
- **Deuda:** no se compara CR–RD en el deck; perímetros distintos. Se remite
  al deck 004.

## Procedencia y evidencia

| Archivo en `raw/` | Qué es | Fuente / ID | URL | Corte | SHA-256 |
|---|---|---|---|---|---|
| `ley66-97-minerd.pdf` | Ley General de Educación 66-97 | LEY-66-97 | <https://www.ministeriodeeducacion.gob.do/docs/marco-legal/leyes/ley-general-de-educacion-no-66-97-go-no-9951-del-10-de-abril-de-1997.pdf> | 1997 | `1b8ef79d49cbb1a752eed11fa13225aca7d0a0462c54966599144e1a8d13dd20` |
| `constitucion-cr.pdf` | Constitución Política de Costa Rica | CR-CONSTITUCION-78 | <https://tse.go.cr/pdf/normativa/constitucion.pdf> | reforma 2011 | `353281fcf6fa214d5b0abe673f3c6e945e1753de01239ccad5ae3b4772c5b260` |
| `minerd-financiamiento.pdf` | Informe de financiamiento educativo dominicano | MINERD-FINANCIAMIENTO-2025 | <https://siie.minerd.gob.do/storage/app/uploads/public/699/5d2/105/6995d2105e9e1160522566.pdf> | dic 2025 | `fe60c2aa187e92c9d14bd36abbfe3bbdadbef1874b32a0dfd97e39ff23fa9bf1` |
| `pen-2025-resumen.pdf` | Décimo Informe Estado de la Educación 2025 — Resumen | PEN-EDUCACION-2025 | <https://estadonacion.or.cr/wp-content/uploads/2025/08/RESUMEN-EE-2025-WEB.pdf> | ago 2025 | `5da1b376cfad7a01814ee351861bb7a5181a34944d459b271bada9919e89ce44` |
| `wb_edu_spend.json` | Gasto público en educación (% PIB), API WDI | WB-EDU-GDP | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/SE.XPD.TOTL.GD.ZS?format=json&per_page=500&date=1995:2025> | 16 dic 2026 | `6afb132902147c425dc188b95ca744ee0c8819d9cbde663b7b31c1d4313612d1` |
| `wb_gdp_nom.json` | PIB nominal (US$ corrientes), API WDI | WB-GDP-2025 | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/NY.GDP.MKTP.CD?format=json&per_page=500&date=2024:2025> | 16 dic 2026 | `1294d5ee8690203e226cfae4fef46bb2c2bad80a6f28256860f9129978e8dcec` |
| `wb_gdp_pc.json` | PIB per cápita (US$ corrientes), API WDI | WB-GDP-PC-2025 | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/NY.GDP.PCAP.CD?format=json&per_page=500&date=2024:2025> | 16 dic 2026 | `4dafd82f7b183d00fee1c65e932222c2d4bd1e75e13ab33fd8dbb7ed7a7bab5a` |
| `wb_gdp_ppp.json` | PIB per cápita PPA, API WDI | WB-GDP-PPP-2025 | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/NY.GDP.PCAP.PP.CD?format=json&per_page=500&date=2024:2025> | 16 dic 2026 | `d7e14d88819fa3e598c5ff33fb4bb7a68503ca2ffeef6958e03eeba3aeb6c23d` |
| `wb_pop.json` | Población total, API WDI | WB-POP-2025 | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/SP.POP.TOTL?format=json&per_page=500&date=2024:2025> | 16 dic 2026 | `0f3a68497cdc87a84766842eefdfca06e8e04df48b6fc6a40f539e0584c44629` |
| `pisa-rd-wb-2025.pdf` | República Dominicana en PISA 2025 · Brief país | WB-PISA-RD-2025 | <https://documents1.worldbank.org/curated/en/099750109142615652/pdf/IDU-57bb7fe6-80f6-4100-a9fc-13ea0d3104dc.pdf> | 12 sep 2026 | `4d03b9017f9d882d3c0017c366744e24935ff9abd034f8ef036bdd680f360424` |
| `mep-pisa-2025.pdf` | Resultados de PISA 2025 Costa Rica | MEP-PISA-2025 | <https://www.mep.go.cr/sites/default/files/2026-09/RESULTADOS%20DE%20PISA%202025%20COSTA%20RICA-08092026v2%20%281%29.pdf> | 8 sep 2026 | `5660106ce8f7e60100b4fee899e6f6f8e1cf5531d4afb665fe5be7b2a9e01fe7` |
| `mep-pisa-news.html` | Comunicado PISA 2025 del MEP | MEP-PISA-NEWS-2025 | <https://mep.go.cr/noticias/historico-costa-rica-desafia-crisis-global-sube-13-puntos-ciencias-pisa-2025-se-ubica> | 8 sep 2026 | `7de0909e441aab62c3a1a3730b691ccbba3f540fbe41e9897939417d4f3305d7` |
| `wb_literacy.json` | Alfabetización de adultos, API WDI | WB-LITERACY-2025 | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/SE.ADT.LITR.ZS?format=json&per_page=500&date=2024:2025> | 16 dic 2026 | `76f457dcea7f31ca2500f7b88964a3a622cabd61111d7dd1ae51e27dbb69602d` |
| `wb_sec_enroll.json` | Matrícula bruta secundaria, API WDI | WB-ENROLL-SEC-2024 | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/SE.SEC.ENRR?format=json&per_page=500&date=2024:2025> | 16 dic 2026 | `34fb0832954a98aa792c47d99dad807857677530e57336c95092aef1a7a6ef74` |
| `bcrd-6666.json` | Ocupados e informalidad RD, T2 2026 | BCRD-EMPLEO-2026 | <https://www.bancentral.gov.do/a/d/6666-bcrd-informa-que-el-total-de-ocupados-alcanzo-5271005-en-abriljunio-del-2026-para-una-expansion-de-147456-nuevos-ocupados-netos> | 20 sep 2026 | `277157f1d23fb5f2ea9c5b0b23039895e0fc3244a1bb577384e5d5bcfe92f86c` |
| `inec7399.pdf` | Encuesta Continua de Empleo CR, T3 2026 | INEC-EMPLEO-T3-2026 | <https://sistemas.inec.cr/nada5.4/index.php/catalog/384/download/7399> | sep 2026 | `bd869a58076564f3b85d670f0cc2a1a66005aa6e47ffdde6651e46b0aa0eb8ef` |
| `procomer-zf-2021-2025.pdf` | Zona franca CR, balance 2021–2025 | PROCOMER-ZF-2025 | <https://procomer.com/wp-content/uploads/2026/12/Zona_Franca_Inversion_que_transforma_a_Costa_Rica_2021-2025.pdf> | 2 dic 2026 | `9917bb2a1803799c23ada5671a57122b8d93ac31d2972a6c71e0b294c5d28b29` |
| `cnzfe-2025.pdf` | Informe Estadístico 2025 de zonas francas RD | CNZFE-2025 | <https://cnzfe.gob.do/wp-content/uploads/2025/04/INFORME-ESTADISTICO-2025-DIGITAL-1_compressed-1.pdf> | 11 jun 2026 | `a26aeca32588e29bdf35f8347f697ce713794ccc0f2edf357edec7a493c079f4` |
| `itla-642.html` | Graduación ITLA de junio 2026 | ITLA-642-2026 | <https://itla.edu.do/presidente-abinader-encabeza-vigesima-graduacion-ordinaria-del-itla-la-mas-grande-en-la-historia-de-la-institucion-con-cifra-record-de-642-nuevos-profesionales-tecnologicos/> | 9 jun 2026 | `4cd9bbf0ab3601e93a8c761580dde6f3be34bde4f04fdc95e01cafe509525089` |
| `itla-595.html` | Graduación ITLA de octubre 2026 | ITLA-595-2026 | <https://itla.edu.do/itla-gradua-a-595-nuevos-profesionales-y-refuerza-su-apuesta-por-la-educacion-tecnologica/> | 23 oct 2026 | `67be58995c8f6f69beeda827c3b717750cfb6aecfc7dcc8116825f9b19123773` |
| `presidencia-2c.html` | Inauguración Línea 2C del Metro | PRESIDENCIA-L2C-2026 | <https://presidencia.gob.do/noticias/presidente-abinader-pone-en-marcha-linea-2c-del-metro-de-santo-domingo> | 24 feb 2026 | `2f523d851c06e2ea40c49c0e019aef35a84d5a59760bac2a146822ade5e1ad67` |
| `presidencia-5anos.html` | Inversión Línea 2C RD$29,850 M | PRESIDENCIA-5ANOS-2026 | <https://presidencia.gob.do/noticias/5-anos-de-gestion-del-presidente-abinader-provincia-santo-domingo-se-llevo-el-pastel-mas> | 2026 | `d7d29fed6e4d081f2e91e1defc3a6c614a3de9b04953dc395c35459feb2223d3` |
| `opret-100m.html` | 100 millones de viajeros anuales | OPRET-100M-2023 | <https://mt.opret.gob.do/Noticias/NoticiaDetalle?Id_Noticia=2225> | 11 dic 2023 | `671a17de648478dd69501f395374c19c3e3c83278f1a537a229b9e9c35c73933` |
| `incofer-pmo.html` | Cartel PMO Tren Eléctrico GAM | INCOFER-PMO-2026 | <https://www.incofer.go.cr/incofer-publica-cartel-para-contratacion-de-la-pmo-del-proyecto-tren-electrico-de-pasajeros-del-gam/> | 10 nov 2026 | `5171a70b1b4b039eb8008185dd4ede00b394eaeec65ef054d689563aed97353c` |
| `wb_mil_spend.json` | Gasto militar (% PIB), API WDI/SIPRI | WB-MILITARY-2025 | <https://api.worldbank.org/v2/country/CRI;DOM/indicator/MS.MIL.XPND.GD.ZS?format=json&per_page=500&date=2023:2025> | 16 dic 2026 | `ee6551d983e89f7f52b75a4a9c965eb233121375826c31744dbe422ad61bdfbf` |

## Notas de acceso

- `siie.minerd.gob.do` presenta una cadena TLS que Node no valida; el PDF se
  descargó con `curl -k` y su SHA-256 coincide con el archivo servido. Por eso
  `npm run sources:audit -- 009 --urls` lo reporta como aviso, no como error.
- `itla.edu.do` responde 403 a sondas automáticas, pero las páginas se
  verificaron en navegador y quedaron guardadas en `raw/`.
- El Banco Mundial actualizó los indicadores el 16 dic 2026; los JSON de `raw/`
  conservan esa versión.
