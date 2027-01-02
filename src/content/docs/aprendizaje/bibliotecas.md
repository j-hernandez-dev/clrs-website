---
title: Incluir bibliotecas
description: "Una biblioteca añade funciones listas para usar. Se incluye en las primeras líneas del programa:"
---

Una biblioteca añade funciones listas para usar. Se incluye en las primeras líneas del programa:

```clrs
incluir "clrs.lib.std"

escribir Ordenar([5, 2, 9])
```
```salida
[2, 5, 9]
```

Vienen cuatro con el lenguaje, y no hay que instalar nada:

| Biblioteca | Para |
| --- | --- |
| [`clrs.lib.std`](/documentacion/std/) | Arreglos, matemáticas, cadenas, archivos, tipos y errores |
| [`clrs.lib.gui`](/documentacion/gui/) | Programas con ventanas |
| [`clrs.lib.tst`](/documentacion/tst/) | Comprobar que tu código acierta |
| [`clrs.lib.mem`](/documentacion/mem/) | Estructuras y manejo de la memoria |

## Varias a la vez

Cada una va en su línea, antes de cualquier otra instrucción:

```clrs
incluir "clrs.lib.std"
incluir "clrs.lib.mem"

escribir Tamano(Real64), Maximo(4, 9)
```
```salida
8 9
```

## Si falta una

Al usar una función sin incluir su biblioteca, el error dice cuál es:

```sesion
✕ Error semántico

  La función «Ordenar» es de «clrs.lib.std». Para usarla,
  agrega «incluir "clrs.lib.std"» al inicio del archivo.
  Línea 1, columna 10
```

En Visual Studio Code, la bombilla que aparece en esa línea la añade por ti.

- **Tus nombres van primero.** Si escribes una función `Maximo`, se usa la tuya y no la de la biblioteca.
- **Qué recibe cada una** se ve al pasar el puntero por su nombre, y en la [documentación](/documentacion/funciones/), con un ejemplo.
