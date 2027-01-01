---
title: El bytecode
description: "Es el código intermedio que escribe el compilador y ejecuta la máquina virtual."
---

Es el código intermedio que escribe el compilador y ejecuta la máquina virtual.

```clrs
Mayor(A[], n)
    mayor = A[0]
    para i = 1 hasta n - 1
        si A[i] > mayor
            mayor = A[i]
    retornar mayor
```

Se convierte en esto:

```text
Mayor  (2 parámetros)
    0  leer_posicion              r2, r0, 0
    1  copiar                     r3, 1
    2  saltar                     → 7
    3  leer_posicion              r4, r0, r3
    4  saltar_si_no_menor         r2, r4, → 6
    5  leer_posicion              r2, r0, r3
    6  avanzar                    r3, 1
    7  restar                     r4, r1, 1
    8  saltar_si_menor_o_igual    r3, r4, → 3
    9  retornar                   r2
```

`r0` y `r1` son los parámetros, `r2` es `mayor` y `r3` es `i`. Para ver el de cualquier programa:

```terminal
clrs bytecode programa.clrs
```
