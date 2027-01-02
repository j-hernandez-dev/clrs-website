// Dibuja en SVG las ventanas propias de CLRS Kit Español: los requisitos y el informe de complejidad. Abre la ventana de verdad en un
// navegador sin pantalla, con un programa de ejemplo, y pasa a SVG cada caja, cada texto y cada trazo que se ve.
//
// Uso, con CLRS SDK instalado y el repositorio de la extensión preparado:
//   EXTENSION=../clrs-kit-esp node scripts/draw-windows.mjs <ruta de Edge o Chromium>
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

import { create } from "fontkitten";

import { REQUIREMENTS_FILES, SORTING, THEMES } from "./window-examples.mjs";

const [browser] = process.argv.slice(2);
const extension = process.env.EXTENSION && path.resolve(process.env.EXTENSION);

if (!browser || !extension) {
    console.error("Falta la ruta del navegador, o EXTENSION con la carpeta de CLRS Kit Español.");
    process.exit(2);
}

const require = createRequire(import.meta.url);
const load = file => import(pathToFileURL(path.join(extension, file)).href);
const OUT = fileURLToPath(new URL("../src/figures/windows/", import.meta.url));
const WIDTH = 1040, HEIGHT = 1000, PATIENCE_MS = 20_000;

const { ComplexityReportController } = await load("extension/controllers/ComplexityReportController.js");
const { RequirementsController } = await load("extension/controllers/RequirementsController.js");
const { complexityReportBuilder, CostAnalysisVisitor } = await load("src/api/host/analysis.js");
const { createVisualizationMessage, decodeVisualizationMessage, WebviewDirection, WebviewMode } = await load("src/api/shared/webview.js");
const { RequirementProjectService } = await load("src/requirements/RequirementProjectService.js");
const { MemorySourceResolver } = await load("test/support/MemorySourceResolver.js");
const { createAnalysisService, programReader } = await load("test/support/ProgramReader.js");
const { trustedTestCapabilities } = await load("test/support/trusted-workspace.js");
const { createViewDriver, withView } = await load("scripts/architecture/view-session.mjs");

/** Las letras del sitio, que también usará la ventana. */
const FONTS = [
    { family: "Inter", file: "inter/files/inter-latin-wght-normal" }, { family: "Inter", file: "inter/files/inter-greek-wght-normal", range: "U+370-3FF" },
    { family: "JetBrains Mono", file: "jetbrains-mono/files/jetbrains-mono-latin-wght-normal" },
    { family: "JetBrains Mono", file: "jetbrains-mono/files/jetbrains-mono-greek-wght-normal", range: "U+370-3FF" }
].map(({ file, ...font }) => ({ ...font, data: readFileSync(require.resolve(`@fontsource-variable/${file}.woff2`)).toString("base64") }));

/** Se ejecuta en la página: devuelve las piezas de la ventana, en el orden en que se pintan. */
function readWindow(height) {
    const view = frames[0], pen = view.document.createElement("canvas").getContext("2d"), pieces = [];
    const round = value => Number(value.toFixed(2));
    const isClear = color => color === "transparent" || /^rgba\(.*, 0\)$/u.test(color);
    const paint = (name, color) => {
        const [, red, green, blue, alpha] = /^rgba\((\d+), (\d+), (\d+), ([\d.]+)\)$/u.exec(color) ?? [];

        return alpha === undefined ? { [name]: color } : { [name]: `rgb(${red},${green},${blue})`, [`${name}-opacity`]: alpha };
    };
    const fade = element => {
        let opacity = 1;

        for (let part = element; part; part = part.parentElement) { opacity *= Number(view.getComputedStyle(part).opacity); }
        return opacity < 1 ? { opacity: round(opacity) } : {};
    };
    const add = (tag, attributes, content = "") => { pieces.push({ tag, attributes, content }); };

    function addText(text, box, style, element) {
        if (box.top >= height || box.bottom <= 0 || !box.width) { return; }
        pen.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const { fontBoundingBoxAscent: rise, fontBoundingBoxDescent: fall } = pen.measureText(text);
        const look = { "font-size": round(parseFloat(style.fontSize)), "font-weight": style.fontWeight, ...paint("fill", style.color), ...fade(element) };

        if (style.writingMode !== "horizontal-tb") {
            const center = `${round(box.left + box.width / 2)} ${round(box.top + box.height / 2)}`;

            add("text", { transform: `translate(${center}) rotate(-90)`, y: round((rise - fall) / 2), "text-anchor": "middle", ...look }, text);
            return;
        }
        const at = { x: round(box.left), y: round(box.top + (box.height - rise - fall) / 2 + rise) };

        // Las fórmulas pasan a trazos: así no necesitan sus letras.
        if (style.fontFamily.includes("KaTeX")) { add("formula", { ...at, family: style.fontFamily.split(",")[0].replaceAll('"', ""), slant: style.fontStyle, ...look }, text); }
        else { add("text", { ...at, ...(/mono/iu.test(style.fontFamily) && { class: "mono" }), textLength: round(box.width), lengthAdjust: "spacingAndGlyphs", ...look }, text); }
    }

    /** Un texto puede ocupar varios renglones: cada uno es una pieza. */
    function readText(node, style, element) {
        const range = view.document.createRange(), lines = [];

        for (let index = 0; index < node.data.length; index++) {
            range.setStart(node, index);
            range.setEnd(node, index + 1);
            const [box] = range.getClientRects(), line = lines.at(-1);

            if (!box || !node.data[index].trim()) { continue; }
            if (line && (style.writingMode !== "horizontal-tb" || Math.abs(box.top - line.top) <= 3)) { line.end = index + 1; }
            else { lines.push({ start: index, end: index + 1, top: box.top }); }
        }
        for (const { start, end } of lines) {
            range.setStart(node, start);
            range.setEnd(node, end);
            addText(node.data.slice(start, end).replace(/\s+/gu, " "), range.getBoundingClientRect(), style, element);
        }
    }

    function readDrawing(svg) {
        for (const shape of svg.querySelectorAll("path, rect, circle, line, polyline, polygon, ellipse")) {
            const style = view.getComputedStyle(shape), { a, b, c, d, e, f } = shape.getScreenCTM();
            const own = Object.fromEntries([...shape.attributes].filter(({ name }) => !["class", "style", "fill", "stroke"].includes(name)).map(({ name, value }) => [name, value]));

            add(shape.localName, {
                ...own, transform: `matrix(${[a, b, c, d, e, f].map(round).join(" ")})`, ...paint("fill", style.fill),
                ...(style.fillOpacity !== "1" && { "fill-opacity": style.fillOpacity }),
                ...(style.stroke !== "none" && { ...paint("stroke", style.stroke), "stroke-width": parseFloat(style.strokeWidth), "stroke-linecap": style.strokeLinecap, "stroke-linejoin": style.strokeLinejoin }),
                ...(style.vectorEffect !== "none" && { "vector-effect": style.vectorEffect }), ...fade(shape)
            });
        }
    }

    function readBox(element, style, { left, top, right, bottom, width, height: tall }) {
        const look = fade(element), radius = Math.min(parseFloat(style.borderTopLeftRadius) || 0, width / 2, tall / 2);
        const sides = ["Top", "Right", "Bottom", "Left"].map(side => ({ size: parseFloat(style[`border${side}Width`]), color: style[`border${side}Color`] }));
        const [{ size, color }] = sides, place = (x, y, across, down) => ({ x: round(x), y: round(y), width: round(across), height: round(down) });

        if (!isClear(style.backgroundColor)) { add("rect", { ...place(left, top, width, tall), ...(radius && { rx: round(radius) }), ...paint("fill", style.backgroundColor), ...look }); }
        if (sides.every(side => side.size === size && side.color === color)) {
            if (size && !isClear(color)) {
                add("rect", { ...place(left + size / 2, top + size / 2, width - size, tall - size), ...(radius && { rx: round(Math.max(0, radius - size / 2)) }), fill: "none", ...paint("stroke", color), "stroke-width": size, ...look });
            }
            return;
        }
        const edges = [thick => [left, top, width, thick], thick => [right - thick, top, thick, tall], thick => [left, bottom - thick, width, thick], thick => [left, top, thick, tall]];

        sides.forEach((side, index) => { if (side.size && !isClear(side.color)) { add("rect", { ...place(...edges[index](side.size)), ...paint("fill", side.color), ...look }); } });
    }

    (function read(element) {
        const style = view.getComputedStyle(element), box = element.getBoundingClientRect();
        // Lo que sólo es para un lector de pantalla mide un punto y se recorta.
        const isSeen = style.visibility !== "hidden" && !(box.width <= 1 && box.height <= 1 && style.overflow !== "visible");

        if (style.display === "none" || element.matches(".katex-mathml, script, style")) { return; }
        if (isSeen && box.bottom > 0 && box.top < height && box.width) { readBox(element, style, box); }
        if (element.localName === "svg") {
            if (isSeen && box.top < height) { readDrawing(element); }
            return;
        }
        if (element.localName === "input" && ["text", "search"].includes(element.type)) {
            pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
            const left = box.left + parseFloat(style.paddingLeft) + parseFloat(style.borderLeftWidth), { width } = pen.measureText(element.placeholder);
            const { fontStyle, fontWeight, fontSize, fontFamily, writingMode } = style;

            addText(element.placeholder, { left, top: box.top, bottom: box.bottom, width, height: box.height },
                { fontStyle, fontWeight, fontSize, fontFamily, writingMode, color: view.getComputedStyle(element, "::placeholder").color }, element);
            return;
        }
        for (const child of element.childNodes) {
            if (child.nodeType === Node.ELEMENT_NODE) { read(child); } else if (child.nodeType === Node.TEXT_NODE && isSeen) { readText(child, style, element); }
        }
    })(view.document.documentElement);

    return pieces;
}

const katex = new Map();

/** El trazo de un texto con una letra de KaTeX. */
function outline(text, { x, y, family, slant, "font-size": size, "font-weight": weight }) {
    const isBold = Number(weight) >= 600, isItalic = slant === "italic", style = isBold ? isItalic ? "BoldItalic" : "Bold" : isItalic ? "Italic" : "Regular";
    const file = path.join(extension, "frontend/node_modules/katex/dist/fonts", `${family}-${style}.ttf`);

    if (!katex.has(file)) { katex.set(file, create(readFileSync(file))); }
    const font = katex.get(file), scale = size / font.unitsPerEm, LETTERS = { moveTo: "M", lineTo: "L", quadraticCurveTo: "Q", bezierCurveTo: "C", closePath: "Z" };
    let left = x, drawn = "";

    for (const sign of text) {
        const glyph = font.glyphForCodePoint(sign.codePointAt(0));

        drawn += glyph.path.commands.map(({ command, args }) => LETTERS[command] + args.map((value, index) => (index % 2 === 0 ? left + value * scale : y - value * scale).toFixed(2)).join(" ")).join("");
        left += glyph.advanceWidth * scale;
    }
    return drawn;
}

const escape = text => String(text).replace(/&/gu, "&amp;").replace(/</gu, "&lt;").replace(/"/gu, "&quot;");

function write({ tag, attributes, content }) {
    const { family, slant, x, y, "font-size": size, "font-weight": weight, ...look } = attributes;
    const [name, shown, inner] = tag === "formula" ? ["path", { d: outline(content, { x, y, family, slant, "font-size": size, "font-weight": weight }), ...look }, ""] : [tag, attributes, content];
    const written = Object.entries(shown).map(([key, value]) => ` ${key}="${escape(value)}"`).join("");

    return inner ? `<${name}${written}>${escape(inner)}</${name}>` : `<${name}${written}/>`;
}

const nothing = () => ({ dispose() {} });
const schedule = callback => { const timer = setTimeout(callback, 0); return { dispose: () => clearTimeout(timer) }; };
const accept = async () => true;
const shared = { capabilities: trustedTestCapabilities, presenter: { present({ error }) { throw error; }, info() {} }, product: { name: "CLRS Kit Español", version: "4.0.0" } };

/** Abre una ventana con su controlador de verdad y guarda sus dos temas. `bottom` dice hasta dónde se dibuja. */
async function draw(name, mode, { ready, bottom, start }) {
    await withView({ browser, mode, size: [WIDTH, HEIGHT] }, ({ url, open }) => open(async command => {
        const driver = createViewDriver(command), { evaluate } = driver, posted = [];
        const panel = { postMessage: message => { posted.push(message); return true; }, onMessage: nothing, onDispose: nothing, setTitle() {}, reveal() {} };
        const { begin, receive } = start(panel);
        const isReady = async () => {
            for (const message of await evaluate("outbox.splice(0)")) { await receive(decodeVisualizationMessage(mode, WebviewDirection.REQUEST, message)); }
            for (const message of posted.splice(0)) { await evaluate(`frames[0].postMessage(${JSON.stringify(createVisualizationMessage(mode, WebviewDirection.RESPONSE, message))}, location.origin)`); }
            return evaluate(`Boolean(frames[0]?.document.querySelector(${JSON.stringify(ready)}))`);
        };

        await driver.navigate(url);
        await driver.until(() => evaluate('typeof outbox === "object"'), "No cargó la página.", PATIENCE_MS);
        await begin();
        await driver.until(isReady, `No se dibujó la ventana «${name}».`, PATIENCE_MS);
        await command("Emulation.setDeviceMetricsOverride", { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
        for (const { family, range, data } of FONTS) {
            await evaluate(`(async () => {
                const bytes = Uint8Array.from(atob("${data}"), sign => sign.charCodeAt(0)).buffer;
                const face = new frames[0].FontFace("${family}", bytes, { weight: "100 900"${range ? `, unicodeRange: "${range}"` : ""} });
                frames[0].document.fonts.add(await face.load());
            })()`);
        }
        for (const [theme, colors] of Object.entries(THEMES)) {
            await evaluate(`(async () => {
                const { documentElement: root, body, fonts } = frames[0].document;
                for (const [name, value] of Object.entries(${JSON.stringify(colors)})) { root.style.setProperty("--vscode-" + name, value); }
                body.className = "vscode-${theme}";
                await new Promise(resolve => setTimeout(resolve, 700));
                await fonts.ready;
            })()`);
            const height = Math.round(await evaluate(`frames[0].document.querySelector(${JSON.stringify(bottom)}).getBoundingClientRect().bottom + 12`));
            const pieces = await evaluate(`(${readWindow})(${height})`);

            writeFileSync(path.join(OUT, `${name}-${theme}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}">\n${pieces.map(write).join("\n")}\n</svg>\n`);
            console.log(`${name}-${theme}.svg: ${pieces.length} piezas.`);
        }
    }));
}

await draw("requirements", WebviewMode.REQUIREMENTS, {
    ready: ".requirement", bottom: ".requirement",
    start(panel) {
        const [main] = Object.keys(REQUIREMENTS_FILES);
        const sourceResolver = Object.fromEntries(["canonicalize", "read", "listDirectory"].map(name => [name, argument => new MemorySourceResolver(REQUIREMENTS_FILES)[name](argument)]));
        const controller = new RequirementsController({
            ...shared, changeMonitor: { onDidChange: nothing },
            projectService: new RequirementProjectService({ readFunctions: text => programReader.readFunctions(text), sourceResolver }),
            host: {
                getActiveSession: () => ({ path: main }), describe: ({ path: file }) => ({ sourceCode: REQUIREMENTS_FILES[file], documentName: path.posix.basename(file), sourcePath: file }),
                findSavedCopy: () => null, onDidMove: nothing, createPanel: () => panel, titleOf: title => title, schedule, revealLocation: accept, savePdf: accept, saveMarkdown: accept
            }
        });

        return { begin: () => controller.open({}), receive: message => controller.handleMessage(message, panel) };
    }
});

await draw("complexity", WebviewMode.REPORT, {
    ready: ".report-formula .katex", bottom: ".growth-chart",
    start(panel) {
        const fileName = "insercion.clrs", uri = `file:///${fileName}`, document = { uri, version: 1, getText: () => SORTING };
        const session = { documentUri: uri, fileName, version: 1, getAnalysisDocument: () => document, metadata: () => ({ uri, fileName, version: 1 }), isForeign: id => id !== `/${fileName}` };
        const controller = new ComplexityReportController({
            ...shared, programReader, reportBuilder: complexityReportBuilder, sourceResolver: { read: () => "" },
            documentAnalysisService: createAnalysisService({ files: () => ({}), analyzeCost: (tree, { semanticModel }) => new CostAnalysisVisitor().costAnalysis(tree, { semanticModel }) }),
            host: { getActiveDocument: () => session, createPanel: () => panel, onDocumentChange: nothing, schedule, revealLocation: accept, savePdf: accept }
        });

        return { begin: () => controller.openReport({}), receive: message => controller.handlePanelMessage(message, panel) };
    }
});
// El servidor de ayuda del SDK sigue abierto.
process.exit(0);
