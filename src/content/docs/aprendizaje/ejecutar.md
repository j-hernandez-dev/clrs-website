---
title: Ejecutar un programa
description: "clrs ejecutar pone en marcha un programa y enseña lo que escribe. Como es lo más habitual, basta con el nombre del archivo."
---

`clrs ejecutar` pone en marcha un programa y enseña lo que escribe. Como es lo más habitual, basta con el nombre del archivo.

```sesion
$ clrs programa.clrs

● CLRS Runtime
────────────────────────────────────────────
▶ programa.clrs

[1, 2, 5, 6, 9]

────────────────────────────────────────────
✓ Estado: Correcto
```

`clrs programa.clrs` y `clrs ejecutar programa.clrs` hacen lo mismo.

## Si hay un error

Dice qué pasó y en qué línea. Un error de escritura se encuentra antes de empezar:

```sesion
$ clrs total.clrs

● CLRS Runtime
────────────────────────────────────────────
▶ total.clrs

✕ Error de sintaxis

  «=» asigna un valor a una variable. Para comparar se usa «==».
  Línea 3, columna 10

────────────────────────────────────────────
✕ Estado: No ejecutado
```

Otros dependen de los datos, y aparecen al llegar a esa línea. Lo que se escribió antes se queda:

```sesion
$ clrs notas.clrs

● CLRS Runtime
────────────────────────────────────────────
▶ notas.clrs

Empieza
✕ Error de ejecución

  «datos» vale NULO y no tiene posiciones. Crea antes el
  arreglo con «datos = []».
  Línea 2, columna 5

────────────────────────────────────────────
✕ Estado: Error
```

## Si pide datos

Con `leer`, el programa espera. Escribe el dato detrás de `>` y pulsa `Entrar`:

```sesion
$ clrs saludo.clrs

● CLRS Runtime
────────────────────────────────────────────
▶ saludo.clrs

¿Cómo te llamas?
> Ana
Hola, Ana

────────────────────────────────────────────
✓ Estado: Correcto
```

## Detenerlo

`Ctrl` + `C` detiene un programa que no termina. En Visual Studio Code también está **Ejecutar → Detener ejecución de código**.
