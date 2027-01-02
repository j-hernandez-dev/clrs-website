---
title: Compilar un programa
description: "clrs compilar guarda el programa ya traducido, en un archivo .clrsb."
---

`clrs compilar` guarda el programa ya traducido, en un archivo `.clrsb`.

```sesion
$ clrs compilar programa.clrs
✓ Se creó programa.clrsb (413 bytes).
```

Se ejecuta igual que el original, y reúne en un solo archivo los que incluye:

```terminal
clrs programa.clrsb
```

En Visual Studio Code está en **Generar**, arriba a la derecha: **Generar archivo compilado**.

**Para qué sirve:** pasar un programa a alguien que sí tiene CLRS, sin darle el código. Ocupa mucho menos que un ejecutable.

:::caution[Guarda el original]
Un `.clrsb` no se puede editar ni volver a convertir en código. Además, al cambiar de versión de CLRS puede hacer falta compilarlo de nuevo.
:::
