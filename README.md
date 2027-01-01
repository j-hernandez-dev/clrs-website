<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/wordmark-dark.png">
    <img src="docs/images/wordmark-light.png" alt="CLRS" width="400">
  </picture>
</p>

---

# Sitio web de CLRS

El sitio de **CLRS**, un lenguaje en español para aprender algoritmos inspirado en el pseudocódigo de *Introducción a los algoritmos*, de
Cormen, Leiserson, Rivest y Stein. Estará en `clrs-lang.org`.

Está empezando: ya tiene las páginas de inicio y de descarga, y todavía no está publicado.

## Qué tendrá

| Apartado | Contenido |
| --- | --- |
| Descarga | CLRS SDK para Windows y Linux, y la extensión para Visual Studio Code |
| Guía del lenguaje | Cómo se escribe un programa en CLRS, desde la primera línea |
| Bibliotecas | Cada función de `clrs.lib.std`, `clrs.lib.gui`, `clrs.lib.tst` y `clrs.lib.mem` |
| Arquitectura | Cómo están hechos el compilador, la máquina virtual y la extensión |

## Cómo está hecho

Con [Astro](https://astro.build) y [Starlight](https://starlight.astro.build). Necesita Node.js 24 o posterior.

| Orden | Qué hace |
| --- | --- |
| `npm install` | Descarga lo que necesita |
| `npm run dev` | Abre el sitio en `http://localhost:4321` y lo actualiza al guardar |
| `npm run build` | Lo construye en `dist/` |
| `npm run preview` | Enseña lo construido |
| `npm run deploy` | Lo construye y lo sube al servidor que diga `CLRS_SERVER` |

En el servidor lo sirve [Caddy](https://caddyserver.com), con la configuración de [`server/Caddyfile`](server/Caddyfile).

Los datos de la versión que se descarga están en [`src/data/releases.json`](src/data/releases.json). Sin fecha, la página dice que todavía
no está publicada. CLRS se colorea con la gramática de la extensión, copiada en [`src/syntax`](src/syntax/).

Más adelante tendrá un servidor en Go, con PostgreSQL, que contará las visitas, los clics y las descargas.

## Los tres repositorios

| Repositorio | Qué es |
| --- | --- |
| [clrs-sdk](https://github.com/j-hernandez-dev/clrs-sdk) | El compilador, la máquina virtual y el comando `clrs` |
| [clrs-kit-esp](https://github.com/j-hernandez-dev/clrs-kit-esp) | La extensión para Visual Studio Code |
| **clrs-website** | Este sitio |

## Licencia

[MIT](LICENSE).
