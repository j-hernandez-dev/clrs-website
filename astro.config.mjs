import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

import { installedFonts } from "./src/fonts/InstalledFonts.mjs";
import { CODE_THEME } from "./src/syntax/CodeTheme.mjs";
import grammar from "./src/syntax/clrs.tmLanguage.json" with { type: "json" };
import { OUTPUT_GRAMMARS } from "./src/syntax/OutputGrammars.mjs";

/** Las piezas de Starlight que tienen una versión propia. */
const component = name => `./src/components/${name}.astro`;

export default defineConfig({
    site: "https://clrs-lang.org",
    // Una dirección publicada que cambia lleva a la nueva.
    redirects: { "/aprendizaje/panel-de-pruebas/": "/aprendizaje/explorador-de-pruebas/" },
    // Se sirven desde el propio sitio. El navegador baja cada alfabeto sólo si la página lo usa: la Θ es del griego, y → o ≤, de «extra».
    fonts: [
        {
            name: "Inter", cssVariable: "--sl-font", provider: installedFonts, options: { package: "@fontsource-variable/inter" },
            weights: ["100 900"], styles: ["normal", "italic"], subsets: ["latin", "greek"], fallbacks: ["sans-serif"]
        },
        {
            name: "JetBrains Mono", cssVariable: "--sl-font-mono", provider: installedFonts, options: { package: "@fontsource-variable/jetbrains-mono" },
            weights: ["100 800"], styles: ["normal"], subsets: ["latin", "greek", "extra"],
            fallbacks: ["ui-monospace", "Consolas", "monospace"], optimizedFallbacks: false
        }
    ],
    integrations: [
        starlight({
            title: "CLRS",
            logo: { light: "./docs/brand/wordmark-light.svg", dark: "./docs/brand/wordmark-dark.svg", alt: "", replacesTitle: true },
            favicon: "/favicon.png",
            locales: { root: { label: "Español", lang: "es" } },
            customCss: ["./src/styles/theme.css", "./src/styles/site.css"],
            components: {
                ContentPanel: component("ContentPanel"),
                Footer: component("Footer"),
                Head: component("Head"),
                Header: component("Header"),
                MarkdownContent: component("MarkdownContent"),
                PageFrame: component("PageFrame"),
                PageTitle: component("PageTitle"),
                Sidebar: component("Sidebar")
            },
            expressiveCode: {
                themes: [CODE_THEME],
                shiki: { langs: [{ ...grammar, name: "clrs-es", aliases: ["clrs"] }, ...OUTPUT_GRAMMARS] },
                styleOverrides: { borderRadius: "0.625rem", frames: { shadowColor: "transparent" } }
            },
            routeMiddleware: "./src/routeData.ts",
            tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 2 },
            disable404Route: true
        })
    ]
});
