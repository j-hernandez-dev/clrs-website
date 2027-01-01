const plain = (name, patterns = []) => ({ name, scopeName: `text.${name}`, patterns });

/** Lo que escribe un programa. Va pegado al código del que sale. */
const OUTPUT = plain("salida");

/** Sólo órdenes, para copiarlas y escribirlas tal cual. */
const ORDERS = plain("terminal", [{ match: "^.+$", name: "support.function" }]);

/** Una orden, detrás de «$», y lo que contesta la terminal. */
const SESSION = plain("sesion", [
    { match: "^(\\$) (.+)$", captures: { 1: { name: "comment" }, 2: { name: "support.function" } } },
    { match: "^✓.*$", name: "string" },
    { match: "^✕.*$", name: "invalid" },
    { match: "^[●▶─].*$", name: "comment" },
    { match: ";.*$", name: "comment" }
]);

/** CLRS, con las etiquetas de los requisitos que hay en sus comentarios. */
const REQUIREMENTS = plain("requisitos", [
    { begin: "/\\*", end: "\\*/", name: "comment.block", patterns: [{ match: "#[a-z]+", name: "support.function" }] },
    { include: "source.clrs-es" }
]);

export const OUTPUT_GRAMMARS = [OUTPUT, ORDERS, SESSION, REQUIREMENTS];
