import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";

const require = createRequire(import.meta.url);

/** Lo que dice de una letra un bloque @font-face de su paquete. */
function readFace(block, folder) {
    const value = property => new RegExp(`${property}:\\s*([^;]+);`, "u").exec(block)?.[1].trim();
    const [, file, subset] = /url\(\.\/files\/([\w-]+?-(latin|latin-ext|greek|greek-ext|cyrillic|cyrillic-ext|vietnamese|extra)-wght-\w+\.woff2)\)/u.exec(block) ?? [];

    if (!file) { throw new Error(`No se entiende esta letra de ${folder}:\n${block}`); }
    return {
        src: [{ url: join(folder, "files", file) }], weight: value("font-weight"), style: value("font-style"), display: value("font-display"),
        unicodeRange: value("unicode-range").split(/,\s*/u), meta: { subset }
    };
}

/**
 * Las letras de los paquetes de Fontsource que están instalados. El proveedor «npm» de Astro no reconoce sus alfabetos, y
 * publicaría también los que el sitio no usa.
 */
export const installedFonts = {
    name: "installed",
    resolveFont({ styles, subsets, options }) {
        const fonts = styles.flatMap(style => {
            const path = require.resolve(`${options.package}/${style === "italic" ? "wght-italic" : "wght"}.css`);

            return [...readFileSync(path, "utf8").matchAll(/@font-face\s*\{[^}]*\}/gu)].map(([block]) => readFace(block, dirname(path)));
        });

        return { fonts: fonts.filter(({ meta }) => subsets.includes(meta.subset)) };
    }
};
