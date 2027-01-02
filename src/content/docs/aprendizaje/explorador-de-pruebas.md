---
title: Exploración de pruebas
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

## Qué se puede afirmar

| Función | Comprueba que |
| --- | --- |
| [`AfirmarIgual`](/documentacion/tst/afirmar-igual/) | Lo obtenido es lo esperado. Compara también arreglos enteros |
| [`AfirmarVerdadero`](/documentacion/tst/afirmar-verdadero/) | Se cumple una condición |
| [`AfirmarAproximado`](/documentacion/tst/afirmar-aproximado/) | Dos números con decimales se parecen lo bastante |
| [`AfirmarError`](/documentacion/tst/afirmar-error/) | Una función falla cuando tiene que fallar |

## La misma prueba con varios datos

Si la prueba tiene parámetros, sus datos salen de la función que se llama igual, pero empieza por `Casos`. Cada fila es un caso, y lo primero es su nombre:

```clrs
incluir "clrs.lib.tst"
incluir "./orden.clrs"

CasosOrdenar()
    retornar [
        ["vacío", [], []],
        ["invertido", [3, 2, 1], [1, 2, 3]],
        ["con repetidos", [2, 1, 2], [1, 2, 2]]
    ]

ProbarOrdenar(caso, entrada, esperado)
    AfirmarIgual(esperado, OrdenarPorInsercion(entrada))
```

Si uno falla, los demás se ejecutan igual.

**Qué conviene probar:** lo normal y los extremos. Un arreglo vacío, uno con un solo elemento, uno que ya está ordenado y uno con repetidos descubren casi todos los fallos de un algoritmo de ordenamiento.
