// Comprueba con CLRS SDK lo que afirma el sitio: que cada ejemplo escribe lo que dice, y que el catálogo tiene las mismas
// funciones, con los mismos datos.
//
// Uso:
//   npm run check
//   CLRS=ruta/de/clrs npm run check    Con otro SDK que el instalado
import { spawn, spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parse } from "yaml";

const CONTENT = fileURLToPath(new URL("../src/content/", import.meta.url));
const CLRS = process.env.CLRS ?? "clrs";
const PATIENCE_MS = 30_000;
/** Lo que abre un diálogo y espera a una persona sólo se puede compilar. */
const WAITS = /\b(?:Elegir(?:Alerta|Archivos?|Carpetas?)|GuardarArchivo)\(/u;

const problems = [];
const folder = mkdtempSync(path.join(tmpdir(), "clrs-sitio-"));
const filesIn = (place, extension) => readdirSync(path.join(CONTENT, place), { recursive: true }).map(name => name.replaceAll("\\", "/")).filter(name => extension.test(name));

function run(name, source, ...order) {
    writeFileSync(path.join(folder, name), `${source}\n`);
    const { status, stdout, stderr, error } = spawnSync(CLRS, [...order, name], {
        cwd: folder, encoding: "utf8", timeout: PATIENCE_MS, env: { ...process.env, NO_COLOR: "1" }
    });

    if (error) { throw new Error(`No se pudo ejecutar «${CLRS}»: ${error.message}. Instala CLRS SDK o indica dónde está con la variable CLRS.`); }
    return { status, all: stdout + stderr, shown: shown(stdout) };
}

/** Lo que escribe el programa, sin el encabezado ni el estado de la terminal. */
function shown(output) {
    const [, body = ""] = output.replaceAll("\r", "").split(/^─+$/mu);

    return body.split("\n").slice(2).join("\n").trim();
}

/** Una pregunta al servidor de ayuda del SDK. */
async function ask(method) {
    const server = spawn(CLRS, ["lsp"], { stdio: ["pipe", "pipe", "inherit"] });
    const send = message => { const body = JSON.stringify({ jsonrpc: "2.0", ...message }); server.stdin.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`); };
    let received = Buffer.alloc(0);

    send({ id: 1, method: "initialize", params: { processId: null, rootUri: null, capabilities: {} } });
    send({ method: "initialized", params: {} });
    send({ id: 2, method, params: {} });
    for await (const part of server.stdout) {
        received = Buffer.concat([received, part]);
        for (let start; (start = received.indexOf("\r\n\r\n")) >= 0;) {
            const end = start + 4 + Number(/Content-Length: (\d+)/u.exec(received.toString("latin1", 0, start))[1]);

            if (received.length < end) { break; }
            const message = JSON.parse(received.toString("utf8", start + 4, end));

            received = received.subarray(end);
            if (message.id === 2) { server.kill(); return message.result; }
        }
    }
    throw new Error(`CLRS SDK no contestó a ${method}.`);
}

function checkLessons() {
    let count = 0;

    for (const file of filesIn("docs", /\.mdx?$/u)) {
        for (const [, source, output] of readFileSync(path.join(CONTENT, "docs", file), "utf8").replaceAll("\r", "").matchAll(/```clrs[^\n]*\n(.*?)```\n```salida\n(.*?)\n?```/gsu)) {
            // Lo que escribe la persona no sale en una ejecución sin nadie delante.
            if (/^\s*leer /mu.test(source)) { continue; }
            const { status, shown: written, all } = run("leccion.clrs", source);

            count++;
            if (status !== 0 || written !== output) { problems.push(`${file}: dice\n${output}\ny el ejemplo da\n${all}`); }
        }
    }
    return count;
}

async function checkCatalog() {
    const libraries = new Map((await ask("clrs/catalog")).libraries.map(({ name, functions }) => [name, new Map(functions.map(item => [item.name, item]))]));
    let count = 0;

    for (const file of filesIn("catalog", /^\w+\/.+\.yaml$/u)) {
        const library = `clrs.lib.${file.split("/")[0]}`, known = libraries.get(library), { functions, components } = parse(readFileSync(path.join(CONTENT, "catalog", file), "utf8"));

        for (const [name, { parameters = {}, returns, example, output }] of Object.entries({ ...functions, ...components })) {
            const expected = known?.get(name);

            count++;
            if (!expected) { problems.push(`${file}: «${name}» no está en ${library}.`); continue; }
            known.delete(name);
            if (Object.keys(parameters).join() !== expected.parameters.map(item => item.name).join()) { problems.push(`${name}: sus parámetros son ${expected.parameters.map(item => item.name).join(", ")}.`); }
            if (returns?.[0] !== expected.returns) { problems.push(`${name}: devuelve ${expected.returns ?? "nada"}.`); }
            checkExample(name, library, example, output);
        }
    }
    for (const [library, rest] of libraries) { for (const name of rest.keys()) { problems.push(`Falta «${name}», de ${library}.`); } }
    return count;
}

function checkExample(name, library, example, output) {
    const isTest = library === "clrs.lib.tst", isWindow = library === "clrs.lib.gui";
    // En una prueba, las ventanas no se muestran.
    const [file, source, ...order] = isWindow && !WAITS.test(example)
        ? ["ventana.prueba.clrs", `incluir "clrs.lib.tst"\n${example}\n\nProbarEjemplo()\n    AfirmarVerdadero(VERDAD)`, "probar"]
        : isWindow ? ["ventana.clrs", example, "bytecode"] : isTest ? ["ejemplo.prueba.clrs", example, "probar"] : ["ejemplo.clrs", example];
    const { status, shown: written, all } = run(file, source, ...order);

    if (status !== 0) { problems.push(`${name}: su ejemplo falla.\n${all}`); }
    else if (!isWindow && written !== (output ?? "")) { problems.push(`${name}: dice\n${output}\ny su ejemplo da\n${written}`); }
}

try {
    const lessons = checkLessons(), functions = await checkCatalog();

    console.log(`${lessons} ejemplos de las páginas y ${functions} funciones del catálogo. ${problems.length === 0 ? "Todo coincide." : `${problems.length} problemas:`}`);
    for (const problem of problems) { console.error(`\n- ${problem}`); }
    process.exitCode = problems.length === 0 ? 0 : 1;
} finally { rmSync(folder, { recursive: true, force: true }); }
