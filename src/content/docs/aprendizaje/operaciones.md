---
title: Operadores
description: "Un operador calcula, compara o combina los valores que tiene al lado."
---

Un operador calcula, compara o combina los valores que tiene al lado.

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

## El resto de una división

`%` da lo que sobra al dividir. Sirve para saber si un número es par, y con 10 separa su última cifra:

```clrs
incluir "clrs.lib.std"

escribir 14 % 2 == 0, 7 % 2 == 0
escribir 385 % 10, Piso(385 / 10)
```
```salida
VERDAD FALSO
5 38
```

## Combinar condiciones

| `a` | `b` | `a y b` | `a o b` |
| --- | --- | --- | --- |
| `VERDAD` | `VERDAD` | `VERDAD` | `VERDAD` |
| `VERDAD` | `FALSO` | `FALSO` | `VERDAD` |
| `FALSO` | `VERDAD` | `FALSO` | `VERDAD` |
| `FALSO` | `FALSO` | `FALSO` | `FALSO` |

`no` da lo contrario. El segundo lado sólo se mira si hace falta: en `b != 0 y a / b > 1`, si `b` es cero no se llega a dividir.

## Comparar

`==` mira también el tipo: `1 == "1"` es `FALSO`. Y dos arreglos sólo son iguales si son [el mismo](/aprendizaje/arreglos/#se-comparten), aunque tengan los mismos valores.

:::caution[Un signo o dos]
`=` guarda un valor y `==` compara dos. Si los confundes en una condición, el error te lo dice.
:::
