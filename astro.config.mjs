import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";

import { CODE_THEME } from "./src/syntax/CodeTheme.mjs";
import grammar from "./src/syntax/clrs.tmLanguage.json" with { type: "json" };

/** Las piezas de Starlight que tienen una versión propia. */
const component = name => `./src/components/${name}.astro`;

export default defineConfig({
    site: "https://clrs-lang.org",
    integrations: [
        starlight({
            title: "CLRS",
            logo: { src: "./src/assets/logo.png", alt: "" },
            favicon: "/favicon.png",
            locales: { root: { label: "Español", lang: "es" } },
            customCss: ["./src/styles/theme.css", "./src/styles/site.css"],
            components: {
                ContentPanel: component("ContentPanel"),
                Footer: component("Footer"),
                Header: component("Header"),
                MarkdownContent: component("MarkdownContent"),
                PageTitle: component("PageTitle")
            },
            expressiveCode: {
                themes: [CODE_THEME],
                shiki: { langs: [{ ...grammar, name: "clrs-es", aliases: ["clrs"] }] },
                styleOverrides: { borderRadius: "0.625rem", frames: { shadowColor: "transparent" } }
            },
            // El buscador empieza a servir cuando haya documentación.
            pagefind: false,
            disable404Route: true
        })
    ]
});
