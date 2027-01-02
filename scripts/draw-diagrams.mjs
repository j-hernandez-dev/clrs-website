// Exporta los diagramas de flujo de las lecciones, en claro y en oscuro. Abre el panel de verdad de CLRS Kit Español en un navegador sin
// pantalla, le da los colores del sitio y pulsa «Exportar diagrama de flujo».
//
// Uso, con CLRS SDK instalado y el repositorio de la extensión preparado:
//   EXTENSION=../clrs-kit-esp node scripts/draw-diagrams.mjs <ruta de Edge o Chromium>
import { writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { SORTING } from "./window-examples.mjs";

const [browser] = process.argv.slice(2);
const extension = process.env.EXTENSION && path.resolve(process.env.EXTENSION);

if (!browser || !extension) {
    console.error("Falta la ruta del navegador, o EXTENSION con la carpeta de CLRS Kit Español.");
    process.exit(2);
}

const { runPanels } = await import(pathToFileURL(path.join(extension, "scripts/diagram/panel-session.mjs")).href);
const OUT = fileURLToPath(new URL("../src/figures/diagrams/", import.meta.url));

const DIAGRAMS = [
    {
        name: "decision", source: 'nota = 7\n\nsi nota >= 6\n    escribir "Aprobado"\nsino\n    escribir "Repasa"\n',
        label: "Diagrama de flujo de una decisión: según la nota, escribe Aprobado o Repasa"
    },
    {
        name: "while", source: "n = 3\n\nmientras n > 0\n    escribir n\n    n = n - 1\n",
        label: "Diagrama de flujo de un ciclo mientras: pregunta si n es mayor que 0 y, si lo es, escribe n, le resta uno y vuelve a preguntar"
    },
    { name: "for", source: 'para i = 1 hasta 3\n    escribir "Vuelta", i\n', label: "Diagrama de flujo de un ciclo para, de 1 a 3" },
    { name: "insertion-sort", source: SORTING, flow: "function_OrdenarPorInsercion", label: "Diagrama de flujo del ordenamiento por inserción" }
];

/** Los colores del editor de los que salen los del diagrama. */
const THEMES = {
    dark: {
        "editor-background": "#12162a", "editor-foreground": "#e6e9f5", focusBorder: "#8ab8ff", "button-background": "#2f55e4", "button-foreground": "#ffffff",
        "editorWidget-background": "#1a2040", "editorWidget-border": "#4f86f7", "symbolIcon-variableForeground": "#4f86f7",
        "sideBar-background": "#161a2e", "symbolIcon-functionForeground": "#7cc4ff",
        "input-background": "#241c4a", "input-foreground": "#e6e9f5", "editorWarning-foreground": "#c4a1ff",
        "editorHoverWidget-background": "#10291d", "textLink-foreground": "#7fd6a4"
    },
    light: {
        "editor-background": "#f6f7fb", "editor-foreground": "#2b3149", focusBorder: "#1b3f96", "button-background": "#2f55e4", "button-foreground": "#ffffff",
        "editorWidget-background": "#ffffff", "editorWidget-border": "#1f5fd6", "symbolIcon-variableForeground": "#1f5fd6",
        "sideBar-background": "#eaf2ff", "symbolIcon-functionForeground": "#1672c2",
        "input-background": "#f3ecff", "input-foreground": "#2b3149", "editorWarning-foreground": "#7a35e8",
        "editorHoverWidget-background": "#e8f6ee", "textLink-foreground": "#1f8a52"
    }
};

/** El mismo dibujo, con la letra de la página y un identificador que no se repite en ella. */
const adapt = (svg, name, label) => `${svg.replace(/^<\?xml[^>]*>\s*/u, "").replace(/<title.*?<\/title>/u, "").replace(/diagram-[0-9a-f-]{36}/gu, `diagram-${name}`)
    .replace(/ aria-labelledby="[^"]*"/u, ` role="img" aria-label="${label}"`).replace(/ font-family="[^"]*"/u, "").trim()}\n`;

await runPanels({ browser, source: DIAGRAMS[0].source, async exercise(panel) {
    const { driver, state, until, saved } = panel, results = new Map();

    for (const { name, source, flow, label } of DIAGRAMS) {
        if (source !== DIAGRAMS[0].source) { await panel.write(source); }
        if (flow) {
            await state("panel.expectRender()");
            await state(`panel.choose("Flujo visible", ${JSON.stringify(flow)})`);
            await panel.updated();
        }
        for (const [theme, colors] of Object.entries(THEMES)) {
            await state(`(() => { for (const [name, value] of Object.entries(${JSON.stringify(colors)})) { panel.document.documentElement.style.setProperty("--vscode-" + name, value); } })()`);
            await state("new Promise(resolve => setTimeout(resolve, 500))");
            await panel.updated();
            saved.length = 0;
            await driver.click(await state(`panel.center('[aria-label="Exportar diagrama de flujo"]')`));
            await until(() => saved.length > 0, `No se exportó ${name}.`);
            writeFileSync(path.join(OUT, `${name}-${theme}.svg`), adapt(saved[0], `${name}-${theme}`, label));
            results.set(`${name}-${theme}`, true);
        }
    }
    console.log([...results.keys()].join(", "));
    return { results, problems: [] };
} });
// El servidor de ayuda del SDK sigue abierto.
process.exit(0);
