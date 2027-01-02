import { sdk } from "./releases";

/** Lo más importante de la última versión del SDK, para Descargar. Todo lo demás está en su página de Documentación. Admite `código`. */
const NEWS = {
    version: "4.0.0",
    summary: "Es la primera versión: el compilador, la máquina virtual y las cuatro bibliotecas, en un solo programa que empieza en unos 12 ms.",
    points: [
        ["Errores que se explican", "Dicen en español qué se esperaba y en qué línea, antes de ejecutar. Con `Intentar`, el programa sigue después de un fallo."],
        ["Cuatro bibliotecas", "230 funciones para arreglos, matemáticas, cadenas, archivos, ventanas, pruebas y memoria."],
        ["Ventanas propias", "48 componentes con un solo diseño, en claro y en oscuro, iguales en Windows y en Linux."],
        ["Ejecutables", "`clrs exportar` crea un programa que funciona en un equipo sin nada instalado, desde unos 2 MB."],
        ["Cualquier editor", "Ayuda a escribir y a depurar en todos los que hablan LSP y DAP, no sólo en Visual Studio Code."]
    ]
};

// Así no se publica una versión con las novedades de otra.
if (NEWS.version !== sdk.version) { throw new Error(`Faltan las novedades de CLRS SDK ${sdk.version} en src/data/news.ts.`); }

export const news = { ...NEWS, href: `/documentacion/novedades-sdk-${NEWS.version.replaceAll(".", "-")}/` };
