---
title: Conectar un editor
description: "clrs lsp y clrs dap no se escriben a mano: los arranca un editor para ayudarte mientras programas."
---

`clrs lsp` y `clrs dap` no se escriben a mano: los arranca un editor para ayudarte mientras programas.

| Orden | Qué da al editor |
| --- | --- |
| `clrs lsp` | Errores, sugerencias, explicaciones, cambio de nombres y formato |
| `clrs dap` | Ejecutar y depurar paso a paso |

## Qué hay que indicar al editor

Un editor que admita LSP (*Language Server Protocol*) y DAP (*Debug Adapter Protocol*), los dos protocolos comunes, pide casi siempre estos datos:

| Dato | Para las ayudas | Para depurar |
| --- | --- | --- |
| **La orden** | `clrs lsp` | `clrs dap` |
| **Cómo hablan** | Por la entrada y la salida (*stdio*) | Por la entrada y la salida (*stdio*) |
| **Qué archivos** | Los que terminan en `.clrs` | El que se ejecuta, en `program` |

Dónde se escriben depende de cada editor: búscalo en su ayuda como «servidor de lenguaje» o «language server».

Los diagramas, los requisitos y la complejidad no llegan por aquí. Son de CLRS Kit Español.

**Para qué sirve:** usar CLRS en un editor que no sea Visual Studio Code. En VS Code ya lo hace CLRS Kit Español, sin configurar nada.
