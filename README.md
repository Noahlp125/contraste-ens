# Contraste

Demo de cumplimiento para ISO 27001 y el Esquema Nacional de Seguridad (ENS). Compara lo que dice una política de seguridad con lo que demuestran los sistemas.

La empresa, los registros y las evidencias son ficticios.

## Qué hace

- **Resumen:** postura de riesgo, mapa de riesgos y acciones prioritarias. Cambian al corregir un hallazgo.
- **Revisión:** cada frase de la política junto a su evidencia técnica, el riesgo y la acción propuesta.
- **Categoría ENS:** valora las cinco dimensiones y calcula la categoría y las medidas exigidas de las 73 del Anexo II, con sus refuerzos.
- **Aplicabilidad:** extracto de la declaración de aplicabilidad con los 8 controles de la muestra.
- **Informe:** se redacta a partir del estado de la revisión.
- **Análisis con IA:** separa las frases que se pueden comprobar de las que no.

## Cómo abrirla

No hay que instalar ni compilar nada. Abre `index.html` en el navegador o, en VS Code, usa la extensión Live Server.

El análisis con IA en vivo solo funciona dentro de Claude. Fuera de ahí se muestra un ejemplo preparado.

## Archivos

| Archivo           | Contenido                                              |
| ----------------- | ------------------------------------------------------ |
| `index.html`      | Estructura de las pantallas                            |
| `css/estilos.css` | Colores, tarjetas y diseño adaptable                   |
| `js/ens.js`       | Las 73 medidas del ENS y el cálculo de la categoría    |
| `js/casos.js`     | Los casos: frase, evidencia, hallazgo, riesgo y acción |
| `js/app.js`       | Estado e interacción                                   |
| `js/analisis.js`  | Análisis con IA y ejemplo preparado                    |

Los cambios se guardan en el navegador (`localStorage`). «Volver al estado inicial» los borra.

## Límites

Es una muestra de 8 controles. La correspondencia entre ISO 27001 y el ENS es orientativa, y la demo no acredita el cumplimiento de ninguna norma.

Fuente de las medidas: [Real Decreto 311/2022, BOE](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191).
