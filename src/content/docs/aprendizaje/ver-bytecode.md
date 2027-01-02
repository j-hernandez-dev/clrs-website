---
title: Ver el bytecode
description: "clrs bytecode muestra las instrucciones en las que se convierte tu programa antes de ejecutarse."
---

`clrs bytecode` muestra las instrucciones en las que se convierte tu programa antes de ejecutarse.

```clrs
Doble(n)
    retornar n * 2

escribir Doble(21)
```
```sesion
$ clrs bytecode doble.clrs
<programa>  (0 parámetros)
    0  copiar         r1, 21              ; línea 4
    1  llamar         r0, Doble, r1
    2  escribir       r0, 1 seguidos
    3  retornar       NULO

Doble  (1 parámetro)
    0  multiplicar    r1, r0, 2           ; línea 2
    1  retornar       r1
```

## Cómo se lee

- **Cada función tiene su parte.** `<programa>` es lo que está fuera de todas.
- **Una línea es una instrucción:** su número, lo que hace y con qué.
- **`r0`, `r1`… son registros,** los sitios donde la máquina guarda los valores mientras trabaja. El primero que aparece es el que recibe el resultado: `multiplicar r1, r0, 2` guarda en `r1` lo que hay en `r0` por dos.
- **A la derecha** está la línea de tu programa de la que sale.

Aquí, el programa guarda un 21 en `r1`, llama a `Doble`, que deja su resultado en `r0`, y lo escribe.

**Para qué sirve:** entender qué hace un ordenador con tu código. No lo necesitas para programar. Cómo se lee está en [El bytecode](/documentacion/bytecode/).
