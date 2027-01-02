---
title: CLRS SDK 4.0.0
description: "La primera versión de CLRS SDK, del 2 de enero de 2027, con todo lo que trae."
---

Es la primera versión de CLRS SDK, publicada el 2 de enero de 2027. Por eso, todo lo que trae es nuevo.

## El lenguaje

- **Lee tus programas y te explica los errores.** Los mensajes están en español, dicen qué se esperaba y reconocen los fallos más comunes.
- **Encuentra los errores antes de ejecutar**, también entre varios archivos: nombres, ámbitos, llamadas, arreglos, punteros, estructuras, métodos y las reglas de
  cada biblioteca. Analiza 1,000 líneas en unos 3.5 ms.
- **Compila a [bytecode](/documentacion/bytecode/)** y lo ejecuta en su propia [máquina virtual](/documentacion/maquina/). Empieza en unos 12 ms.
- **Un campo puede ser [otra estructura](/aprendizaje/estructuras/)**, también de un archivo incluido: `nacimiento: Fecha`. Va dentro, así que `Reservar(Persona)` ya
  reserva su `Fecha`, y se usa con `p.nacimiento.dia = 5` o `p.nacimiento.Mostrar()`.
  - `f = p.nacimiento` da un puntero a esa parte, y [`CopiarMemoria`](/documentacion/mem/copiar-memoria/) la copia entera.
  - Llegar a uno de esos campos cuesta lo mismo que llegar a cualquier otro.
  - Ninguna estructura puede contenerse a sí misma. Las listas y los árboles siguen usando `Puntero`.
  - Las sugerencias, las explicaciones, el cambio de nombres, los avisos de memoria y el depurador siguen lo que va dentro.
- **Da siempre los mismos resultados.** Se compara con miles de programas de los que se conoce el resultado exacto.
- **Sus reglas están escritas**, las del lenguaje y las de las bibliotecas, en el repositorio del SDK.

## La biblioteca estándar

[`clrs.lib.std`](/documentacion/std/) tiene 106 funciones para arreglos, matemáticas, archivos, cadenas, tipos y errores. Ninguna tarda más de lo que dice su
documentación: se mide cada una con datos mucho más grandes.

- **Matemáticas y tipos**
  - [`Techo`](/documentacion/std/techo/) y [`Truncar`](/documentacion/std/truncar/) quitan los decimales de un número, como [`Piso`](/documentacion/std/piso/), y [`Arcotangente2`](/documentacion/std/arcotangente2/) da el ángulo de un punto.
  - [`TipoDe`](/documentacion/std/tipo-de/) dice qué clase de valor es algo.
  - [`ACadenaEnBase`](/documentacion/std/a-cadena-en-base/) y [`LeerEnteroEnBase`](/documentacion/std/leer-entero-en-base/) escriben y leen números enteros en cualquier base, de la 2 a la 36.
  - Las funciones matemáticas dan la misma última cifra en todos los equipos.
- **Cadenas**
  - [`Comparar`](/documentacion/std/comparar/) usa el orden alfabético de [`Ordenar`](/documentacion/std/ordenar/), que es siempre el del español.
  - [`Lineas`](/documentacion/std/lineas/) entiende también los archivos de Windows.
  - [`RellenarInicio`](/documentacion/std/rellenar-inicio/) y [`RellenarFin`](/documentacion/std/rellenar-fin/) alinean columnas, y [`Formatear`](/documentacion/std/formatear/) escribe un número con los decimales que quieras.
  - [`CodificarUTF8`](/documentacion/std/codificar-utf8/) y [`DecodificarUTF8`](/documentacion/std/decodificar-utf8/) convierten un texto en bytes, y al revés.
- **Archivos**
  - [`SobrescribirArchivo`](/documentacion/std/sobrescribir-archivo/) cambia todo el contenido y [`AnexarTexto`](/documentacion/std/anexar-texto/) añade texto al final.
  - [`MoverArchivo`](/documentacion/std/mover-archivo/) y [`CopiarArchivo`](/documentacion/std/copiar-archivo/) nunca sustituyen otro archivo.
  - [`UltimaModificacion`](/documentacion/std/ultima-modificacion/) da la fecha y la hora del último cambio.
  - [`LeerBytes`](/documentacion/std/leer-bytes/) y [`EscribirBytes`](/documentacion/std/escribir-bytes/) trabajan con cualquier archivo.
- **Arreglos**
  - [`Rellenar`](/documentacion/std/rellenar/) crea un arreglo o lo deja como nuevo, y da a cada fila de una matriz su propia copia.
  - [`Ultimo`](/documentacion/std/ultimo/) y [`ExtraerUltimo`](/documentacion/std/extraer-ultimo/) usan un arreglo como una pila, y [`BuscarBinario`](/documentacion/std/buscar-binario/) busca por mitades en uno ordenado.
  - [`Mapear`](/documentacion/std/mapear/), [`Filtrar`](/documentacion/std/filtrar/), [`Reducir`](/documentacion/std/reducir/), [`Alguno`](/documentacion/std/alguno/), [`Todos`](/documentacion/std/todos/) e [`IndiceSi`](/documentacion/std/indice-si/) reciben una función por su nombre, como en `Mapear(A, Doble)`. El depurador puede
    entrar en ella, y sus errores señalan su propia línea.
- **Errores**
  - `Intentar(Retirar, [100, 500])` llama a una función y, si falla, el programa sigue sin perder memoria. [`ObtenerError`](/documentacion/std/obtener-error/) dice por qué falló.
  - [`Asegurar`](/documentacion/std/asegurar/) da un error si una condición no se cumple.
  - [`EscribirError`](/documentacion/std/escribir-error/) escribe en la salida de errores y [`TerminarPrograma`](/documentacion/std/terminar-programa/) acaba el programa con un código.

## Las ventanas

[`clrs.lib.gui`](/documentacion/gui/) crea ventanas propias en Windows y en Linux, con 48 componentes, sus eventos y sus diálogos.

- **Un solo diseño**, en claro y en oscuro, que los lectores de pantalla pueden leer. Una ventana se abre en menos de medio segundo.
- **Un cálculo largo no la congela.**
- **Los archivos se eligen con el diálogo del sistema.** [`ElegirArchivo`](/documentacion/gui/elegir-archivo/) y [`ElegirArchivos`](/documentacion/gui/elegir-archivos/) dan las rutas elegidas, y no abren nada.
- **Cuatro componentes menos habituales:**
  - [`SelectorColor`](/documentacion/gui/selector-color/) elige un color en un panel o con su código.
  - [`BotonMenu`](/documentacion/gui/boton-menu/) abre una lista de acciones en cualquier lugar de la ventana.
  - [`BarraEstado`](/documentacion/gui/barra-estado/) cuenta lo que pasa, en la parte de abajo.
  - [`Medidor`](/documentacion/gui/medidor/) enseña un valor dentro de un intervalo y avisa, con un icono y un color, cuando sale de la zona buena.
- **Tus nombres van primero.** Si tu programa tiene una función que se llama como uno de esos cuatro, se sigue usando la tuya.
- **Los colores.** [`EstablecerTema`](/documentacion/gui/establecer-tema/) admite `"sistema"`, que es el que se usa si no eliges, `"claro"` y `"oscuro"`, y [`ObtenerTema`](/documentacion/gui/obtener-tema/) dice cuál se eligió.
- **El logo de tu programa.** `EstablecerLogo("logo.png")` lo pone en sus ventanas, en la barra de tareas y, en Windows, en el ejecutable que crea `clrs exportar`, que lleva la
  imagen dentro.
  - Admite PNG, JPEG, GIF, BMP, ICO y SVG de cualquier tamaño, y lo ajusta a cada sitio. [`Imagen`](/documentacion/gui/imagen/) también abre archivos ICO.
  - Si el archivo no se puede usar, queda el logo de CLRS. [`ObtenerLogo`](/documentacion/gui/obtener-logo/) da el que se está usando, o `NULO`.

## Las pruebas

[`clrs.lib.tst`](/documentacion/tst/) comprueba tus algoritmos y mide la cobertura: qué partes del código se probaron.

- Están todas las afirmaciones, también [`AfirmarError`](/documentacion/tst/afirmar-error/), los casos de prueba y los límites de tiempo.
- Un archivo con cientos de pruebas se ejecuta en un solo proceso.

## La memoria

[`clrs.lib.mem`](/documentacion/mem/) trae memoria manual, estructuras con métodos, propiedad, préstamos y bloques compartidos.

- Un mal uso es un error que cuenta qué pasó y en qué líneas.
- Los avisos enseñan dónde se liberó, se movió o se prestó el bloque.
- Si un programa acaba sin liberar su memoria, lo dice.

## La terminal

La orden [`clrs`](/aprendizaje/comando/) ejecuta, prueba, compila y exporta:

| Orden | Qué hace |
| --- | --- |
| `clrs programa.clrs` | [Ejecuta](/aprendizaje/ejecutar/) el programa |
| `clrs probar` | Ejecuta [las pruebas](/aprendizaje/probar/) de un archivo |
| `clrs compilar` | Crea un [archivo compilado](/aprendizaje/compilar/) |
| `clrs exportar` | Crea un [ejecutable](/aprendizaje/exportar/) |
| `clrs bytecode` | Muestra [las instrucciones](/aprendizaje/ver-bytecode/) en las que se compila |

## Los ejecutables

`clrs exportar` crea un programa que funciona en un equipo sin nada instalado.

- Ocupa unos 2 MB si es de consola y 17 MB si tiene ventanas. En Windows, uno con ventanas no abre una consola.
- Termina con los mismos códigos que `clrs`: 0, 1 después de un error, o el de [`TerminarPrograma`](/documentacion/std/terminar-programa/).
- Lleva dentro los avisos de las licencias de todo lo que incluye, que se ven con `--licencias`.
- Él y sus ventanas llevan sólo el hexágono del logo, para que nadie los confunda con el SDK.

## Los editores

Cualquier editor puede usar CLRS, porque el SDK habla [los dos protocolos comunes](/documentacion/editores/).

- **`clrs lsp`** ayuda a escribir, también con un programa a medias: errores y avisos, sugerencias, explicaciones, nombres de los parámetros, navegación, jerarquía de
  llamadas, cambio de nombres, formato, correcciones y colores. En un archivo de 1,000 líneas contesta en 3 a 10 ms.
  - Da también el árbol y los errores de un programa o de unas líneas, la función de cada línea, las pruebas de un archivo y el catálogo de las bibliotecas.
- **La ayuda de una función empieza por su firma:** `Función Longitud(estructura) → Número`, `Procedimiento Mostrar(x)` o `Método Persona.Crecer(n) → Lógico`. En las de tu
  programa, el SDK deduce qué devuelve cada una, aunque haya errores, y dice dónde está definida.
- **`clrs dap`** depura programas, pruebas y ventanas: puntos de interrupción con condición, con número de veces o con mensaje, avance paso a paso, pausas, llamadas,
  variables y memoria.
  - El programa se ejecuta en una terminal del editor o, si no puede abrirla, en la consola de depuración.
  - Cuenta también los pasos de un programa, cómo terminó, y el resultado, los pasos y la cobertura de cada prueba.
- **Un programa con ventanas se puede pausar** mientras espera a una persona, y cada respuesta a un evento conserva sus propias llamadas y variables.
- **Un programa que se ejecuta sin depurar** no lleva nada de esto.

## La instalación

Hay [un instalador para Windows y otro para Linux](/descargar/).

- Instalan sólo para tu usuario, sin permisos de administrador, y antes dicen lo que van a cambiar.
- Pueden actualizar el SDK mientras un editor lo está usando.
- Al desinstalar, se quita todo lo que añadieron.
- GitHub crea los paquetes y los instala, los usa y los quita en los dos sistemas antes de publicarlos, con sus sumas SHA-256.
