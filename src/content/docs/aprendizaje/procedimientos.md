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

## Cambiar un arreglo

Un arreglo no se copia al pasarlo: el procedimiento trabaja con el mismo, y el cambio se ve fuera. Así ordena el libro:

```clrs
Intercambiar(A, i, j)
    temporal = A[i]
    A[i] = A[j]
    A[j] = temporal

letras = ["a", "b", "c"]
Intercambiar(letras, 0, 2)
escribir letras
```
```salida
["c", "b", "a"]
```

Con un número o un texto no pasa: dar otro valor al parámetro no cambia la variable de fuera.

## Cuál escribir

- **Si contesta a una pregunta,** como cuánto suman unos números, es una función.
- **Si hace algo,** como mostrar una tabla u ordenar un arreglo, es un procedimiento.
- **Para terminarlo antes** se usa `retornar NULO`, porque `retornar` siempre lleva un valor.

:::note[Cómo se distinguen]
No hay una palabra para cada uno. En la ayuda del editor verás **Función** si devuelve algo y **Procedimiento** si no.
:::
