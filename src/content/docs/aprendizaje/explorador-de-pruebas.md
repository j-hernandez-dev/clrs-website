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

Para empezar, elige **Crear → Crear prueba**, arriba a la derecha: crea el archivo de pruebas de tu programa y abre el explorador. También puedes escribirlo tú, con un nombre que
termine en `.prueba.clrs`. Aparece en la vista **Pruebas** de Visual Studio Code, que se abre con **Herramientas → Probar algoritmo**:

![El explorador de pruebas con tres casos correctos](../../../assets/screenshots/tests.png)

- **Ejecutar** comprueba una prueba, un archivo o todos.
- **Depurar** la recorre paso a paso, para encontrar el fallo.
- **Cobertura** dice qué parte de tu código no ha probado nadie.
