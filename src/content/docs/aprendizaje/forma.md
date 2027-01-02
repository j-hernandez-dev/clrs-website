---
title: Cómo se escribe
description: "CLRS se parece al pseudocódigo del libro: una instrucción por línea, y la sangría dice qué va dentro de qué."
---

CLRS se parece al pseudocódigo del libro: una instrucción por línea, y la sangría dice qué va dentro de qué.

```clrs
edad = 20

// La línea de dentro sólo se ejecuta si se cumple la condición.
si edad >= 18
    escribir "Mayor de edad"

escribir "Fin"
```
```salida
Mayor de edad
Fin
```

- **La sangría** hace los bloques. Usa cuatro espacios y mantenlos iguales.
- **Un comentario** va desde `//` hasta el final de la línea, o entre `/*` y `*/` si ocupa varias.
- **Un nombre** lleva letras, números y `_`, y no empieza con un número. No admite acentos ni `ñ`.
- **Las mayúsculas cuentan:** `total` y `Total` son dos nombres.

## Una instrucción por línea

Una instrucción termina con su línea. Sólo puede seguir en la siguiente si está dentro de `()` o `[]`:

```clrs
dias = [
    "lunes", "martes",
    "miércoles"
]

escribir dias
```
```salida
["lunes", "martes", "miércoles"]
```

## Del libro a CLRS

| En el libro | En CLRS |
| --- | --- |
| `for i = 1 to n` | `para i = 1 hasta n` |
| `while` | `mientras` |
| `if`, `elseif` y `else` | `si`, `sino si` y `sino` |
| `return x` | `retornar x` |
| `NIL`, `TRUE` y `FALSE` | `NULO`, `VERDAD` y `FALSO` |
| La longitud de `A` | `Longitud(A)`, de la biblioteca estándar |

**Las posiciones empiezan en cero.** En el libro, casi siempre en uno. Al pasar un algoritmo, revisa dónde empieza y dónde termina cada ciclo.

:::caution[Palabras reservadas]
No sirven como nombre: `si`, `sino`, `mientras`, `para`, `hasta`, `bajahasta`, `paso`, `retornar`, `leer`, `escribir`, `incluir`, `y`, `o`, `no`, `VERDAD`, `FALSO` y `NULO`.
:::
