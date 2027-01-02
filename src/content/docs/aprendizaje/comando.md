---
title: El comando clrs
description: "CLRS SDK se usa desde la terminal con un solo comando, clrs. Lo que escribes detrás le dice qué hacer con tu programa."
---

CLRS SDK se usa desde la terminal con un solo comando, `clrs`. Lo que escribes detrás le dice qué hacer con tu programa.

```terminal
clrs orden archivo
```

Para saber si está instalado, pregunta su versión:

```sesion
$ clrs --version
clrs 4.0.0 (bytecode 1)
```

Si la terminal no conoce `clrs`, ciérrala y abre otra: sólo busca los programas nuevos al empezar.

## Las órdenes

| Orden | Para qué sirve |
| --- | --- |
| [`ejecutar`](/aprendizaje/ejecutar/) | Poner en marcha un programa |
| [`probar`](/aprendizaje/probar/) | Comprobar que acierta, con sus pruebas |
| [`exportar`](/aprendizaje/exportar/) | Entregarlo a quien no tiene CLRS |
| [`compilar`](/aprendizaje/compilar/) | Guardarlo listo para ejecutar, sin el código |
| [`bytecode`](/aprendizaje/ver-bytecode/) | Ver las instrucciones en las que se convierte |
| [`lsp` y `dap`](/aprendizaje/servidores/) | Conectar un editor |

:::note[Dónde se escribe]
En una terminal abierta en la carpeta de tu programa. En Visual Studio Code: **Terminal → Nuevo terminal**.
:::

## Opciones

| Opción | Corta | Qué hace |
| --- | --- | --- |
| `--salida` | `-o` | Dice dónde dejar lo que se crea, al exportar o compilar |
| `--ayuda` | `-h` | Muestra las órdenes y las opciones |
| `--version` | `-V` | Dice qué versión tienes |
| `--licencias` | | Muestra las licencias de lo que incluye |

## Cómo terminó

Al acabar, `clrs` deja un número que pueden leer otros programas:

| Número | Significa |
| --- | --- |
| `0` | Todo fue bien |
| `1` | El programa tenía un error, se detuvo o falló alguna prueba |
| `2` | La orden no se entiende |

Un programa también puede elegir el suyo, de 0 a 255, con [`TerminarPrograma`](/documentacion/std/terminar-programa/).
