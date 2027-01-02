// Comprueba el sitio construido: que cada enlace lleve a algo que existe, y que los de fuera sean los previstos.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
/** A los repositorios se enlaza sólo por su portada: sus archivos pueden cambiar de sitio. */
const OUTSIDE = [
    /^https:\/\/github\.com\/j-hernandez-dev\/clrs-(?:sdk|kit-esp)$/u, /^https:\/\/github\.com\/j-hernandez-dev\/clrs-(?:sdk|kit-esp)\/releases\/download\/v[\w.-]+\/[\w.-]+$/u,
    /^https:\/\/marketplace\.visualstudio\.com\/items\?itemName=j-hernandez-dev\.clrs-kit-esp$/u, /^https:\/\/code\.visualstudio\.com\/$/u,
    // Los de las páginas de información: quién responde del proyecto, dónde se avisa de un problema y la privacidad de otros servicios.
    /^https:\/\/github\.com\/j-hernandez-dev(?:\/clrs-sdk\/issues)?$/u, /^https:\/\/signpath\.(?:io|org)\/$/u,
    /^https:\/\/docs\.github\.com\/es\/site-policy\/privacy-policies\/github-general-privacy-statement$/u, /^https:\/\/privacy\.microsoft\.com\/privacystatement$/u
];

const problems = new Set(), pages = new Map();
const read = file => {
    if (!pages.has(file)) { pages.set(file, readFileSync(file, "utf8")); }
    return pages.get(file);
};
const files = readdirSync(DIST, { recursive: true }).filter(name => name.endsWith(".html"));
let count = 0;

for (const name of files) {
    const html = read(path.join(DIST, name)), here = `/${name.replaceAll("\\", "/").replace(/index\.html$/u, "")}`;
    const ids = [...html.matchAll(/\sid="([^"]+)"/gu)].map(([, id]) => id), repeated = ids.find((id, index) => ids.indexOf(id) !== index);

    if (repeated) { problems.add(`${here} tiene dos veces el identificador «${repeated}».`); }
    // La dirección canónica de la página de error no es una página.
    for (const [, tag, address] of html.replace(/<link rel="canonical"[^>]*>/u, "").matchAll(/<(a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]*)"/gu)) {
        const url = new URL(address.replaceAll("&amp;", "&"), `https://clrs-lang.org${here}`);

        count++;
        if (url.origin !== "https://clrs-lang.org") {
            if (!OUTSIDE.some(allowed => allowed.test(url.href))) { problems.add(`${here} enlaza a ${url.href}, que no está previsto.`); }
            continue;
        }
        const target = path.join(DIST, decodeURIComponent(url.pathname)), file = existsSync(target) && statSync(target).isDirectory() ? path.join(target, "index.html") : target;

        if (!existsSync(file)) { problems.add(`${here} enlaza a ${url.pathname}, que no existe.`); }
        else if (tag === "a" && url.hash && !read(file).includes(` id="${decodeURIComponent(url.hash.slice(1))}"`)) { problems.add(`${here} enlaza a ${url.pathname}${url.hash}, que no tiene ese apartado.`); }
    }
}
console.log(`${files.length} páginas y ${count} enlaces. ${problems.size === 0 ? "Todos llevan a algún sitio." : `${problems.size} problemas:`}`);
for (const problem of problems) { console.error(`- ${problem}`); }
process.exitCode = problems.size === 0 ? 0 : 1;
