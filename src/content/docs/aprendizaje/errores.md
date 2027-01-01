---
title: Cuando algo falla
description: "Muchos errores se ven mientras escribes. Los demás detienen el programa y dicen qué pasó y en qué línea."
---

Muchos errores se ven mientras escribes. Los demás detienen el programa y dicen qué pasó y en qué línea.

Con `Intentar`, de la biblioteca estándar, el programa sigue después de uno:

```clrs
incluir "clrs.lib.std"

Retirar(saldo, monto)
    si monto > saldo
        LanzarError("Saldo insuficiente")
    retornar saldo - monto

nuevo = Intentar(Retirar, [100, 500])

si ObtenerError() != NULO
    escribir "No se pudo: " + ObtenerError()
```
```salida
No se pudo: Saldo insuficiente
```
