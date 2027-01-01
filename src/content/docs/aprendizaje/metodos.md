---
title: Métodos
description: "Un método es una función que pertenece a una estructura. Dentro, este es la estructura con la que se llamó."
---

Un método es una función que pertenece a una estructura. Dentro, `este` es la estructura con la que se llamó.

```clrs
incluir "clrs.lib.mem"

Cuenta
    saldo: Real64

Cuenta.Depositar(monto)
    este.saldo = este.saldo + monto

Principal()
    c = ReservarConPropiedad(Cuenta)
    c.saldo = 50
    c.Depositar(25)
    escribir c.saldo
```
```salida
75
```

Se declara fuera de la estructura, en el mismo archivo, con su nombre delante.
