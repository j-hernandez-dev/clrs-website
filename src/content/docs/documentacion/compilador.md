---
title: El compilador clrsc
description: "Lee un programa, busca sus errores y lo convierte en bytecode. Analiza mil líneas en unos 3.5 milisegundos."
---

Lee un programa, busca sus errores y lo convierte en bytecode. Analiza mil líneas en unos 3.5 milisegundos.

| Paso | Qué hace |
| --- | --- |
| **Símbolos** | Separa el texto en palabras, números y signos |
| **Estructura** | Convierte la sangría en principios y finales de bloque |
| **Árbol** | Aplica la gramática |
| **Nombres** | Averigua a qué se refiere cada nombre |
| **Reglas** | Busca lo que fallaría siempre: tipos, llamadas, índices |
| **Generación** | Escribe el bytecode |

Un error de sintaxis dice qué se esperaba y reconoce las equivocaciones más comunes, como `=` en lugar de `==`.
