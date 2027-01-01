---
title: Lo que tienen todos los componentes
description: "Las propiedades, las acciones y los eventos que comparten los componentes de ventanas que se ven."
---

Lo que comparten los componentes que se ven, también las ventanas.

No lo tienen los que no ocupan un lugar: `DialogoAlerta`, `DialogoArchivo`, `AyudaEmergente`, `Menu` y `MenuContextual`.

## Propiedades

| Nombre | Qué es | Valores | Al crearlo |
| --- | --- | --- | --- |
| `visible` | Si se ve | Lógico | `VERDAD`; en una ventana, `FALSO` |
| `habilitado` | Si responde. Afecta también a lo que contiene | Lógico | `VERDAD` |
| `opacidad` | De transparente a opaco | De 0 a 1 | `1` |
| `ancho_minimo` | El ancho del que no baja. Con `-1`, el natural | Entero desde -1 | `-1` |
| `alto_minimo` | El alto del que no baja, igual | Entero desde -1 | `-1` |
| `expandir_horizontal` | Si ocupa el ancho que sobra | Lógico | `FALSO` |
| `expandir_vertical` | Si ocupa el alto que sobra | Lógico | `FALSO` |
| `alineacion_horizontal` | Dónde va si le sobra ancho | `"inicio"`, `"centro"`, `"fin"`, `"rellenar"` | `"rellenar"` |
| `alineacion_vertical` | Dónde va si le sobra alto | `"inicio"`, `"centro"`, `"fin"`, `"rellenar"` | `"rellenar"` |
| `margen_superior` | Espacio libre arriba | Entero de 0 a 32767 | `0` |
| `margen_inferior` | Espacio libre abajo | Entero de 0 a 32767 | `0` |
| `margen_inicio` | Espacio libre a la izquierda | Entero de 0 a 32767 | `0` |
| `margen_fin` | Espacio libre a la derecha | Entero de 0 a 32767 | `0` |
| `enfocable` | Si puede recibir el teclado | Lógico | El de cada uno |
| `cursor` | La forma del puntero encima de él. Con `NULO`, la suya o la de quien lo contiene | `"normal"`, `"puntero"`, `"texto"`, `"espera"`, `"cruz"`, `"mover"`, `"prohibido"` o `NULO` | `NULO` |

Las medidas están en píxeles, que crecen con la escala de la pantalla. Con una alineación distinta de `"rellenar"`, el componente se queda
con su tamaño y se coloca a ese lado.

## Acciones

| Acción | Qué hace |
| --- | --- |
| [`Mostrar`](/documentacion/gui/mostrar/) | Lo enseña |
| [`Ocultar`](/documentacion/gui/ocultar/) | Lo esconde. Los demás ocupan su lugar |
| [`Enfocar`](/documentacion/gui/enfocar/) | Le da el teclado. Da `VERDAD` si puede recibirlo |

## Eventos

| Nombre | Recibe la función | Cuándo |
| --- | --- | --- |
| `puntero_entro` | `id, x, y` | El puntero entra en el componente |
| `puntero_salio` | `id` | Sale de él |
| `puntero_movido` | `id, x, y` | Se mueve dentro |
| `presionado` | `id, veces, x, y, boton` | Se aprieta un botón del ratón |
| `liberado` | `id, veces, x, y, boton` | Se suelta |
| `tecla_presionada` | `id, tecla, codigo, modificadores` | Se pulsa una tecla. Si la función devuelve `VERDAD`, la tecla no llega a nadie más |
| `tecla_liberada` | `id, tecla, codigo, modificadores` | Se suelta |

- **`x` y `y`** se miden desde la esquina de arriba a la izquierda del componente, y `veces` cuenta los clics seguidos.
- **`boton`** es `1` el principal, `2` la rueda, `3` el secundario, y `8` y `9` los de los lados.
- **`tecla`** es su nombre: el de una letra o un número es él mismo, y los de las demás son como `"Return"`, `"Escape"`, `"space"`,
  `"Left"`, `"Page_Up"` o `"F5"`. **`codigo`** es el número que le da el sistema, distinto en Windows y en Linux.
- **`modificadores`** es un arreglo con lo que se mantenía pulsado: `"shift"`, `"control"`, `"alt"`, `"super"`, `"lock"` y `"button1"` a
  `"button5"`.
