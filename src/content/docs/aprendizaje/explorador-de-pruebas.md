---
title: Explorador de pruebas
description: "Ejecuta tus pruebas con un clic y enseña cuáles pasan. Una prueba es una función que empieza por Probar y afirma un resultado."
---

Ejecuta tus pruebas con un clic y enseña cuáles pasan. Una prueba es una función que empieza por `Probar` y afirma un resultado.

```clrs
incluir "clrs.lib.tst"
incluir "./orden.clrs"

ProbarConRepetidos()
    AfirmarIgual([1, 3, 3], OrdenarPorInsercion([3, 1, 3]))
```

Guárdala en un archivo que termine en `.prueba.clrs` y aparecerá en la vista **Pruebas** de Visual Studio Code:

![El explorador de pruebas con tres casos correctos](../../../assets/screenshots/tests.png)

- **Ejecutar** comprueba una prueba, un archivo o todos.
- **Depurar** la recorre paso a paso, para encontrar el fallo.
- **Cobertura** dice qué parte de tu código no ha probado nadie.
