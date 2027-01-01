---
title: La máquina virtual
description: "CLRS VM ejecuta el bytecode. Es una máquina de registros: cada instrucción dice de dónde toma sus datos y dónde deja el resultado."
---

CLRS VM ejecuta el bytecode. Es una máquina de registros: cada instrucción dice de dónde toma sus datos y dónde deja el resultado.

- **Un valor ocupa ocho bytes,** sea un número, un texto o un arreglo.
- **La memoria se limpia sola.** Cada cierto tiempo busca lo que el programa ya no puede alcanzar y lo libera.
- **El resultado es el mismo en todos los equipos.** Tiene sus propios cálculos matemáticos, hasta la última cifra.

| Programa | Tiempo, con el arranque |
| --- | --- |
| `escribir "hola"` | 12 ms |
| Un ciclo de 30 millones de vueltas | 291 ms |
| Ordenar un arreglo de 300 000 números | 289 ms |
