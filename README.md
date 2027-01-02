<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/wordmark-dark.png">
    <img src="docs/images/wordmark-light.png" alt="CLRS" width="400">
  </picture>
</p>

---

# Sitio web de CLRS

El sitio de **CLRS**, un lenguaje en español para aprender algoritmos, inspirado en el pseudocódigo de *Introducción a los algoritmos*, de
Cormen, Leiserson, Rivest y Stein. Está en **[clrs-lang.org](https://clrs-lang.org)**.

| Página | Qué tiene |
| --- | --- |
| [Inicio](https://clrs-lang.org) | Qué es CLRS, qué son el SDK y la extensión, y por qué elegirlo |
| [Descargar](https://clrs-lang.org/descargar/) | CLRS SDK para Windows y Linux, y la extensión para Visual Studio Code |
| [Aprendizaje](https://clrs-lang.org/aprendizaje/) | El lenguaje en lecciones cortas, los comandos del SDK y las herramientas de la extensión |
| [Documentación](https://clrs-lang.org/documentacion/) | Cómo funciona por dentro y todas las funciones de las cuatro bibliotecas |

## Trabajar en él

Está hecho con [Astro](https://astro.build) y [Starlight](https://starlight.astro.build). Necesita Node.js 24 o posterior.

| Orden | Qué hace |
| --- | --- |
| `npm install` | Descarga lo que necesita |
| `npm run dev` | Abre el sitio en `http://localhost:4321` y lo actualiza al guardar |
| `npm run build` | Lo construye en `dist/` |
| `npm run preview` | Enseña lo construido, con el buscador |
| `npm run check` | [Ejecuta los ejemplos](docs/site.md#comprobarlo) con CLRS SDK, construye el sitio y revisa sus enlaces |
| `npm run deploy` | Lo construye y lo [sube al servidor](docs/server.md) |

## La estructura

| Carpeta | Qué tiene |
| --- | --- |
| `src/pages` | Inicio, Descargar, las portadas, las páginas del catálogo y las de información |
| `src/scripts` | El movimiento de la animación de Inicio |
| `src/content/docs` | Las lecciones y «Cómo funciona» |
| `src/content/catalog` | Las funciones de las bibliotecas |
| `src/components` | La cabecera, el panel, las piezas del texto y lo que cambia de Starlight |
| `src/figures` | Las figuras, los diagramas y las ventanas de las lecciones, y las ilustraciones de Inicio |
| `src/icons` | El banco de iconos de los temas |
| `src/data` | El orden de las páginas, el catálogo y la versión del SDK que se descarga |
| `src/styles`, `src/syntax` | Los colores del sitio y los del código CLRS |
| `src/fonts` | Cómo se eligen los archivos de las letras |
| `src/assets`, `public` | Las imágenes |
| `server`, `scripts` | La configuración del servidor, cómo se sube el sitio y cómo se comprueba |
| `docs` | La [documentación](docs/README.md), con el [estándar de diseño](docs/design-system.md) y los originales del logo |

## Licencia

[MIT](LICENSE). Las letras, [Inter](https://rsms.me/inter/) y [JetBrains Mono](https://www.jetbrains.com/lp/mono/), tienen licencia OFL 1.1.
