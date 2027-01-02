# El sitio

Cómo está hecho. Cómo tiene que verse y organizarse lo dice el [sistema de identidad y diseño](design-system.md).

## Las páginas

| Página | Archivo |
| --- | --- |
| `/` y `/descargar/` | `src/pages/index.astro` y `descargar.astro` |
| `/aprendizaje/` | `src/pages/aprendizaje/index.astro` |
| Una lección | `src/content/docs/aprendizaje/*.md` |
| `/documentacion/` y `/documentacion/funciones/` | `src/pages/documentacion/index.astro` y `funciones.astro` |
| «Cómo funciona» | `src/content/docs/documentacion/*.md` |
| Una biblioteca | `src/pages/documentacion/[library]/index.astro` |
| Un grupo, una función o un componente | `src/pages/documentacion/[library]/[entry].astro` |
| `/privacidad/` y `/firma-de-codigo/` | `src/pages/privacidad.astro` y `firma-de-codigo.astro`, con [`Policy.astro`](../src/components/Policy.astro) |
| La de una dirección que no existe | `src/pages/404.astro` |

Inicio, Descargar, las de información y la de error ocupan todo el ancho: usan la plantilla `splash` de Starlight y escriben su propio título. `isWide`, en
[`isWide.ts`](../src/components/isWide.ts), las distingue de las demás, que tienen el panel a un lado.

Si la dirección de una página publicada cambia, la antigua se añade a `redirects`, en [`astro.config.mjs`](../astro.config.mjs), para que lleve a la nueva.

El texto está en el sitio. No se enlaza a los documentos de los repositorios, para que ningún enlace se rompa si cambian.

## Añadir o cambiar una lección

1. Escribe un archivo en `src/content/docs/aprendizaje/`, con `title` y `description`. El primer párrafo es la presentación, y se ve más grande. Si usa
   alguna [pieza](#las-piezas-del-texto), termina en `.mdx`.
2. Añade su nombre, sin extensión, al grupo que le toca en [`navigation.ts`](../src/data/navigation.ts). De ahí salen el panel y el orden de lectura. Si falta una
   página, o si una no está en ningún grupo, el sitio no se construye y lo dice.
3. Ejecuta [`npm run check`](#comprobarlo).

Las de «Cómo funciona» se hacen igual, en `src/content/docs/documentacion/`.

### Las piezas del texto

| Se escribe | Se ve |
| --- | --- |
| Un bloque `clrs` | Código, con los colores de la extensión |
| Un bloque `salida`, justo después | Lo que escribe ese programa, pegado debajo |
| Un bloque `terminal` | Órdenes para copiar |
| Un bloque `sesion`, con las órdenes detrás de `$` | Una conversación con la terminal |
| Un bloque `requisitos` | Código con las etiquetas de los requisitos en color |
| `:::note[Título]`, `:::tip`, `:::caution` | Un aviso |
| `<Steps>`, `<Tabs>` | Las de Starlight |
| `<Figure name="array" />` | Una figura de [`figures.ts`](../src/figures/figures.ts) |
| `<Diagram name="while" />` | Un diagrama de [`src/figures/diagrams`](../src/figures/diagrams/) |
| `<AppWindow name="complexity" />` | Una [ventana de CLRS Kit Español](#las-ventanas-de-clrs-kit-español) |
| `<Beside>` alrededor de un código y su diagrama | Uno al lado del otro |
| `<Flow steps={[["Texto", "insercion.clrs"], …]} />` | Cajas unidas por flechas |

Los diagramas los exporta CLRS Kit Español, en claro y en oscuro. Uno nuevo se añade a [`draw-diagrams.mjs`](../scripts/draw-diagrams.mjs), que se usa como
[el de las ventanas](#las-ventanas-de-clrs-kit-español), y a los nombres que admite [`Diagram.astro`](../src/components/Diagram.astro).

## El catálogo

Cada biblioteca tiene un archivo en [`src/content/catalog/`](../src/content/catalog/), y cada grupo, otro en su carpeta. Así es una función:

```yaml
functions:
  Repetir:
    text: Escribe un texto varias veces seguidas.
    parameters:
      cadena: [Cadena, Lo que se repite]
      veces: [Número, Cuántas veces]
    returns: [Cadena, "El texto repetido. Con `0`, `\"\"`"]
    cost: Crece con lo que mide el resultado
    example: |-
      incluir "clrs.lib.std"

      escribir Repetir("=", 12)
    output: ============
    notes: []
    errors: [El primer argumento no es una cadena.]
    see: [RellenarInicio, RellenarFin]
```

- **Los textos** admiten `` `código` `` y `**negrita**`.
- **Un procedimiento** no tiene `returns`. Un componente está en `components`, y tiene además `properties`, `events` y `actions`.
- **Qué puede llevar cada uno** está en [`content.config.ts`](../src/content.config.ts). Un campo mal escrito detiene la construcción.
- **Las direcciones** salen del nombre: `IndiceDe` es `/documentacion/std/indice-de/`.

## Comprobarlo

```text
npm run check
```

| Archivo | Qué comprueba |
| --- | --- |
| [`check-content.mjs`](../scripts/check-content.mjs) | Ejecuta cada ejemplo con CLRS SDK y compara lo que escribe con lo que dice la página. Compara también el catálogo: qué funciones hay, qué reciben y qué devuelven |
| [`check-links.mjs`](../scripts/check-links.mjs) | Después de construir el sitio, que cada enlace lleve a algo que existe y que los de fuera sean los previstos |

Usa el `clrs` instalado, o el que diga la variable `CLRS`. Los ejemplos de ventanas se ejecutan como pruebas, así que no abren ninguna. Los que abren un diálogo y
esperan a una persona sólo se compilan, y los que usan `leer` no se comprueban.

## Los componentes

Estos sustituyen a los de Starlight que se llaman igual:

| Componente | Qué cambia |
| --- | --- |
| `Head` | Añade las letras |
| `Header` | Los cuatro apartados |
| `PageFrame` | El menú del móvil está en todas las páginas |
| `Sidebar` | El panel de cada apartado, con el filtro de funciones. Sus ramas las dibuja `SidebarTree` |
| `PageTitle` | El camino hasta la página y de qué clase es |
| `Footer` | El pie: entero en las páginas de todo el ancho, y con las dos páginas de información en las demás |
| `ContentPanel`, `MarkdownContent` | En las de todo el ancho, no ponen márgenes |

[`routeData.ts`](../src/routeData.ts) da a cada página el panel de su apartado, su camino y las páginas anterior y siguiente.

El buscador es el de Starlight, [Pagefind](https://pagefind.app). Su índice se crea al construir el sitio, así que mientras se edita no funciona.

## La descarga

La versión del SDK está en [`src/data/releases.json`](../src/data/releases.json):

```json
{
  "sdk": {
    "version": "4.0.0",
    "date": "2 de enero de 2027",
    "isSigned": false,
    "windows": { "size": "8.5 MB", "sum": "…" },
    "linux": { "size": "20.3 MB", "sum": "…" }
  },
  "extension": { "version": "4.0.0", "size": "2.3 MB", "sum": "…", "isInMarketplace": true }
}
```

- **Con `null` en la fecha, la página dice que todavía no está publicada** y no enlaza ningún archivo.
- **Al [publicar una versión](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/development/releases.md#publicar-una-versión)** se pone su
  fecha y, en `windows` y en `linux`, el tamaño y la suma de cada paquete: `{ "size": "8 MB", "sum": "…" }`.
- **La extensión** se instala desde el Marketplace si `isInMarketplace` es `true`. Mientras esa versión no esté allí va en `false`, y la página enlaza el
  archivo de su publicación en GitHub.
- **Cuando el instalador lleve firma digital**, `isSigned` pasa a `true`. Cambian el primer paso para instalar y la página de la firma de código.
- **Para probar cómo queda**, pon unos datos cualesquiera, construye el sitio y quítalos.
- **El sistema** se elige en la banda, con dos botones de opción. Lo que es de uno solo lleva `data-for="windows"` o `data-for="linux"`, y el CSS esconde lo del
  otro, así que funciona también sin JavaScript.
- **Los nombres de los archivos y sus direcciones** los forma [`releases.ts`](../src/data/releases.ts) con la versión.

### Las novedades

Cada versión del SDK necesita las suyas:

1. Una página en `src/content/docs/documentacion/`, como `novedades-sdk-4-0-0.md`, con todos los cambios de su historial. Se añade la primera del grupo **Novedades**, en
   [`navigation.ts`](../src/data/navigation.ts).
2. El resumen que enseña Descargar, en [`news.ts`](../src/data/news.ts). Si su versión no es la de `releases.json`, el sitio no se construye y lo dice.

## Los colores

- [`theme.css`](../src/styles/theme.css) pone [los nuestros](design-system.md#3-sistema-de-colores) sobre los de Starlight, en claro y en oscuro.
- [`site.css`](../src/styles/site.css) tiene el foco, los retoques a la documentación de Starlight y lo que comparten las páginas de todo el ancho: márgenes,
  botones, paneles y tablas.
- El código siempre es oscuro. Sus colores están en [`CodeTheme.mjs`](../src/syntax/CodeTheme.mjs).
- Lo que no es CLRS, como lo que contesta la terminal, se colorea con las gramáticas de [`OutputGrammars.mjs`](../src/syntax/OutputGrammars.mjs).
- CLRS se colorea con la gramática de la extensión, copiada en [`clrs.tmLanguage.json`](../src/syntax/clrs.tmLanguage.json). Si cambia allí, hay
  que volver a copiarla.

## Las letras

Inter y JetBrains Mono vienen de los paquetes [`@fontsource-variable/inter`](https://www.npmjs.com/package/@fontsource-variable/inter) y
[`@fontsource-variable/jetbrains-mono`](https://www.npmjs.com/package/@fontsource-variable/jetbrains-mono), los dos con licencia OFL. Están en `fonts`, en
[`astro.config.mjs`](../astro.config.mjs), y se publican con el sitio.

- **Sólo van los alfabetos que se usan.** Cada uno es un archivo, que el navegador baja si la página tiene alguno de sus signos: la Θ está en el griego, y →
  y ≤, en «extra». Los elige [`InstalledFonts.mjs`](../src/fonts/InstalledFonts.mjs).
- **Se adelanta uno**, el del texto normal, de 49 KB. Lo hace [`Head.astro`](../src/components/Head.astro).

## Los iconos de los temas

Están en [`src/icons/`](../src/icons/), uno por archivo, y los enseña [`TopicIcon.astro`](../src/components/TopicIcon.astro). Para añadir uno:

1. Dibújalo en una cuadrícula de 24 × 24 y copia la etiqueta `<svg>` de otro: tienen que empezar todos igual, o el sitio no se construye.
2. Pon su nombre, sin extensión, en `icon`: en [`navigation.ts`](../src/data/navigation.ts) para un grupo de páginas, o en el archivo de la biblioteca o del grupo, en
   [`src/content/catalog/`](../src/content/catalog/).
3. Si no va en azul, añádelo a los tonos de `TopicIcon.astro`.

Cómo tienen que ser lo dice el [estándar](design-system.md#los-de-los-temas).

## Las ventanas de CLRS Kit Español

La de los requisitos y el informe de complejidad son SVG, en claro y en oscuro. Salen de la ventana de verdad: [`draw-windows.mjs`](../scripts/draw-windows.mjs) la abre
en un navegador sin pantalla y pasa a SVG todo lo que se ve. Si la ventana cambia, se repite con la carpeta de la extensión y la ruta de Edge o de Chromium:

```text
EXTENSION=../clrs-kit-esp node scripts/draw-windows.mjs <ruta del navegador>
```

Lo que enseñan y sus colores están en [`window-examples.mjs`](../scripts/window-examples.mjs). Las enseña [`AppWindow.astro`](../src/components/AppWindow.astro), y en un
móvil sin su panel izquierdo.

## Inicio

- **La animación** está en [`CodeToDiagram.astro`](../src/components/CodeToDiagram.astro), con el programa, las figuras y las flechas ya en su sitio. La mueve
  [`codeToDiagram.ts`](../src/scripts/codeToDiagram.ts) a partir de un reloj: la función `draw` deja la escena como tiene que estar en cada instante, y por eso se puede
  pausar. Si cambias el programa, cambia también las figuras, las flechas y `trace`, que calcula el recorrido.
- **Las ilustraciones** son los SVG de [`src/figures/scenes/`](../src/figures/scenes/), y las enseña [`Scene.astro`](../src/components/Scene.astro), que tiene sus
  clases. `draw` marca un trazo que se dibuja, y lleva `pathLength="1"`; `pop`, una pieza que sale entera, y `--at`, el segundo en el que empieza.
- **Lo que aparece al bajar** lleva `data-reveal`, en una página que empieza con [`Motion`](../src/components/Motion.astro). `--step` es su turno entre los que entran
  a la vez.

Cómo tienen que ser lo dice el [estándar](design-system.md#la-animación-de-inicio).

## Las páginas de información

El aviso de privacidad y la firma de código **dicen cosas que tienen que ser ciertas**. Hay que revisarlas, y cambiar su fecha, si:

- El sitio guarda algo más en el navegador, o usa algo de fuera.
- El servidor empieza a guardar un registro de visitas, o se ponen en marcha las estadísticas.
- CLRS SDK o CLRS Kit Español se conectan a la red.
- Cambia quién revisa o aprueba las versiones, o cómo se crean.

## Las capturas

Las de `src/assets/screenshots`, el depurador y las pruebas, son de la extensión: si cambia lo que enseñan, hay que repetirlas. Están también en la portada de su repositorio. Astro las reduce al construir el sitio, así que se guardan a tamaño completo.
