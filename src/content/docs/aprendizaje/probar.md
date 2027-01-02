---
title: Ejecutar las pruebas
description: "clrs probar ejecuta las pruebas de un archivo .prueba.clrs y dice cuáles pasan."
---

`clrs probar` ejecuta las pruebas de un archivo `.prueba.clrs` y dice cuáles pasan.

```sesion
$ clrs probar orden.prueba.clrs

● Pruebas CLRS
────────────────────────────────────────────
▶ orden.prueba.clrs

✓ Vacio
✓ Con repetidos

────────────────────────────────────────────
✓ 2 pasaron
```

Cuando una falla, explica la diferencia:

```sesion
✕ Con repetidos
    Se esperaba  [1, 3]
    Se obtuvo    [1, 3, 3]
    El arreglo esperado tiene 2 elementos y el obtenido, 3.
    Línea 5, columna 5
```

## Qué significa cada resultado

| Se ve | La prueba |
| --- | --- |
| `✓` | Pasó: se cumplió todo lo que afirma |
| `✕` | No pasó: algo no se cumplió, hubo un error o tardó más de 5 segundos |
| `○` | Se omitió, y dice por qué |

- **Una que falla no detiene a las demás,** tampoco si se queda en un ciclo sin fin.
- **Cada una empieza de cero:** lo que cambia una prueba no lo nota la siguiente.
- **`clrs orden.prueba.clrs`** hace lo mismo. Por su nombre sabe que es un archivo de pruebas.

**Para qué sirve:** saber, después de cada cambio, que lo que funcionaba sigue funcionando. Cómo se escriben está en [Exploración de pruebas](/aprendizaje/explorador-de-pruebas/).
