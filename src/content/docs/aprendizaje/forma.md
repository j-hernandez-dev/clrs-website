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

:::caution[Palabras reservadas]
No sirven como nombre: `si`, `sino`, `mientras`, `para`, `hasta`, `bajahasta`, `paso`, `retornar`, `leer`, `escribir`, `incluir`, `y`, `o`, `no`, `VERDAD`, `FALSO` y `NULO`.
:::
