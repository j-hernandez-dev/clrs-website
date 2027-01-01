---
title: Qué es CLRS
description: "CLRS es un lenguaje de programación en español, hecho para aprender algoritmos. Se escribe como el pseudocódigo del libro Introducción a los algoritmos, y se ejecuta."
---

CLRS es un lenguaje de programación en español, hecho para aprender algoritmos. Se escribe como el pseudocódigo del libro *Introducción a los algoritmos*, y se ejecuta.

```clrs
Mayor(A)
    mayor = A[0]
    para i = 1 hasta 4
        si A[i] > mayor
            mayor = A[i]
    retornar mayor

escribir Mayor([3, 8, 2, 9, 5])
```
```salida
9
```

## Sus características

| Característica | En CLRS |
| --- | --- |
| **Tipos** | Dinámicos. Una variable no declara su tipo, y puede guardar un número ahora y un texto después |
| **Comparaciones** | Estrictas. El número `1` y el texto `"1"` son distintos |
| **Memoria** | Automática. Lo que dejas de usar se libera solo. Si quieres manejarla tú, hay una [biblioteca para eso](/aprendizaje/memoria/) |
| **Estilo** | Imperativo: instrucciones, funciones y estructuras con métodos |
| **Bloques** | Los forma la sangría, sin llaves ni palabras de cierre |
| **Ejecución** | Se compila a un código intermedio, que ejecuta su propia máquina virtual |

:::note[Para quién es]
Estas lecciones van en orden y no hace falta saber programar. Si ya conoces otro lenguaje, empieza por [cómo se escribe](/aprendizaje/forma/).
:::
