---
title: Cuando algo falla
description: "Muchos errores se ven mientras escribes. Los demás detienen el programa y dicen qué pasó y en qué línea."
---

Muchos errores se ven mientras escribes. Los demás detienen el programa y dicen qué pasó y en qué línea.

| Error | Cuándo se ve | Ejemplo |
| --- | --- | --- |
| **De escritura** | Antes de empezar. El programa no se ejecuta | Falta una comilla |
| **De ejecución** | Al llegar a esa línea | Usar como arreglo algo que vale `NULO` |
| **De lógica** | No lo ve CLRS: el resultado no es el que querías | Empezar un ciclo en 1 y saltarse el primero |

Los de lógica se encuentran con [pruebas](/aprendizaje/explorador-de-pruebas/) y con el [depurador](/aprendizaje/depurador/).

## Leer el mensaje

```sesion
✕ Error de ejecución

  «datos» vale NULO y no tiene posiciones. Crea antes el
  arreglo con «datos = []».
  Línea 2, columna 5
```

Dice qué pasó, cómo se suele arreglar y dónde. En Visual Studio Code, la línea queda además subrayada.

## Seguir después de un error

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

`Intentar` recibe la función, sin paréntesis, y sus argumentos en un arreglo. Da su resultado o, si falla, `NULO`.

## Comprobar lo que recibes

`Asegurar` detiene el programa si algo no se cumple. Puesto al principio de una función, el error aparece donde está la causa, y no más tarde:

```clrs
incluir "clrs.lib.std"

Promedio(datos)
    Asegurar(Longitud(datos) > 0, "No hay datos")
    retornar Reducir(datos, Sumar, 0) / Longitud(datos)

Sumar(a, b)
    retornar a + b

escribir Promedio([8, 10])
Intentar(Promedio, [[]])
escribir ObtenerError()
```
```salida
9
No hay datos
```
