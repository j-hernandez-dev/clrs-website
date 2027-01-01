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
| [Inicio](https://clrs-lang.org) | Qué es CLRS, con sus herramientas y sus bibliotecas |
| [Descargar](https://clrs-lang.org/descargar/) | CLRS SDK para Windows y Linux, y la extensión para Visual Studio Code |
| Documentación | En preparación: la guía del lenguaje, cada biblioteca y cómo está hecho todo |

## Trabajar en él

Está hecho con [Astro](https://astro.build) y [Starlight](https://starlight.astro.build). Necesita Node.js 24 o posterior.

| Orden | Qué hace |
| --- | --- |
| `npm install` | Descarga lo que necesita |
| `npm run dev` | Abre el sitio en `http://localhost:4321` y lo actualiza al guardar |
| `npm run build` | Lo construye en `dist/` |
| `npm run preview` | Enseña lo construido |
| `npm run deploy` | Lo construye y lo [sube al servidor](docs/server.md) |

## La estructura

| Carpeta | Qué tiene |
| --- | --- |
| `src/pages` | Las páginas de inicio, de descarga y de error |
| `src/components` | La cabecera, el pie y lo que cambia de Starlight |
| `src/data` | La versión del SDK que se descarga |
| `src/styles`, `src/syntax` | Los colores del sitio y los del código CLRS |
| `src/assets`, `public` | Las imágenes |
| `server`, `scripts` | La configuración del servidor y cómo se sube |
| `docs` | La [documentación](docs/README.md), con el [estándar de diseño](docs/design-system.md) y los originales del logo |

## Licencia

[MIT](LICENSE).
