# Sistema de Identidad de Marca y Diseño Digital

El estándar con el que se hace [clrs-lang.org](https://clrs-lang.org): cómo es la marca CLRS y cómo se ve, se lee y se usa cada página. Una
página nueva se hace con lo que hay aquí; si necesita algo que no está, primero se añade a este documento.

Los valores están en el código, y son estos mismos: [`theme.css`](../src/styles/theme.css), [`site.css`](../src/styles/site.css) y
[`CodeTheme.mjs`](../src/syntax/CodeTheme.mjs). Si el documento y el sitio no coinciden, uno de los dos tiene un error.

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
| 11 | [Imágenes y capturas](#11-imágenes-y-capturas) |
| 12 | [Accesibilidad](#12-accesibilidad) |
| 13 | [Referencias](#13-referencias) |
| 14 | [Cómo se aplica](#14-cómo-se-aplica) |

## 1. Identidad de marca

CLRS es un lenguaje en español para aprender algoritmos. Tiene la forma del pseudocódigo de *Introducción a los algoritmos*, y se ejecuta:
quien estudia escribe un algoritmo, lo ve avanzar paso a paso y sabe cuánto cuesta.

**La promesa**, en una frase: *Escribe algoritmos como en el libro y míralos funcionar.*

### Los nombres

| Nombre | Qué es | Cómo se escribe |
| --- | --- | --- |
| **CLRS** | El lenguaje y la marca | Siempre en mayúsculas. Son las iniciales de Cormen, Leiserson, Rivest y Stein |
| **CLRS SDK** | El programa que lee, ejecuta y depura | Nunca «SDK CLRS» ni sólo «SDK» la primera vez |
| **CLRS Kit** | La extensión para Visual Studio Code | Nunca «Clrs kit» ni «la extensión CLRS» |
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
| [`wordmark-light.svg`](brand/wordmark-light.svg) | **El nombre**, para fondos claros. El símbolo hace de C | Las portadas de los repositorios, presentaciones y documentos |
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
- Ponerlo en un botón o en cada tarjeta. En una página sale una vez, en la cabecera.

## 3. Sistema de colores

Una base neutra, casi sin color, y un solo acento: el **azul**. El violeta sólo aparece en el degradado. Así, lo que tiene color es lo que se
puede pulsar o lo que pide atención.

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
blanco se lea en todos sus puntos. Sólo lo lleva el botón principal: uno por pantalla.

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

La parte de arriba de las páginas anchas tiene un velo de `--clrs-active` que se apaga hacia abajo. Es el único fondo que no es liso.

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

Las dos tienen licencia OFL. Se sirven desde el propio sitio, nunca desde otro: una página de CLRS no avisa a nadie de quién la visita. Mientras
llegan, o si fallan, se ve la letra del sistema (`-apple-system`, `Segoe UI`, `Roboto`… y `ui-monospace`, `Consolas`…).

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
| Código en una frase | 0.875 veces el de la frase | 400 | |

### Las reglas

- **Un solo título de primer nivel por página**, y los demás en orden, sin saltarse ninguno.
- **Las líneas no pasan de unos 75 caracteres:** 45 rem en la documentación y 44 en una entradilla.
- **Los títulos grandes** van algo más juntos (−0.02 em) y repartidos por igual entre sus líneas (`text-wrap: balance`).
- **A la izquierda.** Ni texto justificado ni párrafos centrados.
- **Negrita** para lo que se busca con la vista; *cursiva* para el título de un libro. Ni subrayado que no sea un enlace, ni frases en mayúsculas.
- **Con letra de código**, lo que se escribe tal cual: `Longitud(A)`, `clrs exportar`, `programa.clrs`.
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
| Menú lateral | 18.75 rem (300 px) |
| Alto de la cabecera | 64 px; 56 en un móvil |

| Esquinas | En |
| --- | --- |
| 4 px | Código en una frase |
| 6 px | Opciones de un menú |
| 8 px | Botones y campos |
| 10 px | Avisos, tarjetas, bloques de código y capturas pequeñas |
| 14 px | Paneles, tablas y capturas grandes |

- **Líneas, no sombras.** Una caja se distingue por un borde de 1 px. Sólo tiene sombra lo que flota sobre la página: un menú abierto o el buscador.
- **Cuándo cambia la página:** a 30 rem se recoge la cabecera; a 45, las tablas anchas pasan a ser fichas; a 50 aparece el menú lateral, y a 72, el
  índice de la página. Entre medias, las columnas se reparten solas según lo que quepa.

## 6. Iconos de la interfaz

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

Los iconos de la extensión y los de los programas con ventanas son [otro](https://github.com/j-hernandez-dev/clrs-kit-esp/blob/main/docs/development/guide.md#añadir-o-usar-un-icono)
y [otro](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/libraries/gui-appearance.md#6-iconos) banco: cada uno sigue el aspecto del sitio donde se ve.

## 7. Sistema de componentes

Si Starlight ya tiene uno, se usa ése con nuestros colores. Uno propio se hace sólo si no lo hay.

| Componente | Para qué | Cómo es |
| --- | --- | --- |
| **Cabecera** (`Header`) | Ir a cada apartado desde cualquier página | Logo de 40 px (32 en un móvil), «CLRS», hasta cinco enlaces y el selector de tema. Se queda arriba al bajar |
| **Pie** (`Footer`) | Lo que se busca al terminar | Una línea sobre la licencia y los enlaces a la descarga, al código y a los problemas |
| **Botón principal** (`.button.main`) | La acción de la página | Degradado, texto blanco, 46 px de alto. Uno por pantalla |
| **Botón** (`.button`) | Las demás acciones | Fondo de la página y borde de 1 px. Mide lo mismo |
| **Enlace** | Ir a otro sitio | Azul y subrayado dentro de un texto. En un menú, sin subrayar |
| **Panel** (`.panel`) | Reunir lo que va junto, como los pasos para un sistema | Borde, 24 px por dentro. No se mete uno en otro |
| **Tarjeta** (`Card`, `LinkCard`) | Elegir entre varios destinos | Título, una frase y, si lleva a algún sitio, una flecha. Toda ella se puede pulsar |
| **Tarjeta de descarga** (`.pieces`) | Una pieza que se descarga | [Abajo](#la-tarjeta-de-descarga) |
| **Aviso** (`Aside`) | Sacar algo del texto | Cuatro clases, con [sus colores](#los-avisos). Como mucho, dos seguidos |
| **Nota** (`.note`) | El estado de algo en una página ancha | Fondo y borde azules, sin icono |
| **Código** (`Code`) | Un programa o un fragmento | Oscuro, con un botón para copiar. Con más de una parte, un título con el nombre del archivo |
| **Terminal** (`Code`, `frame="terminal"`) | Órdenes y lo que contestan | Las órdenes, en azul; lo que sale bien, en verde |
| **Pasos** (`Steps`) | Hacer algo en orden | Numerados. Cada uno, una sola acción |
| **Pestañas** (`Tabs`) | Lo mismo para varios sistemas | Windows primero. Lo que se elige vale para todas las de la página |
| **Tabla** | Comparar o consultar | Cabecera sobre superficie, líneas entre filas. En un móvil, cada fila es una ficha o la tabla se desplaza dentro de su caja |
| **Insignia** (`Badge`) | El estado de una versión | Una palabra: «Estable», «Beta», «Recomendada» |
| **Tarjeta con lista** | Llevar a varias páginas de un tema | Un título y hasta seis enlaces, uno por línea |
| **Ficha** | Los datos de una función o de un componente | Nombre y dato en dos columnas, sin bordes, en letra pequeña |
| **Firma** | Cómo se llama a una función | Un bloque de código de una línea, con los colores de la ayuda del editor |
| **Filtro** | Encontrar algo en una lista larga | Un campo sobre la lista, que la acorta al escribir y dice cuántas quedan |
| **Etiqueta** | De qué clase es una página o una función | Una palabra pequeña en texto suave, encima o a la derecha del título |
| **Menú lateral**, **índice** y **paginación** | Moverse por la documentación | [En la estructura](#las-páginas-de-documentación) |

### La tarjeta de descarga

Hay una por pieza, CLRS SDK y CLRS Kit, numeradas en el orden en que se instalan. De arriba abajo:

1. **Su nombre** y, si hace falta, una insignia con su estado.
2. **Qué es**, en una frase.
3. **Un botón por sistema**, con lo que ocupa. El del equipo de quien mira va primero y es el principal.
4. **La versión y su fecha**, en pequeño.
5. **Enlaces:** comprobar la descarga, los cambios de la versión y las demás versiones.

Si todavía no hay nada que descargar, en lugar del botón va una nota que lo dice. Nunca un botón apagado.

## 8. Estados e interacciones

| Estado | Cómo se ve |
| --- | --- |
| **Normal** | Lo que se puede pulsar se distingue sin pasar el puntero: es azul, tiene borde o es un menú |
| **Señalado** | Un botón marca su borde o se aclara un poco; una opción de menú se apoya en la superficie; una tarjeta pone su borde azul. Nada se mueve ni crece |
| **Con foco** | Línea de 2 px alrededor, a 2 px de distancia, con `--clrs-focus`. Igual en todo, y sólo al usar el teclado |
| **Activo**: donde se está | Fondo `--clrs-active` y texto azul, en la cabecera y en el menú lateral. Lleva `aria-current` |
| **Visitado** | Como los demás |
| **Cargando** | Las páginas llegan hechas, así que no hay. Las imágenes guardan su sitio, y nada salta al llegar |
| **Vacío** | Se dice qué falta y qué se puede hacer: «Nada coincide con “ordnar”. Prueba con otra palabra» |
| **Error** | Qué pasó y una salida. La página que no existe ofrece volver al inicio |
| **Hecho** | Al copiar un código, el botón lo dice un momento, ahí mismo |
| **Deshabilitado** | No se usa. Lo que no se puede hacer no se enseña, o se explica |

### El movimiento

- **Señalar cambia al instante.** Sólo se anima lo que se abre o se cierra, en 200 ms.
- **Bajar a una sección** es suave.
- Si el sistema pide **menos movimiento**, no hay ninguno.
- **Nada se mueve solo:** ni carruseles, ni fondos animados, ni contadores.

### Las reglas

- Lo que se pulsa mide al menos 24 px de lado; los botones y el menú, 40 o más.
- Un enlace a otro sitio se abre en la misma pestaña: quien quiera otra, sabe pedirla.
- No hay ventanas que interrumpan, barras que tapen el contenido ni avisos de cookies, porque no hay cookies.
- El tema elegido se recuerda. Al empezar es el del sistema.

## 9. Estructura y navegación

### El mapa

| Dirección | Apartado | Estado |
| --- | --- | --- |
| `/` | **Inicio.** Qué es CLRS, en una pantalla, y a partir de ahí lo que enseña | Hecho |
| `/descargar/` | **Descargar.** CLRS SDK y CLRS Kit: bajarlos, instalarlos, comprobarlos y quitarlos | Hecho |
| `/documentacion/` | **Documentación.** [La portada](#la-portada-de-la-documentación) que lleva a todo lo que sigue | Por hacer |
| `/guia/` | **Guía.** El lenguaje, desde la primera línea | Por hacer |
| `/lenguaje/` | **Referencia del lenguaje.** Instrucciones, operadores, valores y errores | Por hacer |
| `/bibliotecas/` | **Bibliotecas.** [El catálogo](#10-el-catálogo-de-las-bibliotecas), función por función | Por hacer |
| `/herramientas/` | **Herramientas.** El comando `clrs`, los diagramas, la complejidad, el depurador, las pruebas y los requisitos | Por hacer |
| `/arquitectura/` | **Arquitectura.** Cómo están hechos el SDK y la extensión | Por hacer |

- **Las direcciones** son palabras en español, en minúsculas, sin acentos y separadas por guiones. Una publicada no cambia; si tiene que cambiar, la
  antigua lleva a la nueva.
- **No más de tres niveles:** apartado, tema y página.
- **Dos idiomas:** primero el español y después el inglés, que irá en `/en/` con la misma estructura. El código no se traduce: CLRS se escribe en español.

### Las clases de página

Cada página de la documentación es de una sola clase, y lo dice su etiqueta. Mezclarlas es lo que hace que una página no sirva ni para aprender ni
para consultar.

| Clase | A qué responde | Ejemplo |
| --- | --- | --- |
| **Introducción** | ¿Qué es y por dónde empiezo? | Un paseo por CLRS |
| **Guía** | ¿Cómo se hace esto? | Ordenar un arreglo |
| **Concepto** | ¿Por qué funciona así? | Cuándo se copia un arreglo |
| **Referencia** | ¿Qué recibe y qué devuelve exactamente? | `IndiceDe` |

### La cabecera

Los enlaces van en este orden: Documentación, Bibliotecas, Descargar y GitHub. Bibliotecas está también en la portada de la documentación, pero es lo que
más se consulta. Un apartado sale cuando tiene algo que leer, y el de la página en la que se está se marca como activo. En un móvil quedan el logo, el
botón del menú y el tema, y los enlaces pasan al menú.

### Las páginas anchas

Son las que convencen o resuelven algo de una vez: inicio, descarga y la de error.

1. **La cabecera de la página:** título, una presentación de dos o tres líneas y la acción. Cabe en la primera pantalla.
2. **Secciones**, cada una con una sola idea: título, entradilla y su contenido. Las separa una línea.
3. **Lo que se ve va con lo que se explica:** dos columnas en una pantalla ancha y una en un móvil, con el texto delante.
4. **Se termina con el siguiente paso**, no con un resumen.

### La portada de la documentación

Ocupa todo el ancho, sin menú lateral. Es para quien no sabe todavía qué página busca:

| Bloque | Qué lleva |
| --- | --- |
| **Encabezado** | «Documentación de CLRS», una frase y el buscador, sobre el velo de las páginas anchas |
| **Accesos directos** | Hasta seis, en dos filas, cada uno con su etiqueta encima: *Introducción* · Un paseo por CLRS; *Referencia* · `clrs.lib.std`; *Novedades* · Qué cambió |
| **Aprender** | Tarjetas con lista: primeros pasos, el lenguaje, algoritmos, programas con ventanas |
| **Consultar** | Tarjetas con lista: el lenguaje, las cuatro bibliotecas, el comando `clrs`, CLRS Kit |
| **Por dentro** | Tarjetas con lista: el SDK, la extensión |

### Las páginas de documentación

```text
┌──────────────────────────────────────────────────────────────┐
│ Logo  CLRS    Documentación  Bibliotecas  Descargar      Tema│
├──────────────┬───────────────────────────────┬───────────────┤
│ Menú lateral │ Migas                         │ En esta página│
│              │ Título                        │               │
│  Apartado    │ Una frase que dice para qué   │  Sección      │
│   · Tema     │                               │  Sección      │
│   · Tema     │ Texto, avisos y código        │               │
│  Apartado    │                               │               │
│              │ ← Anterior        Siguiente → │               │
└──────────────┴───────────────────────────────┴───────────────┘
```

- **Menú lateral:** sólo el del apartado en el que se está, en el orden en que se lee. Dos niveles como mucho, y el que se lee, abierto y a la vista.
- **Migas:** dónde se está, desde el apartado. Cada paso es un enlace, menos el último.
- **Índice:** los títulos de la página, con el que se está leyendo marcado. En un móvil va plegado, bajo la cabecera.
- **Paginación:** la página anterior y la siguiente, con su nombre.
- **Una página explica una cosa.** Empieza con una frase que dice para qué sirve, sigue con un ejemplo que se puede copiar y ejecutar, y deja los detalles
  para después.
- **El buscador** está en la cabecera, y se abre también con `Ctrl` + `K`.

## 10. El catálogo de las bibliotecas

Cada función tiene su página. Se llega a ella bajando por el catálogo, como en la referencia de una API: de la biblioteca a su grupo, y del grupo a la
función. Todas las páginas de una clase tienen los mismos apartados en el mismo orden, así que quien ha leído una sabe leerlas todas.

| Nivel | Qué es | Dirección |
| --- | --- | --- |
| **El explorador** | Todas las funciones de las cuatro bibliotecas | `/bibliotecas/` |
| **Una biblioteca** | `clrs.lib.std` | `/bibliotecas/std/` |
| **Un grupo** | Arreglos | `/bibliotecas/std/arreglos/` |
| **Una función** | `IndiceDe` | `/bibliotecas/std/indice-de/` |
| **Un componente** | `Boton` | `/bibliotecas/gui/boton/` |

La dirección de una función no lleva su grupo: puede cambiar de grupo sin que se rompa ningún enlace.

### Los grupos

| Biblioteca | Grupos |
| --- | --- |
| `clrs.lib.std` | Arreglos, matemáticas, archivos, cadenas, tipos y errores |
| `clrs.lib.gui` | Funciones generales, ventanas y diálogos, botones, escribir, elegir, menús y navegación, organizar, mostrar datos e informar |
| `clrs.lib.tst` | Afirmaciones, control, y entrada y salida |
| `clrs.lib.mem` | Memoria manual, propiedad y préstamos, y medición. Lo que añade al lenguaje, como sus tipos y los métodos, va en la página de la biblioteca |

### El explorador

- **Un filtro**, que busca en el nombre y en lo que hace, sin distinguir mayúsculas ni acentos, y dice cuántas quedan.
- **Un selector** de biblioteca. Al entrar están todas.
- **Una tabla:** función, biblioteca, grupo y qué hace, en una línea. Por orden alfabético.
- Sin JavaScript se ve la tabla entera.

### La página de una biblioteca

1. **Para qué sirve**, en una frase, y la línea que la incluye, para copiar: `incluir "clrs.lib.std"`.
2. **Un ejemplo** completo y corto.
3. **Sus grupos**, cada uno con lo que reúne y cuántas funciones tiene.
4. **Las reglas** que valen para todas, como desde dónde se cuentan las posiciones.

### La página de un grupo

1. **Qué reúne**, en una o dos frases.
2. **La tabla de sus funciones:** nombre, qué hace y costo.
3. **Lo que comparten**, si hay algo que no se repite en cada una.

### La página de una función

```text
Bibliotecas  ›  clrs.lib.std  ›  Arreglos

IndiceDe                                                        Función
Obtiene el índice donde un elemento está por primera vez, o un texto
dentro de otro. Si no está, devuelve -1.

Biblioteca    clrs.lib.std
Grupo         Arreglos
Costo         Θ(1) en el mejor caso, Θ(n) en el peor

┌──────────────────────────────────────────────────────────────────┐
│ Función IndiceDe(arreglo, valor) → Número                 Copiar │
└──────────────────────────────────────────────────────────────────┘

Parámetros         arreglo   Arreglo o Cadena   Dónde se busca
                   valor     Valor              Lo que se busca
Devuelve           Número    La posición, desde 0, o -1 si no está
Ejemplo            Un programa completo y lo que escribe
Comentarios        Compara como ==: dos arreglos son iguales si son el mismo
Errores            Si lo primero no es un arreglo ni una cadena
Consulta también   UltimoIndiceDe, Contiene, IndiceSi, BuscarBinario
```

| Apartado | Qué lleva | Cuándo |
| --- | --- | --- |
| **Definición** | Una frase, la ficha y la firma, que es la misma que enseña el editor | Siempre |
| **Parámetros** | Nombre, clase y qué es cada uno | Si recibe alguno |
| **Devuelve** | La clase y qué significa, con sus valores especiales | Si devuelve algo |
| **Ejemplo** | Un programa completo, que se puede copiar y ejecutar, y debajo lo que escribe | Siempre |
| **Comentarios** | Los casos que sorprenden | Si los hay |
| **Errores** | Cuándo falla y qué dice | Si puede fallar |
| **Consulta también** | Las parecidas y las que se usan con ella | Siempre |

- **El título** es el nombre tal como se escribe, sin paréntesis. A su derecha, qué es: función, procedimiento, componente o tipo.
- **El costo** va siempre, en el mejor y en el peor caso. Es lo que distingue a esta referencia de otras.
- **Desde qué versión** se dice sólo si la función llegó después de la 4.0.0.

### La página de un componente

Un componente de ventanas es como una clase: lo que tiene va en su página, y no en una por cada cosa.

1. **Definición:** una frase, la ficha y la firma de la función que lo crea.
2. **Ejemplo**, con una captura en claro y otra en oscuro.
3. **Propiedades:** nombre, qué es, qué admite y cuánto vale al crearlo. Cada una tiene su enlace, como `/bibliotecas/gui/boton/#icono`.
4. **Eventos:** cuándo ocurren y qué recibe la función.
5. **Acciones.**
6. **Comentarios** y **Consulta también**.

### El menú del catálogo

Encima están el selector de biblioteca y el filtro. Debajo, los grupos, plegados menos el que se lee, con sus funciones por orden alfabético. Si algún día
se documenta más de una versión del lenguaje, su selector va aquí, el primero.

### De dónde sale

**Las páginas del catálogo no se escriben a mano.** Se generan al construir el sitio con lo que ya sabe CLRS SDK:

| Dato | De dónde |
| --- | --- |
| Nombre, parámetros, qué devuelve y qué hace | El [catálogo](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/tools/editors.md#lo-que-no-está-en-lsp) que da `clrs lsp` |
| Grupo, costo, ejemplos, comentarios y errores | Los [documentos de las bibliotecas](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/README.md) |

Así una función nueva aparece sola y ninguna explicación se queda atrás. Lo que falte o esté mal se corrige en el SDK, no en el sitio.

El SDK todavía no tiene todo lo que pide una página. Le faltan, función por función, un ejemplo con su resultado, qué es cada parámetro y de qué clase, y
cuándo falla. Los componentes de ventanas están más cerca: ya tienen sus propiedades, sus eventos y sus acciones.

## 11. Imágenes y capturas

- **Capturas de verdad**, de la versión que se describe, con un programa corto que se entienda. No se retocan ni se inventan.
- **En oscuro**, con un tema corriente de VS Code y sin nada personal a la vista: ni nombres, ni carpetas, ni otras extensiones.
- **Recortadas a lo que se explica.** Se guardan más grandes de lo que se ven, y Astro crea las demás.
- **Con borde** de 1 px y sus esquinas. Sin sombras, sin marcos de portátil y sin inclinarlas.
- **Con un texto alternativo** que diga lo que enseñan, no «captura de pantalla», y un pie si hace falta.
- **Nada de fotos de archivo ni dibujos de relleno.** Lo que ilustra a CLRS es su código, sus diagramas y su informe.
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
| Una portada con accesos directos y tarjetas de enlaces | [La portada de la documentación](#la-portada-de-la-documentación) |
| Cada página dice de qué clase es | [Las clases de página](#las-clases-de-página) |
| Espacio de nombres, clase y método | Biblioteca, grupo y función |
| La definición primero: datos, una frase y la firma | La ficha y la firma, antes que nada |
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

Lo que es propio de CLRS: el hexágono, el azul con un solo degradado, el código siempre oscuro, las capturas de sus herramientas y una voz que explica
en lugar de vender.

## 14. Cómo se aplica

| Qué | Dónde está |
| --- | --- |
| Los colores, los avisos y los tamaños de los títulos | [`src/styles/theme.css`](../src/styles/theme.css) |
| El foco, los botones, los paneles y los retoques a Starlight | [`src/styles/site.css`](../src/styles/site.css) |
| Los colores del código | [`src/syntax/CodeTheme.mjs`](../src/syntax/CodeTheme.mjs) |
| La cabecera, el pie y las demás piezas propias | [`src/components/`](../src/components/) |
| Los originales de la marca | [`docs/brand/`](brand/) |

La extensión y los programas con ventanas comparten el logo, pero no este aspecto: la extensión sigue el tema de VS Code, y las ventanas tienen
[el suyo](https://github.com/j-hernandez-dev/clrs-sdk/blob/main/docs/libraries/gui-appearance.md).

### Lo que falta por llevar al sitio

- [ ] Inter y JetBrains Mono. Hoy se ve la letra del sistema.
- [ ] La portada y las páginas de documentación, con las etiquetas, las migas y el buscador.
- [ ] El catálogo de las bibliotecas: [lo que falta en el SDK](#de-dónde-sale), el generador, el explorador, el menú con filtro, la ficha y la firma.
- [ ] Los enlaces de la cabecera que faltan y, con ellos, el menú en un móvil.
- [ ] Las insignias y los enlaces a las demás versiones en la descarga, cuando se publique la primera.
- [ ] La imagen para compartir.

### Antes de publicar una página

- [ ] Se ve bien en claro y en oscuro, y a 375, 768 y 1280 px de ancho.
- [ ] Se recorre entera con el tabulador, y siempre se ve el foco.
- [ ] Tiene un solo título de primer nivel, y los demás en orden.
- [ ] Usa los colores y las medidas de este documento, sin valores sueltos.
- [ ] Sus textos siguen [la voz](#la-voz), y lo que afirma es cierto hoy.
- [ ] Sus ejemplos se ejecutan y dan lo que dicen.
- [ ] Sus imágenes tienen texto alternativo y ninguna enseña datos personales.
