---
title: Procedimientos
description: "Un procedimiento es una función que hace algo y no devuelve nada. Se escribe igual, sin retornar."
---

Un procedimiento es una función que hace algo y no devuelve nada. Se escribe igual, sin `retornar`.

```clrs
Linea(ancho)
    texto = ""
    para i = 1 hasta ancho
        texto = texto + "*"
    escribir texto

Linea(3)
Linea(6)
```
```salida
***
******
```

Al llamarlo no se guarda su resultado. Si lo haces, obtienes `NULO`.

:::note[Cómo se distinguen]
No hay una palabra para cada uno. En la ayuda del editor verás **Función** si devuelve algo y **Procedimiento** si no.
:::
