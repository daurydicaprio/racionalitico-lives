# Datos — Racionalítico — Economía y Deuda RD (2000–2026)

El deck es autocontenido. Esta carpeta conserva la evidencia, los derivados y
las notas de cálculo para reconstruir cada cifra. Acceso a fuentes:
**26 dic 2026**.

## Estructura

- `raw/` — originales pesados (XLS, XLSX, PDF). **Ignorado por git.** Se
  recuperan por URL y se verifican con el SHA-256 de la tabla inferior.
- `processed/` — CSV versionados que reproducen las series y desgloses del
  deck.
- `notes/metodologia-deuda.md` — definiciones, fórmulas, regla de cortes,
  discrepancias de PIB, crecimiento real, historia 2003–2007, déficit 2026 y
  redondeo.

## Archivos procesados (versionados)

| Archivo | Qué contiene | Fuente | Corte | SHA-256 |
|---|---|---|---|---|
| `processed/serie-deuda-2000-2025.csv` | SPNF, BCRD bruta/neta, intragubernamental y consolidada (US$M y % PIB), 2000–2025 | BCRD, `Deuda_Consolidada_Por_Sector.xls` | 31 dic 2025 | `881e2fd8ad60f5b0b4cd1d7ef608d63a8f61780ceba4824c397fbf1e04fbc248` |
| `processed/deuda-trimestral-2024-2026.csv` | Ocho trimestres (dic 2024–sep 2026), composición externa/interna y BCRD neta | BCRD, `Deuda_Consolidada_Por_Sector_Trimestral.xlsx` | 30 sep 2026 | `76e03ebbb89b2500a4807a3b1d8abd3d11c3dca2738b700a0eda157da5e30e2e` |
| `processed/deuda-spnf-mensual-2025-2026.csv` | SPNF mensual y desglose por acreedor (dic 2025, oct 2026, nov 2026) | DGCP / MH, archivos mensuales `Cifras-de-deuda-Web-MHE` | 30 nov 2026 | `34bc64c2ec8c5760567f932110c2667f75aaa6bf118c424efb7392820a994433` |
| `processed/deuda-spnf-nov-2026-acreedores.csv` | Composición del SPNF por acreedor al 30 nov 2026 | DGCP / MH, `Noviembre-2026-Cifras-de-deuda-Web-MHE.xlsx` | 30 nov 2026 | `b1b1876574d612af0c96c0afdbbd84dd10025c996b10467e87daa843ee0af48d` |
| `processed/deuda-externa-1996-1999.csv` | Deuda externa pública global y % del PIB, contexto pre-2000 | BCRD, `Deuda1961-2004.xls`; PIB de `pib_dolares_2018.xls` | 31 dic 1999 | `c30eaae1218207031b0689baddc4ea060f8139dffe146faf25f564fafa0f7e04` |
| `processed/pib-real-1996-2025.csv` | Crecimiento real anual del PIB base 2018: índice de volumen encadenado y variación %, 1996–2025 | BCRD, `pib_dolares_2018.xls`, hoja `PIB per Cápita` | 31 dic 2025(p) | `1d7580d27b85498674b4b0a141208fee66ca351fb0e3b69df6805af9ec0a361c` |
| `notes/metodologia-deuda.md` | Fórmulas, cortes, discrepancias y trazabilidad legal | Elaboración propia | 27 dic 2026 | `b16d7399b578b0012a87e3d8aac0c1da64ccb2332d52b587b4fac5c20f21f0e9` |

## Fuentes originales (en `raw/`, ignoradas por git)

| Archivo | Organismo | Documento | URL | Corte | Acceso | SHA-256 |
|---|---|---|---|---|---|---|
| `Deuda_Consolidada_Por_Sector.xls` | BCRD | Deuda pública consolidada por sector (anual) | https://cdn.bancentral.gov.do/documents/estadisticas/sector-externo/documents/Deuda_Consolidada_Por_Sector.xls | 2000–2025 | 26 dic 2026 | `f821fa01569a02d72c96710c4119e569f3e55f97152d82316d7385b7eb775563` |
| `Deuda_Consolidada_Por_Sector_Trimestral.xlsx` | BCRD | Deuda pública consolidada por sector (trimestral) | https://cdn.bancentral.gov.do/documents/estadisticas/sector-externo/documents/Deuda_Consolidada_Por_Sector_Trimestral.xlsx | T3 2026 | 26 dic 2026 | `b02d05fa0b6ccbd3ea15cc9d7a29690ca1079c09c4e423a37e7b44a1e4ee9502` |
| `Deuda_Consolidada_Por_Fuente_Trimestral.xlsx` | BCRD | Deuda pública consolidada por fuente (trimestral) | https://cdn.bancentral.gov.do/documents/estadisticas/sector-externo/documents/Deuda_Consolidada_Por_Fuente_Trimestral.xlsx | T3 2026 | 26 dic 2026 | `09242d33ca79679d66d7a75bb8d056f3592daefd4cd811f141cfd4857fe35607` |
| `Noviembre-2026-Cifras-de-deuda-Web-MHE.xlsx` | DGCP / MH | Deuda SPNF al 30 nov 2026 | https://www.transparenciafiscal.gob.do/wp-content/uploads/2026/12/Noviembre-2026-Cifras-de-deuda-Web-MHE.xlsx | 30 nov 2026 | 26 dic 2026 | `ae0eb38ff64b564552d6768994ddb8d03a4dff796d2eef28ce2d34a8b22c7a54` |
| `Octubre-2026-Cifras-de-deuda-Web-MHE_5597.xlsx` | DGCP / MH | Deuda SPNF al 31 oct 2026 | https://www.transparenciafiscal.gob.do/wp-content/uploads/2026/11/Octubre-2026-Cifras-de-deuda-Web-MHE_5597.xlsx | 31 oct 2026 | 26 dic 2026 | `b7b227b586283822ef166cc773f5935a5a5d3a850bd8196c7a663f94464b4713` |
| `Diciembre-2025-Cifras-de-deuda-Web-MHE.xlsx` | DGCP / MH | Deuda SPNF al 31 dic 2025 | https://www.transparenciafiscal.gob.do/wp-content/uploads/2026/02/Diciembre-2025-Cifras-de-deuda-Web-MHE.xlsx | 31 dic 2025 | 26 dic 2026 | `94df1a5e6d9c56ed318bdb545ad6cc2159c3ae13cb90f27637c5fda46ae87222` |
| `Deuda1961-2004.xls` | BCRD | Deuda pública externa global 1961–2004 | https://cdn.bancentral.gov.do/documents/estadisticas/sector-externo/documents/Deuda1961-2004.xls | dic 2004 | 26 dic 2026 | `338d5c2a0beee9fb5437cff6160cb7faae55ea0411229cb1e1fc76e0ae34dded` |
| `pib_dolares_2018.xls` | BCRD | PIB corriente en US$ e índice de volumen encadenado, base 2018 | https://cdn.bancentral.gov.do/documents/estadisticas/sector-real/documents/pib_dolares_2018.xls | 2025(p) | 26 dic 2026 | `c7aaa8776aa70a8c00b311396183cebc2c3a383f2ada94779bf0bf1ef241dd45` |
| `pib_2018.xlsx` | BCRD | PIB trimestral, índices de volumen encadenados base 2018 | https://cdn.bancentral.gov.do/documents/estadisticas/sector-real/documents/pib_2018.xlsx | Q2 2026(p) | 26 dic 2026 | `0f2d8c2a109905a4d65207a57e0d9d633a39de2488b6e43b280738418c523196` |
| `InformeExplicativo2027.pdf` | DIGEPRES | Informe Explicativo Ley 103-26, PGE 2027 y reformulaciones 2026 | https://digepres.gob.do/wp-content/uploads/2026/12/2.1-Informe-Explicativo-Ley-103-26-PGE-2027-VF-1.pdf | nov 2026 | 26 dic 2026 | `e78c97e9e6013c16aac188d7815db540102133120066c6fccd74fcde5e875340` |
| `infeco_preliminar2026-09.pdf` | BCRD | Resultados preliminares de la economía dominicana, ene–sep 2026 | https://cdn.bancentral.gov.do/documents/publicaciones-economicas/resultados-preliminares-de-la-economia-dominicana/documents/infeco_preliminar2026-09.pdf | sep 2026 | 26 dic 2026 | `ca30bc529fdc5c4f7f6ca66a2fd26f79c1034c1f06e305ec0bb4e674b2aba05a` |
| `Ley_167-07.pdf` | BCRD | Ley núm. 167-07 para la recapitalización del BCRD | https://cdn.bancentral.gov.do/documents/normativa/documents/Ley_167-07_Recapitalizacion.pdf | 13 jul 2007 | 26 dic 2026 | `397e61e8b027d99e52d63b77c647d9d4b95f16a195329ce597942fb843586d2e` |
| `Ley_6-06.pdf` | DIGEPRES | Ley núm. 6-06 de Crédito Público | https://www.digepres.gob.do/transparencia/wp-content/uploads/2021/12/i-Ley-6-06-de-Credito-Publico.pdf | 20 ene 2006 | 26 dic 2026 | `6752f578dff7fa2971946fbf72c5b859ba8f2708e1681dddbac55e1041a50c67` |
| `Decreto1093.pdf` | Hacienda | Decreto núm. 1093-04 sobre deuda externa del SPNF | https://hacienda.gob.do/wp-content/uploads/2023/12/decreto1093-04-1.pdf | 3 sep 2004 | 26 dic 2026 | `79495edd22205061c177a120fc72d4316ce68e9dced9db8e9e561274c4c9755b` |
| `Ley35-24.pdf` | Hacienda | Ley núm. 35-24 de Responsabilidad Fiscal | https://hacienda.gob.do/wp-content/uploads/2024/08/Ley-de-Responsabilidad-fiscal.pdf | jul 2024 | 26 dic 2026 | `930706b02158bb18d10aafd722db30f49229583b47d465ca3fa815e5b3fb4745` |
| `Ley30-26.pdf` | Presidencia | Ley núm. 30-26 de medidas pro-crecimiento y simplificación fiscal | https://presidencia.gob.do/sites/default/files/laws/2026-06/Ley%2030-26.pdf | 18 jun 2026 | 26 dic 2026 | `755b032ca4eb97a82053e41938ab7a4078747fdd81d78cb7287786f19720ed39` |
| `eeef2004-2005.pdf` | BCRD | Estados financieros auditados 2004–2005 (nota sobre Ley 121-05) | https://cdn.bancentral.gov.do/documents/institucional/documents/estados_financieros2004-2005.pdf | 31 dic 2005 | 26 dic 2026 | `d3e95ede0d25f553fcacaad2e302ee4fec137d3f3219ad2ec2d36ddc075df852` |

## Fuentes enlazadas en `deck.json`

Las fichas formales, fórmulas y láminas que respalda cada fuente están en
`../FUENTES.md` (generado desde `deck.json → sources`).

## Reglas

- No editar originales: documentar transformaciones aquí y en `notes/`.
- Los PDFs, XLS y XLSX no se versionan; se recuperan por URL y hash.
- Toda cifra publicada debe estar en `FUENTES.md` o en un pie de lámina.
- Si cambia una cifra, actualizar CSV, `deck.json`, `FUENTES.md`, fechas de
  corte/acceso y recalcular los SHA-256 de los procesados.
- Antes de 2000 solo hay deuda externa del BCRD; no se mezcla con la serie
  consolidada que inicia en 2000.
- El crecimiento real del PIB se toma de la serie oficial base 2018 del BCRD
  (índice de volumen encadenado), no de tablas redondeadas de prensa. La
  lámina de contraste usa solo cierres anuales 2000–2025; 2026 parcial va al
  pie y no se mezcla en la serie anual.
