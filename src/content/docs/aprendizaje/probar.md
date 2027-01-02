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

**Para qué sirve:** saber, después de cada cambio, que lo que funcionaba sigue funcionando. Cómo se escriben está en el [explorador de pruebas](/aprendizaje/explorador-de-pruebas/).
