# Sistema de Identidad de Marca y Diseño Digital

El estándar con el que se hace [clrs-lang.org](https://clrs-lang.org): cómo es la marca CLRS y cómo se ve, se lee y se usa cada página. Una
página nueva se hace con lo que hay aquí; si necesita algo que no está, primero se añade a este documento.

Los valores están en el código, y son estos mismos: [`theme.css`](../src/styles/theme.css), [`site.css`](../src/styles/site.css) y
[`CodeTheme.mjs`](../src/syntax/CodeTheme.mjs). Si el documento y el sitio no coinciden, uno de los dos tiene un error.
Para verlos dibujados está la [plantilla de la interfaz](#anexo-la-plantilla-de-la-interfaz).

| | Apartado |
| ---: | --- |
| 1 | [Identidad de marca](#1-identidad-de-marca) |
| 2 | [Iconografía de marca](#2-iconografía-de-marca) |
| 3 | [Sistema de colores](#3-sistema-de-colores) |
| 4 | [Sistema tipográfico](#4-sistema-tipográfico) |
| 5 | [Espacio, medidas y formas](#5-espacio-medidas-y-formas) |
| 6 | [Iconos de la interfaz](#6-iconos-de-la-interfaz) |
| 7 | [Sistema de componentes](#7-sistema-de-componentes) |
| 8 | [Estados e interacciones](#8-estados-e-interacciones) |
| 9 | [Estructura y navegación](#9-estructura-y-navegación) |
| 10 | [El catálogo de las bibliotecas](#10-el-catálogo-de-las-bibliotecas) |
| 11 | [Figuras, diagramas y capturas](#11-figuras-diagramas-y-capturas) |
| 12 | [Accesibilidad](#12-accesibilidad) |
| 13 | [Referencias](#13-referencias) |
| 14 | [Cómo se aplica](#14-cómo-se-aplica) |
| Anexo | [La plantilla de la interfaz](#anexo-la-plantilla-de-la-interfaz) |

## 1. Identidad de marca

CLRS es un lenguaje en español para aprender algoritmos. Tiene la forma del pseudocódigo de *Introducción a los algoritmos*, y se ejecuta:
quien estudia escribe un algoritmo, lo ve avanzar paso a paso y sabe cuánto cuesta.

**La promesa**, en una frase: *Escribe algoritmos como en el libro y míralos funcionar.*

### Los nombres

| Nombre | Qué es | Cómo se escribe |
| --- | --- | --- |
| **CLRS** | El lenguaje y la marca | Siempre en mayúsculas. Son las iniciales de Cormen, Leiserson, Rivest y Stein |
| **CLRS SDK** | El programa que lee, ejecuta y depura | Nunca «SDK CLRS» ni sólo «SDK» la primera vez |
| **CLRS Kit Español** | La extensión para Visual Studio Code | Siempre entero, también en un botón: en el Marketplace, «CLRS Kit» ya es otra. Nunca «la extensión CLRS» |
| `clrs` | La orden de la terminal | En minúsculas y con letra de código |
| `.clrs` | La extensión de los programas | Con el punto y con letra de código |

Del libro se dice que CLRS **se inspira** en él. No es un producto de sus autores ni de su editorial, y nada en el sitio debe darlo a entender.

### El carácter

| Es | No es |
| --- | --- |
| **Claro.** Dice una cosa cada vez | Infantil ni simplón |
| **Riguroso.** Lo que afirma se puede comprobar | Frío ni académico |
| **Observable.** Enseña el algoritmo por dentro | Un espectáculo |
| **Abierto.** Gratuito, con licencia MIT | Un producto que se vende |

### La voz

- **Se habla de tú**, en presente y con frases cortas: «Pulsa **Ejecutar**», no «El usuario deberá pulsar».
- **Sólo se cuenta lo que existe.** Lo que falta se dice que falta. Sin «próximamente» ni fechas que no son seguras.
- **Con datos y sin adornos:** «un ejecutable de 1.8 MB», no «un ejecutable ultraligero». Ni superlativos, ni exclamaciones, ni emojis.
- **Con las palabras de la interfaz**, tal como se ven y en negrita: **Diagrama de flujo**, **Complejidad algorítmica**.
- **En español.** Una palabra inglesa sólo si no hay otra que se entienda igual.
- **Un título dice algo por sí mismo:** «Entiende lo que hace, no sólo lo que da», no «Características».
- **Un botón empieza con un verbo** y dice qué pasa: «Descargar CLRS». Un enlace dice adónde lleva; nunca «haz clic aquí».
- **Un error** dice qué pasó y qué hacer, sin culpar a nadie.

## 2. Iconografía de marca

El símbolo es un **hexágono** azul y violeta con una **C** blanca, abierta por la derecha, y dos **llaves** en la abertura: el lenguaje y el código
que se escribe en él.

<p>
  <img src="brand/logo.svg" alt="El logo: una C blanca sobre un hexágono azul y violeta, con dos llaves" width="120">
  &emsp;
  <img src="brand/hexagon.svg" alt="El hexágono, sin letra" width="120">
  &emsp;
  <img src="brand/logo-line.svg" alt="El logo dibujado con una sola línea azul" width="120">
</p>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="brand/wordmark-dark.svg">
  <img src="brand/wordmark-light.svg" alt="El nombre CLRS, con el símbolo en lugar de la C" width="300">
</picture>

### Los archivos

Los originales están en [`brand/`](brand/), en SVG. De ellos sale cualquier otra imagen.

| Archivo | Qué es | Dónde va |
| --- | --- | --- |
| [`logo.svg`](brand/logo.svg) | **El logo.** El símbolo entero | La cabecera del sitio, la pestaña del navegador, la extensión y el instalador |
| [`wordmark-light.svg`](brand/wordmark-light.svg) | **El nombre**, para fondos claros. El símbolo hace de C | El pie del sitio, presentaciones y documentos. Las portadas de los repositorios empiezan por su título, sin imagen |
| [`wordmark-dark.svg`](brand/wordmark-dark.svg) | El nombre, para fondos oscuros | Lo mismo |
| [`hexagon.svg`](brand/hexagon.svg) | **El hexágono**, sin letra | Los programas que alguien hace con CLRS. Son suyos, y no se confunden con CLRS |
| [`logo-line.svg`](brand/logo-line.svg) | **La línea**, de un solo color | Donde no caben los degradados: una tinta, un sello, una marca de agua o un icono junto a otros de línea |

### Espacio y tamaño

- **Espacio libre:** un cuarto de la altura del símbolo por cada lado. Nada entra ahí: ni texto, ni bordes, ni otro logo.
- **Proporción:** la de cada archivo. El símbolo es cuadrado y el nombre mide 2.6 veces su altura.

| Versión | Lo mínimo |
| --- | --- |
| Logo | 24 px. Sólo la pestaña del navegador lo enseña a 16, donde se reconoce la C |
| Nombre | 32 px de alto |
| Hexágono | 16 px |
| Línea | 24 px |

### Los fondos

- El logo y el hexágono van sobre cualquier fondo liso, claro u oscuro. Sobre una foto o un degradado, no.
- El nombre cambia con el tema: letras `#0B1033` en claro y blancas en oscuro.
- La línea es `#0672F9`. A una sola tinta puede ser toda negra o toda blanca.

### Lo que no se hace

- Cambiar sus colores, girarlo, estirarlo o ponerle sombra, borde o resplandor.
- Escribir el nombre con otra letra al lado del símbolo para imitar `wordmark`. En la cabecera del sitio, «CLRS» es el título de la página y va en
  la letra del sitio.
- Usar el hexágono solo para hablar de CLRS, o el logo entero para un programa de otra persona.
- Meterlo en una frase como si fuera una letra.
- Ponerlo en un botón o en cada tarjeta. En una página sale en la cabecera, y el nombre, en el pie.

## 3. Sistema de colores

Una base neutra, casi sin color, y un solo acento: el **azul**. El violeta y el cian sólo aparecen en el degradado y en
[los iconos de los temas](#los-de-los-temas). Así, lo que tiene color es lo que se puede pulsar o lo que pide atención.

### Los de la marca

Son los del logo. Sirven para la marca, y no para escribir ni para pintar controles.

| Color | Valor | Contraste sobre blanco |
| --- | --- | ---: |
| Cian | `#1CB1FA` | 2.4 |
| Azul CLRS | `#0672F9` | 4.4 |
| Azul profundo | `#1C40EB` | 7.0 |
| Violeta | `#5919E8` | 7.7 |
| Púrpura | `#8A2CFA` | 5.5 |
| Tinta | `#0B1033` | 18.5 |

**El degradado** (`--clrs-gradient`) va de `#1672C2` a `#2F55E4` y a `#7A35E8`, en diagonal. Es algo más oscuro que el del logo para que el texto
blanco se lea en todos sus puntos. Lo llevan el botón principal, uno por pantalla, [la banda de descarga](#la-banda-de-descarga) y las
palabras que se destacan en dos títulos de Inicio. En el tema oscuro, éstas van en los tonos claros: `#5CC8FB`, `#8AB8FF` y `#C4A1FF`.

### Los papeles

En el código se usa siempre la variable, nunca el valor. Cada papel tiene su color en los dos temas:

| Papel | Variable | Claro | Oscuro |
| --- | --- | --- | --- |
| Fondo | `--sl-color-bg` | `#FFFFFF` | `#0D1020` |
| Superficie: cabeceras de tabla y lo señalado | `--clrs-surface` | `#F6F7FB` | `#161A2E` |
| Activo: la página en la que se está | `--clrs-active` | `#EAF2FF` | `#1C2550` |
| Línea: separa y enmarca | `--sl-color-hairline-light` | `#E3E6EF` | `#2A3050` |
| Borde de un control | `--sl-color-gray-5` | `#C9CEDE` | `#2A3050` |
| Borde de un control señalado | `--sl-color-gray-4` | `#7A819B` | `#6B7397` |
| Título | `--sl-color-white` | `#0F1222` | `#FFFFFF` |
| Texto | `--sl-color-text` | `#2B3149` | `#D0D5E8` |
| Texto suave: entradillas, pies y lo secundario | `--sl-color-gray-3` | `#4A5168` | `#A7AECB` |
| Enlace | `--sl-color-text-accent` | `#1F5FD6` | `#8AB8FF` |
| Foco del teclado | `--clrs-focus` | `#1F5FD6` | `#8AB8FF` |
| Fondo del código en una frase | `--sl-color-bg-inline-code` | `#E3E6EF` | `#2A3050` |

Starlight llama `white` y `black` a los extremos de su escala, que se dan la vuelta con el tema: `--sl-color-white` es el color de los títulos
también en claro.

La parte de arriba de Inicio y el fondo de sus ilustraciones tienen un velo azul y violeta, con los fondos de los iconos de los temas. La de Descargar,
el degradado. Son los únicos fondos que no son lisos.

### Los avisos

| Aviso | Para | Fondo claro | Línea | Título | Fondo oscuro | Línea | Título |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Nota** | Algo que conviene saber | `#EAF2FF` | `#1F5FD6` | `#1B3F96` | `#14224A` | `#4F86F7` | `#8AB8FF` |
| **Consejo** | Una forma mejor de hacerlo | `#E8F6EE` | `#1F8A52` | `#13693D` | `#10291D` | `#3FA56B` | `#7FD6A4` |
| **Cuidado** | Lo que puede salir mal | `#FDF3E0` | `#B06A00` | `#7A4A00` | `#2E210B` | `#E0A23A` | `#F0C277` |
| **Peligro** | Lo que no se puede deshacer | `#FDECEA` | `#B3261E` | `#8F1D17` | `#391715` | `#E2665C` | `#F6B3AD` |

El verde, el ámbar y el rojo no se usan para nada más. Siempre van con un icono y una palabra: el color solo no basta.

### El código

El código es **oscuro en los dos temas**, como en el editor en el que se escribe.

| Parte | Valor | Ejemplo |
| --- | --- | --- |
| Fondo, y su borde | `#12162A`, `#2A3050` | |
| Texto | `#E6E9F5` | `suma`, `=` |
| Palabras del lenguaje | `#C4A1FF` | `para`, `si`, `retornar` |
| Funciones y tipos | `#7CC4FF` | `Longitud`, `Entero32` |
| Números y constantes | `#F5B97A` | `10`, `VERDAD` |
| Cadenas | `#9BE3A9` | `"hola"` |
| Comentarios | `#969EBD` | `// aquí` |

### Las reglas

1. **El texto tiene un contraste de 4.5 o más** con su fondo, también sobre el degradado y al señalarlo. Una línea o un icono que signifique algo,
   de 3 o más. Los bordes que sólo separan pueden ser más suaves.
2. **Los dos temas valen lo mismo.** Ninguna página se da por hecha sin verla en los dos.
3. **Nada se dice sólo con color.**
4. **Un color nuevo** necesita un papel, los dos temas y su contraste medido.

## 4. Sistema tipográfico

| Letra | Para qué | Pesos |
| --- | --- | --- |
| [**Inter**](https://rsms.me/inter/) | Todo el texto. Es también la de las ventanas que se hacen con CLRS | 400, 500, 600 y 700 |
| [**JetBrains Mono**](https://www.jetbrains.com/lp/mono/) | El código, las órdenes y los nombres de archivo | 400 y 600 |

Las dos tienen licencia OFL. Se sirven desde el propio sitio, nunca desde otro: una página de CLRS no avisa a nadie de quién la visita. Mientras llega
Inter se ve Arial, ajustada para que ocupe lo mismo y el texto no salte; el código usa entretanto la letra del sistema. La cursiva de Inter es la suya, no
una inclinada a la fuerza.

### La escala

| Papel | Tamaño | Peso | Interlineado |
| --- | --- | ---: | ---: |
| Título de la portada | De 34 a 56 px, según el ancho | 700 | 1.1 |
| Título de otra página ancha | De 34 a 48 px | 700 | 1.1 |
| Título de una sección | De 26 a 32 px | 600 | 1.2 |
| Título de una tarjeta o de un panel | 18 px; 24 en una descarga | 600 | 1.2 |
| Documentación: título, y niveles 2, 3 y 4 | 36, 28, 22 y 18 px | 600 | 1.2 |
| Presentación, bajo el título | De 17 a 20 px | 400 | 1.6 |
| Entradilla de una sección | 18 px | 400 | 1.75 |
| **Texto** | **16 px** | **400** | **1.75** |
| Botones | 16 px | 600 | 1.25 |
| Menús, pies, tablas y notas al margen | 14 px | 400 o 500 | 1.75 |
| Lo más pequeño | 13 px | 500 | 1.75 |
| Código en un bloque | 14 px | 400 | 1.75 |
| Código en una frase | 0.875 veces el de la frase, y nunca menos de 13 px | 400 | |

### Las reglas

- **Un solo título de primer nivel por página**, y los demás en orden, sin saltarse ninguno.
- **Las líneas no pasan de unos 75 caracteres:** 45 rem en la documentación y 44 en una entradilla.
- **Los títulos grandes** van algo más juntos (−0.02 em) y repartidos por igual entre sus líneas (`text-wrap: balance`).
- **A la izquierda.** Nada va justificado. Sólo se centran el título y la entradilla de Inicio y de las secciones que presentan tarjetas.
- **Negrita** para lo que se busca con la vista; *cursiva* para el título de un libro. Ni subrayado que no sea un enlace, ni frases en mayúsculas.
- **Con letra de código**, lo que se escribe tal cual: `Longitud(A)`, `clrs exportar`, `programa.clrs`.
- **El código, sin ligaduras.** `>=` se ve como los dos signos que hay que escribir, y no como uno solo.
- **Nada por debajo de 13 px.** Los tamaños van en `rem`, para que crezcan con lo que pida cada persona en su navegador.

## 5. Espacio, medidas y formas

**El espacio** va en pasos de 4 px. Entre componentes: 8, 12, 16, 24, 32, 40, 48 y 64. Dentro de uno caben también 2, 6, 10 y 14.

| Qué | Medida |
| --- | --- |
| Entre secciones de una página ancha | 64 px arriba y abajo, con una línea entre ellas |
| Entre tarjetas o paneles | 24 px |
| Dentro de un panel | 24 px; 28 en una descarga |
| Entre párrafos | 16 px |
| Margen de la página | 24 px a cada lado; 16 en la documentación de un móvil |

| Ancho | Medida |
| --- | --- |
| Páginas anchas | 72 rem (1152 px), con sus márgenes |
| Texto de la documentación | 45 rem (720 px) |
| Panel izquierdo | 18.75 rem (300 px) |
| Alto de la cabecera | 64 px; 56 en un móvil |

| Esquinas | En |
| --- | --- |
| 4 px | Código en una frase |
| 6 px | Opciones de un menú |
| 8 px | Botones y campos |
| 10 px | Avisos, tarjetas, bloques de código y capturas pequeñas |
| 14 px | Paneles, tablas y capturas grandes |

- **Líneas, no sombras.** Una caja se distingue por un borde de 1 px. Sólo tiene sombra lo que flota sobre la página: un menú abierto, el buscador, el programa
  de la banda de descarga y la animación de Inicio, que tiene un halo con el degradado.
- **Cuándo cambia la página:** a 45 rem, las tablas del catálogo pasan a ser fichas; a 50 aparecen los apartados en la cabecera y el panel izquierdo, y a 72, el
  índice de la página. Entre medias, las columnas se reparten solas según lo que quepa.

## 6. Iconos de la interfaz

Hay dos juegos, y cada uno tiene su sitio. Aparte están [las marcas de otros](#las-marcas-de-otros).

### Los de los controles

- **Son los de Starlight** (`<Icon name="…" />`): un solo juego, sencillo y de un color. No se mezclan con otros ni se dibujan a mano en una página.
- **Miden** 16 px junto a un texto pequeño, 20 junto a uno normal y 24 solos.
- **Toman el color del texto** que acompañan (`currentColor`). Ninguno lleva un color propio, salvo los de los avisos.
- **Acompañan, no sustituyen.** Si uno va solo, como el del menú en un móvil, tiene un nombre para el lector de pantalla. Si repite lo que ya dice el
  texto, se le oculta.

| Para | Icono |
| --- | --- |
| Nota, consejo, cuidado y peligro | `information`, `rocket`, `warning`, `error` |
| Descargar | `download` |
| Un enlace que sale del sitio | `external` |
| Avanzar, volver y abrir | `right-arrow`, `left-arrow`, `right-caret` |
| Buscar | `magnifier` |
| Correcto | `approve-check` |
| Un repositorio | `github` |

### Los de los temas

Representan un grupo de Aprendizaje, una parte de Documentación, una biblioteca, uno de sus grupos o una herramienta, en las tarjetas que llevan a ellos.
También los pasos para instalar.

- **Están en un banco**, [`src/icons/`](../src/icons/): un SVG por icono, que se llama en inglés por lo que dibuja. Nunca se dibujan dentro de una página.
- **Un mismo trazo:** cuadrícula de 24 × 24, líneas de 1.5 px con los extremos redondos y sin relleno, salvo algún punto. Sin color en el archivo:
  `currentColor`.
- **Dibujan lo que enseña el tema:** un rombo con dos caminos para las estructuras de control, tres casillas para los arreglos.
- **Van en un cuadro** de 36 px con las esquinas de 8, delante del título. Un lector de pantalla no los lee, porque el título ya lo dice.
- **Tienen tres tonos, los del logo**, repartidos para que dos tarjetas seguidas no repitan:

| Tono | Claro: icono y fondo | Oscuro: icono y fondo | Temas |
| --- | --- | --- | --- |
| **Azul** | `#1F5FD6`, `#EAF2FF` | `#8AB8FF`, `#1C2550` | Empezar, Subprogramas, Estructuras y memoria, General, Novedades, `clrs.lib.std`, `clrs.lib.mem` y 8 grupos |
| **Cian** | `#0B7399`, `#E0F4FD` | `#5CC8FB`, `#0F2F45` | Datos, Arreglos, Comandos de CLRS SDK, CLRS SDK, `clrs.lib.gui` y 8 grupos |
| **Violeta** | `#6A2FD0`, `#F1EAFF` | `#C4A1FF`, `#2B1F55` | Estructuras de control, Bibliotecas y archivos, Herramientas de CLRS Kit Español, CLRS Kit Español, `clrs.lib.tst` y 8 grupos |

Los que no están en la tabla, como los de las herramientas y los de los pasos, siguen la misma regla: dos seguidos no repiten tono.

### Las marcas de otros

| Marca | Dónde | De dónde sale |
| --- | --- | --- |
| **Visual Studio Code** | En Descargar, para llevar a su página | [`src/assets/marks/`](../src/assets/marks/), el que trae el propio programa |
| **GitHub** | En Descargar, sobre los enlaces a los repositorios | El de Starlight |

- **No se tocan:** ni los colores de la de Visual Studio Code, ni la forma, ni un fondo detrás. Alrededor queda aire.
- **Sólo para llevar a su sitio**, como piden [las normas de Visual Studio Code](https://code.visualstudio.com/brand). Nunca para presentar CLRS Kit Español, que
  lleva nuestro logo.
- **No forman un rótulo** con el nombre al lado: el título dice qué se recomienda.

Los iconos de la extensión y los de los programas con ventanas son [otro](https://github.com/j-hernandez-dev/clrs-kit-esp/blob/main/docs/development/guide.md#añadir-o-usar-un-icono)
y [otro](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/libraries/gui-appearance.md#6-iconos) banco: cada uno sigue el aspecto del sitio donde se ve.

## 7. Sistema de componentes

Si Starlight ya tiene uno, se usa ése con nuestros colores. Uno propio se hace sólo si no lo hay.

| Componente | Para qué | Cómo es |
| --- | --- | --- |
| **Cabecera** (`Header`) | Ir a cada apartado desde cualquier página | Logo de 40 px (32 en un móvil), «CLRS», los cuatro apartados, el buscador y el selector de tema. Se queda arriba al bajar |
| **Pie** (`Footer`) | Lo que se busca al terminar | [En la estructura](#el-pie) |
| **Selector de sistema** | Elegir Windows o Linux en Descargar | Dos opciones en una caja, con la elegida en blanco. Hay uno, en la banda |
| **Paso** (`.steps`) | Instalar, de un vistazo | Una tarjeta por paso, con su icono y su número grande en la esquina |
| **Tarjeta de herramienta** (`.tool`) | Presentar una herramienta en Inicio | Icono, nombre, una frase y su ilustración. Toda ella se puede pulsar |
| **Ilustración** (`Scene`) | Apoyar una idea | [En las figuras](#las-ilustraciones) |
| **Animación de Inicio** (`CodeToDiagram`) | Enseñar qué hace CLRS | [En las figuras](#la-animación-de-inicio) |
| **Botón principal** (`.button.main`) | La acción de la página | Degradado, texto blanco, 46 px de alto. Uno por pantalla |
| **Botón** (`.button`) | Las demás acciones | Fondo de la página y borde de 1 px. Mide lo mismo |
| **Enlace** | Ir a otro sitio | Azul y subrayado dentro de un texto. En un menú, sin subrayar |
| **Panel** (`.panel`) | Reunir lo que va junto, como los pasos para un sistema | Borde, 24 px por dentro. No se mete uno en otro |
| **Tarjeta** (`CardLink`) | Elegir entre varios destinos | Título, una frase y, si lleva a algún sitio, una flecha. Toda ella se puede pulsar |
| **Banda de descarga** (`.band`) | Lo primero que se descarga, CLRS SDK | [Abajo](#la-banda-de-descarga) |
| **Aviso** (`Aside`) | Sacar algo del texto | Cuatro clases, con [sus colores](#los-avisos). Como mucho, dos seguidos |
| **Nota** (`.note`) | El estado de algo en una página ancha | Fondo y borde azules, sin icono |
| **Código** (`clrs`) | Un programa o un fragmento | Oscuro, con un botón para copiar. Es texto de la página, y no una imagen |
| **Resultado** (`salida`) | Lo que escribe un programa | Pegado debajo de su código, con la palabra «Escribe» |
| **Órdenes** (`terminal`) | Lo que se escribe en la terminal | En azul, sin nada delante, para copiarlo entero |
| **Sesión** (`sesion`) | Una orden y lo que contesta | La orden, detrás de `$`. Lo que sale bien, en verde, y lo que falla, en rojo claro |
| **Código y diagrama** (`Beside`) | Un programa corto y su diagrama de flujo | Uno al lado del otro; en un móvil, uno debajo |
| **Recorrido** (`Flow`) | Por dónde pasa algo | De tres a cinco cajas azules unidas por flechas |
| **Pasos** (`Steps`) | Hacer algo en orden | Numerados. Cada uno, una sola acción |
| **Pestañas** (`Tabs`) | Dos formas de hacer lo mismo, en una lección | Lo que se elige vale para todas las de la página |
| **Tabla** | Comparar o consultar | Cabecera sobre superficie, líneas entre filas. En un móvil, cada fila es una ficha o la tabla se desplaza dentro de su caja |
| **Insignia** (`Badge`) | El estado de una versión | Una palabra: «Estable», «Beta», «Recomendada» |
| **Tarjeta con lista** (`TopicList`) | Llevar a las páginas de un grupo | El icono del tema, un título y sus enlaces, uno por línea |
| **Ficha** | Los datos de una función o de un componente | Nombre y dato en dos columnas, sin bordes, en letra pequeña |
| **Firma** | Cómo se llama a una función | Un bloque de código de una línea, con los colores de la ayuda del editor |
| **Filtro** | Encontrar algo en una lista larga | Un campo sobre la lista, que la acorta al escribir y dice cuántas quedan. No distingue mayúsculas ni acentos |
| **Etiqueta** | De qué clase es una página o una función | Una palabra pequeña en texto suave, encima o a la derecha del título |
| **Panel izquierdo**, **índice** y **paginación** | Moverse por la documentación | [En la estructura](#las-páginas-con-panel) |

### La banda de descarga

Ocupa todo el ancho con el degradado, igual en los dos temas. Lo que lleva encima es blanco, también el foco del teclado. A la izquierda, de arriba abajo:

1. **Su nombre y qué es**, en dos o tres líneas.
2. **Tu sistema:** Windows o Linux. Sale elegido el del equipo de quien mira, o el que eligió la última vez. **Vale para toda la página**, que sólo enseña lo de
   ese sistema. No se vuelve a preguntar más abajo.
3. **Un solo botón**, el de ese sistema, con lo que ocupa: blanco con el texto azul.
4. **La versión y su fecha**, en pequeño, con el enlace para comprobar la descarga.

A la derecha, un programa corto y lo que escribe. En un móvil va debajo.

Después de la banda van los enlaces a las partes de la página: las novedades; los cuatro pasos para instalar; el editor y la extensión, cada uno con su logo; comprobar la
descarga y desinstalar, uno junto al otro; y GitHub, con su marca, la licencia y los repositorios.

Si todavía no hay nada que descargar, en lugar del botón va una nota que lo dice. Nunca un botón apagado.

## 8. Estados e interacciones

| Estado | Cómo se ve |
| --- | --- |
| **Normal** | Lo que se puede pulsar se distingue sin pasar el puntero: es azul, tiene borde o es un menú |
| **Señalado** | Un botón marca su borde o se aclara un poco; una opción de menú se apoya en la superficie; una tarjeta pone su borde azul. Nada se mueve ni crece |
| **Con foco** | Línea de 2 px alrededor, a 2 px de distancia, con `--clrs-focus`. Igual en todo, y sólo al usar el teclado |
| **Activo**: donde se está | Fondo `--clrs-active` y texto azul, en la cabecera y en el panel izquierdo. Lleva `aria-current` |
| **Visitado** | Como los demás |
| **Cargando** | Las páginas llegan hechas, así que no hay. Las imágenes guardan su sitio, y nada salta al llegar |
| **Vacío** | Se dice qué falta y qué se puede hacer: «Nada coincide con “ordnar”. Prueba con otra palabra» |
| **Error** | Qué pasó y una salida. La página que no existe ofrece volver al inicio |
| **Hecho** | Al copiar un código, el botón lo dice un momento, ahí mismo |
| **Deshabilitado** | No se usa. Lo que no se puede hacer no se enseña, o se explica |

### El movimiento

- **Señalar cambia al instante.** Lo que se abre o se cierra se anima en 200 ms.
- **Bajar a una sección** es suave.
- **En Inicio y en Descargar, el contenido aparece al llegar a él** (`Motion`): sube 28 px mientras se aclara, en 0.8 segundos y una sola vez. Lo que entra a la
  vez lo hace por turnos, separados 90 ms. Las ilustraciones se dibujan en ese momento: los trazos se recorren y las piezas salen una a una.
- **Sólo una cosa se mueve sin parar:** [la animación de Inicio](#la-animación-de-inicio). Tiene un botón para pausarla y se detiene al salir de la pantalla.
- **En la documentación no se mueve nada.** Ni ahí ni en ningún sitio hay carruseles, fondos animados ni contadores.
- Si el sistema pide **menos movimiento**, o no hay JavaScript, no hay ninguno y todo está a la vista desde el principio.

### Las reglas

- Lo que se pulsa mide al menos 24 px de lado; los botones y el menú, 40 o más.
- Un enlace a otro sitio se abre en la misma pestaña: quien quiera otra, sabe pedirla.
- No hay ventanas que interrumpan, barras que tapen el contenido ni avisos de cookies, porque no hay cookies.
- El tema elegido se recuerda. Al empezar es el del sistema.

## 9. Estructura y navegación

### El mapa

| Dirección | Apartado |
| --- | --- |
| `/` | **Inicio.** La animación, qué es CLRS, qué son el SDK y la extensión, por qué elegirlo, las herramientas y por dónde empezar |
| `/descargar/` | **Descargar.** La banda, las novedades de la versión, los cuatro pasos, el editor y la extensión, cómo se comprueba, cómo se quita, GitHub y la licencia. Todo, para el sistema elegido |
| `/aprendizaje/` | **Aprendizaje.** El lenguaje en lecciones cortas, los comandos del SDK y las herramientas de CLRS Kit Español |
| `/documentacion/` | **Documentación.** Cómo funciona por dentro y [el catálogo de las bibliotecas](#10-el-catálogo-de-las-bibliotecas) |

- **El sitio no depende de otros.** Lo que explica está escrito en él. No enlaza a los documentos de los repositorios, que pueden cambiar de sitio: sólo a
  la portada de `clrs-sdk` y a la de `clrs-kit-esp`, en Descargar.
- **Las páginas de información**, `/privacidad/` y `/firma-de-codigo/`, no son apartados: se llega a ellas desde [el pie](#el-pie).
- **Las direcciones** son palabras en español, en minúsculas, sin acentos y separadas por guiones. Una publicada no cambia; si tiene que cambiar, la
  antigua lleva a la nueva.
- **No más de tres niveles:** apartado, tema y página.
- **Dos idiomas:** primero el español y después el inglés, que irá en `/en/` con la misma estructura. El código no se traduce: CLRS se escribe en español.

### La cabecera

Los cuatro apartados, en el orden del mapa, con el de la página en la que se está marcado como activo. En un móvil quedan el logo, el buscador, el tema y el
botón del menú. El menú tiene los apartados y, debajo, el panel de aquél en el que se está.

### Aprendizaje

- **Va de menos a más.** Empezar, datos, estructuras de control, subprogramas, arreglos, bibliotecas y archivos, estructuras y memoria. Las bibliotecas van
  antes que las estructuras porque éstas necesitan una.
- **Después, lo que se usa con el lenguaje:** los comandos de CLRS SDK, uno por página y con su utilidad, y las herramientas de CLRS Kit Español, cada una con su
  nombre: Diagrama de flujo, Especificador de requisitos, Explorador de pruebas, Depurador y Analizador de complejidad algorítmica. Inicio las presenta en el
  mismo orden.
- **Una lección explica una cosa** en una pantalla o dos: qué es, un ejemplo que se ejecuta y lo que sorprende. Los detalles de una función están en el
  catálogo.
- **No repite el catálogo ni la teoría del libro.** Lleva a ellos.

### Documentación

El panel izquierdo tiene dos partes:

| Parte | Qué tiene |
| --- | --- |
| **Cómo funciona** | El proyecto, el SDK y la extensión por dentro: qué piezas hay y qué hace cada una. Al final, las **Novedades** |
| **Bibliotecas** | Un filtro, la lista con todas las funciones y las cuatro bibliotecas, plegadas: biblioteca, grupo y función |

**Las novedades** tienen una página por versión, que se titula como ella, «CLRS SDK 4.0.0», con la más reciente primero. Cuenta todos los cambios del historial, en
español y agrupados por lo que cambia, y lleva a la página de cada función. Descargar resume los de la última: una frase y de tres a cinco puntos, con un enlace
**Más información**.

### El pie

- **En las páginas anchas**, el nombre, de 48 px de alto y según el tema, y cuatro listas: el sitio, la instalación, el proyecto en GitHub y la información. No repite lo que ya dice la página.
- **En la documentación**, sólo las dos páginas de información, después de la paginación.

Las de información siempre están en él:

| Página | Qué dice |
| --- | --- |
| **Aviso de privacidad** | Qué datos usan el sitio, el SDK y la extensión, para qué y dónde se quedan. Si algo cambia, se dice ahí antes de aplicarlo, con su fecha |
| **Firma de código** | Qué programas se firman, cómo se crean y quién los aprueba. Lleva también el nombre *Code signing policy* y dos frases en inglés, que son [las que pide SignPath](https://signpath.org/terms) |

Cada afirmación de estas páginas tiene que poder comprobarse en el código o en la configuración del servidor.

### Las páginas anchas

Son las que convencen o resuelven algo de una vez: inicio, descarga, las de información y la de error.

1. **La cabecera de la página:** título, una presentación de dos o tres líneas y la acción. Cabe en la primera pantalla.
2. **Secciones**, cada una con una sola idea: título, entradilla y su contenido. Las separa una línea.
3. **Lo que se ve va con lo que se explica:** dos columnas en una pantalla ancha y una en un móvil, con el texto delante.
4. **Se termina con el siguiente paso**, no con un resumen.

### Las páginas con panel

Son las de Aprendizaje y las de Documentación.

```text
┌──────────────────────────────────────────────────────────────┐
│ Logo  CLRS   Inicio Descargar Aprendizaje Doc.  Buscar   Tema│
├──────────────┬───────────────────────────────┬───────────────┤
│ Panel        │ Migas                         │ En esta página│
│              │ Título                        │               │
│  Apartado    │ Una frase que dice para qué   │  Sección      │
│   · Tema     │                               │  Sección      │
│   · Tema     │ Texto, avisos y código        │               │
│  Apartado    │                               │               │
│              │ ← Anterior        Siguiente → │               │
└──────────────┴───────────────────────────────┴───────────────┘
```

- **Panel izquierdo:** el del apartado en el que se está, en el orden en que se lee. Sus grupos están plegados, y de cada nivel sólo hay uno abierto: el
  de la página que se lee, o el último que se abrió.
- **Migas:** dónde se está, desde el apartado. Cada paso es un enlace, menos el último.
- **Índice:** los apartados de la página, con el que se está leyendo marcado. En un móvil va plegado, bajo la cabecera.
- **Paginación:** la página anterior y la siguiente, con su nombre. En el catálogo, las de su grupo.
- **Una página explica una cosa.** Empieza con una frase que dice para qué sirve, sigue con un ejemplo que se puede copiar y ejecutar, y deja los detalles
  para después.
- **El buscador** está en la cabecera, y se abre también con `Ctrl` + `K`.

## 10. El catálogo de las bibliotecas

Cada función tiene su página. Se llega a ella bajando por el catálogo, como en la referencia de una API: de la biblioteca a su grupo, y del grupo a la
función. Todas las páginas de una clase tienen los mismos apartados en el mismo orden, así que quien ha leído una sabe leerlas todas.

| Nivel | Qué es | Dirección |
| --- | --- | --- |
| **El explorador** | Todas las funciones de las cuatro bibliotecas | `/documentacion/funciones/` |
| **Una biblioteca** | `clrs.lib.std` | `/documentacion/std/` |
| **Un grupo** | Arreglos | `/documentacion/std/arreglos/` |
| **Una función** | `IndiceDe` | `/documentacion/std/indice-de/` |
| **Un componente** | `Boton` | `/documentacion/gui/boton/` |

La dirección de una función no lleva su grupo: puede cambiar de grupo sin que se rompa ningún enlace.

### Los grupos

| Biblioteca | Grupos |
| --- | --- |
| `clrs.lib.std` | Arreglos, matemáticas, cadenas, tipos, archivos y errores |
| `clrs.lib.gui` | Propiedades y eventos, contenedores, ocho de componentes, acciones, y tema y logo |
| `clrs.lib.tst` | Afirmaciones, control, y entrada y salida |
| `clrs.lib.mem` | Memoria manual, propiedad y préstamos, y medición |

### El explorador

- **Un filtro**, que busca en el nombre, en lo que hace y en dónde está.
- **Una tabla:** función, qué hace y dónde está, por orden alfabético.
- Sin JavaScript se ve la tabla entera.

### La página de una biblioteca

1. **Para qué sirve**, en una frase, y la línea que la incluye, para copiar: `incluir "clrs.lib.std"`.
2. **Un ejemplo** completo y corto.
3. **Sus grupos**, cada uno con su icono, lo que reúne y cuántas funciones tiene.
4. **Las reglas** que valen para todas, como desde dónde se cuentan las posiciones.

### La página de un grupo

1. **Qué reúne**, en una o dos frases.
2. **La tabla de sus funciones:** nombre, qué hace y costo.
3. **Lo que comparten**, si hay algo que no se repite en cada una.

### La página de una función

```text
Documentación  ›  clrs.lib.std  ›  Arreglos

Función
IndiceDe
Dice en qué posición está un elemento por primera vez, o un texto
dentro de otro.

┌──────────────────────────────────────────────────────────────────┐
│ Función IndiceDe(arreglo, valor) → Número                        │
└──────────────────────────────────────────────────────────────────┘
Biblioteca    incluir "clrs.lib.std"
Costo         Θ(1) en el mejor caso y Θ(n) en el peor

Parámetros         arreglo   Arreglo o Cadena   Dónde se busca
                   valor     Valor              Lo que se busca
Devuelve           Número.   La posición, desde cero. Si no está, -1
Ejemplo            Un programa completo y lo que escribe
Comentarios        Compara como ==: dos arreglos son iguales sólo si son el mismo
Cuándo falla       El primer argumento no es un arreglo ni una cadena
Consulta también   UltimoIndiceDe, Contiene, IndiceSi, BuscarBinario
```

| Apartado | Qué lleva | Cuándo |
| --- | --- | --- |
| **Definición** | Una frase, la firma, que es la misma que enseña el editor, y la ficha | Siempre |
| **Parámetros** | Nombre, clase y qué es cada uno | Si recibe alguno |
| **Devuelve** | La clase y qué significa, con sus valores especiales | Si devuelve algo |
| **Ejemplo** | Un programa completo, que se puede copiar y ejecutar, y debajo lo que escribe | Siempre |
| **Comentarios** | Los casos que sorprenden | Si los hay |
| **Cuándo falla** | Qué lo provoca | Si puede fallar |
| **Consulta también** | Las parecidas y las que se usan con ella | Siempre |

- **El título** es el nombre tal como se escribe, sin paréntesis. Encima, qué es: función, procedimiento o componente.
- **El costo** va en todas las de la biblioteca estándar, en el mejor y en el peor caso. Es lo que distingue a esta referencia de otras.
- **Las palabras** son las de quien aprende: «dice», «da», «cambia». Los parámetros dicen si lo que reciben cambia.
- **Desde qué versión** se dice sólo si la función llegó después de la 4.0.0.

### La página de un componente

Un componente de ventanas es como una clase: lo que tiene va en su página, y no en una por cada cosa.

1. **Definición**, **parámetros** y **ejemplo**, como los de una función.
2. **Propiedades:** nombre, qué es, qué admite y cuánto vale al crearlo.
3. **Eventos:** cuándo ocurren y qué recibe la función.
4. **Acciones:** las funciones de la biblioteca que se le pueden pedir, cada una con su enlace.
5. **Comentarios** y **Consulta también**.

Lo que tienen todos está en una página aparte, y cada componente lleva a ella.

### De dónde sale

Las páginas se generan con los archivos de [`src/content/catalog/`](../src/content/catalog/), uno por grupo. Cada función tiene ahí sus textos y su ejemplo.
`npm run check` pregunta a CLRS SDK qué funciones hay, qué reciben y qué devuelven, ejecuta cada ejemplo y avisa de lo que no coincida. Así el sitio no
depende de otro repositorio y, aun así, no se queda atrás.

## 11. Figuras, diagramas y capturas

**Se dibuja todo lo que se pueda dibujar.** Una captura sólo va en la lección de una herramienta que es una ventana de VS Code: las pruebas y el depurador.
En Inicio no hay ninguna.

| Qué | Cómo |
| --- | --- |
| **Código y terminal** | Texto de la página. Se ve nítido, se puede copiar y lo lee un lector de pantalla |
| **Figuras** (`Figure`) | SVG, para lo que cuesta explicar con palabras: un arreglo, una llamada, la memoria. Toman los colores del tema, y lo que se mira va en azul |
| **Diagramas de flujo** (`Diagram`) | El SVG que exporta CLRS Kit Español, sin retocar el dibujo, en claro y en oscuro |
| **Ventanas de CLRS Kit Español** (`AppWindow`) | SVG sacado de la ventana de verdad, en claro y en oscuro. Los requisitos y el informe de complejidad |
| **Ilustraciones** (`Scene`) | SVG en [`src/figures/scenes/`](../src/figures/scenes/), para las ideas y las herramientas de Inicio |
| **La animación de Inicio** (`CodeToDiagram`) | Un programa que se convierte en su diagrama y se ejecuta |
| **Capturas** | De la versión que se describe |

### La animación de Inicio

Enseña en unos 20 segundos lo que hace CLRS: un programa se escribe, cada línea viaja hasta su figura del diagrama y el recorrido lo ejecuta, con lo que vale cada
variable.

- **Es verdad:** el programa da ese resultado, y las figuras, sus colores y sus textos son los de CLRS Kit Español.
- **Es oscura en los dos temas**, como el código.
- **En un móvil**, el código y el diagrama ocupan el mismo sitio, y uno se convierte en el otro.
- **Tiene un texto alternativo** que cuenta lo que pasa. Quieta, enseña el final.

### Las ilustraciones

- **Representan, no retratan.** Simplifican una herramienta o una idea, y el texto de al lado lo explica. Por eso un lector de pantalla no las lee.
- **Con los tres tonos** de los iconos, los de los avisos para lo que está bien o mal, y grises. Nunca con valores sueltos: con las clases de `Scene`, que cambian
  con el tema.
- **Miden** 480 × 340 las de las ideas y 300 × 150 las de las herramientas. Su texto se lee también en un móvil.

### Las figuras y las capturas

Para las figuras:

- **Una idea por figura**, y no más de diez piezas.
- **Su texto alternativo cuenta lo que enseña,** con los valores.
- **Miden menos de 480 px de ancho**, para que se lean en un móvil.

Para las capturas:

- **De verdad**, con un programa corto que se entienda. No se retocan ni se inventan.
- **En oscuro**, con un tema corriente de VS Code y sin nada personal a la vista: ni nombres, ni carpetas, ni otras extensiones.
- **Recortadas a lo que se explica.** Se guardan más grandes de lo que se ven, y Astro crea las demás.
- **Con borde** de 1 px y sus esquinas. Sin sombras, sin marcos de portátil y sin inclinarlas.
- **Con un texto alternativo** que diga lo que enseñan, no «captura de pantalla», y un pie si hace falta.
- **Nada de fotos de archivo ni dibujos de relleno.** Lo que ilustra a CLRS es su código, sus figuras y sus herramientas. Un dibujo que se puede quitar sin
  que se entienda menos, sobra.
- **La imagen para compartir** una página mide 1200 × 630: el nombre, el título y el fondo oscuro.

## 12. Accesibilidad

El sitio tiene que cumplir las [WCAG 2.2](https://www.w3.org/TR/WCAG22/) en el nivel AA. En la práctica:

- Todo se puede hacer con el teclado, en el orden en que se lee, y siempre se ve dónde está el foco.
- Lo primero que encuentra el tabulador es **Ir al contenido**.
- Los títulos, las listas, las tablas y los botones son de verdad, y no textos que lo parecen.
- El texto crece hasta el 200 % sin que se pierda nada, y la página funciona a 320 px de ancho sin desplazarse de lado.
- Lo que cuenta una imagen o un color está también en palabras.
- El idioma de la página está declarado, y todo se puede leer sin JavaScript.

## 13. Referencias

Este estándar sale de las maquetas del proyecto y del sitio publicado. Además se estudiaron dos sitios que resuelven lo mismo, un lenguaje con su SDK, su
extensión y su referencia. De ellos se toma la organización, no el aspecto.

**La [página de descarga de .NET](https://dotnet.microsoft.com/es-es/download)**

| Se toma | Cómo queda aquí |
| --- | --- |
| Lo que se descarga es lo primero que se ve | La tarjeta de descarga, en la primera pantalla |
| La página sabe desde qué sistema se mira | El botón de ese sistema va primero |
| La versión y su fecha, junto al botón | Igual, con la suma para comprobarla |
| Una insignia dice si una versión es la recomendada | «Estable», «Beta» o «Recomendada» |
| Lo menos pedido va aparte, sin estorbar | Las demás versiones, en un enlace |
| El SDK y las herramientas del editor, en la misma página | Las dos piezas, en el orden en que se instalan |

**La [documentación de C#](https://learn.microsoft.com/es-es/dotnet/csharp/)** en Microsoft Learn, con su explorador de API

| Se toma | Cómo queda aquí |
| --- | --- |
| Las portadas reúnen los temas en tarjetas con sus enlaces | Las de Aprendizaje y Documentación |
| Aprender y consultar van por separado | Aprendizaje y Documentación |
| Cada página dice de qué clase es | «Función», «Biblioteca» o «Componente», encima del título |
| Espacio de nombres, clase y método | Biblioteca, grupo y función |
| La definición primero: una frase, la firma y los datos | Igual |
| Los mismos apartados, en el mismo orden, en todas | [La página de una función](#la-página-de-una-función) |
| Menú con filtro a un lado, índice de la página al otro | Igual |
| «Se aplica a», con las versiones | Sólo si la función llegó después de la 4.0.0 |

| No se toma | Por qué |
| --- | --- |
| El texto centrado y las tarjetas de varios colores de .NET | Aquí se lee de izquierda a derecha, y el color significa algo |
| Anuncios sobre el título, botones flotantes y encuestas | Nada va por delante de lo que alguien vino a buscar |
| Dos barras de navegación con menús desplegables | Con cuatro enlaces basta una |
| Páginas traducidas por una máquina | Cada idioma lo revisa una persona |
| El ensamblado, la herencia y las sobrecargas | En CLRS no existen: una función tiene una sola forma |
| Sus colores, sus letras y sus dibujos | Son su identidad. La nuestra sale del logo |

Lo que es propio de CLRS: el hexágono, el azul con un solo degradado, el código siempre oscuro, el programa que se convierte en diagrama y una voz que explica
en lugar de vender.

## 14. Cómo se aplica

| Qué | Dónde está |
| --- | --- |
| Los colores, los avisos y los tamaños de los títulos | [`src/styles/theme.css`](../src/styles/theme.css) |
| El foco, los botones, los paneles y los retoques a Starlight | [`src/styles/site.css`](../src/styles/site.css) |
| Las letras | [`astro.config.mjs`](../astro.config.mjs) |
| Los colores del código | [`src/syntax/CodeTheme.mjs`](../src/syntax/CodeTheme.mjs) |
| La cabecera, el pie y las demás piezas propias | [`src/components/`](../src/components/) |
| Los iconos de los temas | [`src/icons/`](../src/icons/), y sus tonos en [`TopicIcon.astro`](../src/components/TopicIcon.astro) |
| Las figuras, los diagramas y las ilustraciones | [`src/figures/`](../src/figures/) |
| Lo que aparece al bajar, y la animación de Inicio | [`Motion.astro`](../src/components/Motion.astro) y [`codeToDiagram.ts`](../src/scripts/codeToDiagram.ts) |
| El orden de los paneles | [`src/data/navigation.ts`](../src/data/navigation.ts) |
| Las lecciones y «Cómo funciona» | [`src/content/docs/`](../src/content/docs/) |
| El catálogo | [`src/content/catalog/`](../src/content/catalog/) |
| Los originales de la marca | [`docs/brand/`](brand/) |

La extensión y los programas con ventanas comparten el logo, pero no este aspecto: la extensión sigue el tema de VS Code, y las ventanas tienen
[el suyo](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/libraries/gui-appearance.md).

### Lo que falta por llevar al sitio

- [ ] La imagen para compartir.
- [ ] Una dirección propia para las descargas desde la terminal, más corta que la de GitHub, cuando se publique la primera versión.
- [ ] La versión en inglés.

### Antes de publicar una página

- [ ] Se ve bien en claro y en oscuro, y a 375, 768 y 1280 px de ancho.
- [ ] Se recorre entera con el tabulador, y siempre se ve el foco.
- [ ] Tiene un solo título de primer nivel, y los demás en orden.
- [ ] Usa los colores y las medidas de este documento, sin valores sueltos.
- [ ] Sus textos siguen [la voz](#la-voz), y lo que afirma es cierto hoy.
- [ ] `npm run check` termina bien: sus ejemplos dan lo que dicen y sus enlaces llevan a algún sitio.
- [ ] Sus imágenes tienen texto alternativo y ninguna enseña datos personales.

## Anexo: la plantilla de la interfaz

[`docs/maquetas/plantilla.html`](maquetas/plantilla.html) enseña este estándar ya dibujado. Es una referencia para quien diseña: no forma parte del
sitio, ni se publica con él.

| Parte | Qué enseña |
| --- | --- |
| **La base** | Los logotipos, los colores de los dos temas con su variable, la letra, el espacio, las esquinas y los iconos |
| **Las piezas** | Botones, campos, paneles, tarjetas, avisos, código, tablas, recorridos, pestañas, figuras y estados |
| **La estructura** | Cabecera, panel, migas, índice, paginación y pie, y los puntos de partida: portada, banda de descarga, sección, página con panel y página de información |

- **Se abre con doble clic**, en cualquier navegador y sin conexión: las letras, los logotipos y los iconos van dentro del archivo.
- **Cada pieza enseña su HTML**, con las mismas clases y variables que el sitio. El tema se elige arriba.
- **Para hacer una maqueta nueva**, se copia el archivo y se quita lo que sobra. Lo que empieza por `sample` sólo sirve para enseñar las piezas.
- **Si cambia un valor o una pieza** de este documento, cambia también en la plantilla. Si no coinciden, vale lo que dice el documento.
