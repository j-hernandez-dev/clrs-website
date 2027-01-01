---
title: Las piezas del SDK
description: "El SDK está dividido en piezas, y cada una sólo puede usar las que le corresponden."
---

El SDK está dividido en piezas, y cada una sólo puede usar las que le corresponden.

| Pieza | Qué es |
| --- | --- |
| `clrsc` | El compilador |
| `bytecode` | El formato del código intermedio |
| `clrs-vm` | La máquina virtual |
| `catalog` | Las funciones y los tipos de las bibliotecas |
| `windowing` | Dibuja las ventanas |
| `language-service` | Las ayudas para los editores |
| `clrs` | La orden de la terminal, que une todo lo demás |

El catálogo es común a todas: el compilador, la máquina virtual y la ayuda del editor leen la misma lista de funciones.
