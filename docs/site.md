# El sitio

Cómo está hecho. Cómo tiene que verse y organizarse lo dice el [sistema de identidad y diseño](design-system.md).

## Las páginas

| Página | Archivo |
| --- | --- |
| `/` | `src/pages/index.astro` |
| `/descargar/` | `src/pages/descargar.astro` |
| La de una dirección que no existe | `src/pages/404.astro` |

Las tres ocupan todo el ancho: usan la plantilla `splash` de Starlight y escriben su propio título. `isWide`, en
[`isWide.ts`](../src/components/isWide.ts), las distingue de las de la documentación, que tendrán el índice a un lado.

Una página de documentación es un archivo Markdown en `src/content/docs/`. Todavía no hay ninguna, y por eso el buscador está apagado
(`pagefind`, en [`astro.config.mjs`](../astro.config.mjs)). Mientras tanto, la de inicio enlaza a los documentos del SDK en GitHub.

## Los componentes

Cada uno sustituye al de Starlight que se llama igual. Los que no cambian nada en una página de documentación usan el original.

| Componente | Qué cambia |
| --- | --- |
| `Header` | Los enlaces de arriba. Empieza y termina donde el contenido |
| `Footer` | El pie de las páginas de todo el ancho |
| `PageTitle`, `ContentPanel`, `MarkdownContent` | En las de todo el ancho, no ponen el título ni los márgenes |

## La descarga

La versión del SDK está en [`src/data/releases.json`](../src/data/releases.json):

```json
{
  "sdk": {
    "version": "4.0.0-beta.1",
    "date": null,
    "windows": null,
    "linux": null
  }
}
```

- **Sin fecha, la página dice que todavía no está publicada** y no enlaza ningún archivo.
- **Al [publicar una versión](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/development/releases.md#publicar-una-versión)** se pone su
  fecha y, en `windows` y en `linux`, el tamaño y la suma de cada paquete: `{ "size": "8 MB", "sum": "…" }`.
- **Los nombres de los archivos y sus direcciones** los forma [`releases.ts`](../src/data/releases.ts) con la versión.

## Los colores

- [`theme.css`](../src/styles/theme.css) pone [los nuestros](design-system.md#3-sistema-de-colores) sobre los de Starlight, en claro y en oscuro.
- [`site.css`](../src/styles/site.css) tiene el foco, los retoques a la documentación de Starlight y lo que comparten las páginas de todo el ancho: márgenes,
  botones, paneles y tablas.
- El código siempre es oscuro. Sus colores están en [`CodeTheme.mjs`](../src/syntax/CodeTheme.mjs).
- CLRS se colorea con la gramática de la extensión, copiada en [`clrs.tmLanguage.json`](../src/syntax/clrs.tmLanguage.json). Si cambia allí, hay
  que volver a copiarla.

## Las imágenes

Las capturas de `src/assets/screenshots` son las de la extensión: si cambia lo que enseñan, se cambian en los dos sitios. Astro las reduce al
construir el sitio, así que se guardan a tamaño completo.
