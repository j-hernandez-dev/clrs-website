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

**Para qué sirve:** entender qué hace un ordenador con tu código. No lo necesitas para programar. Cómo se lee está en [El bytecode](/documentacion/bytecode/).
