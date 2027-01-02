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

## Uno puede usar otro

Un método recibe parámetros y devuelve un valor, como cualquier función. Dentro, `este` sirve también para llamar a los demás:

```clrs
incluir "clrs.lib.mem"

Cuenta
    saldo: Real64

Cuenta.PuedeRetirar(monto)
    retornar monto <= este.saldo

Cuenta.Retirar(monto)
    si este.PuedeRetirar(monto)
        este.saldo = este.saldo - monto
    sino
        escribir "Saldo insuficiente"

Principal()
    c = ReservarConPropiedad(Cuenta)
    c.saldo = 100
    c.Retirar(30)
    c.Retirar(500)
    escribir c.saldo
```
```salida
Saldo insuficiente
70
```

- **Dos estructuras pueden tener un método con el mismo nombre.** Cada una usa el suyo.
- **No se puede llamar igual que un campo** de su estructura.
- **Sólo se llama.** No se guarda en una variable ni se [pasa a otra función](/aprendizaje/orden-superior/).
