---
title: Operaciones
description: "Con números se calcula, con cualquier valor se compara, y las comparaciones se combinan."
---

Con números se calcula, con cualquier valor se compara, y las comparaciones se combinan.

| Para | Operadores |
| --- | --- |
| Calcular | `+`, `-`, `*`, `/`, `%` (el resto) y `^` (la potencia) |
| Comparar | `==`, `!=`, `<`, `>`, `<=` y `>=` |
| Combinar | `y`, `o` y `no` |

```clrs
escribir 7 / 2, 7 % 2, 2 ^ 10
escribir 5 > 3 y no (2 == 3)
escribir "Total: " + 15
```
```salida
3.5 1 1024
VERDAD
Total: 15
```

- **Una división da decimales.** Para quedarte con la parte entera está `Piso`, en la biblioteca estándar.
- **`+` con un texto los une,** aunque lo otro sea un número.
- **Primero la potencia,** después `*`, `/` y `%`, y al final `+` y `-`. Ante la duda, paréntesis.

:::caution[Un signo o dos]
`=` guarda un valor y `==` compara dos. Si los confundes en una condición, el error te lo dice.
:::
