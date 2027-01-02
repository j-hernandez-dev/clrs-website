import { docsLoader } from "@astrojs/starlight/loaders";
import { docsSchema } from "@astrojs/starlight/schema";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const CATALOG = "./src/content/catalog";

/** El que representa un tema: uno de los de `src/icons`, sin extensión. */
const icon = z.string();

/** De qué tipo es algo, y qué es. */
const described = z.tuple([z.string(), z.string()]);

/** Lo que dice la página de una función. Todos los textos admiten `código` y **negrita**. */
const callable = z.strictObject({
    text: z.string(),
    parameters: z.record(z.string(), described).default({}),
    /** Falta en un procedimiento. */
    returns: described.optional(),
    cost: z.string().optional(),
    example: z.string().optional(),
    /** Lo que escribe el ejemplo. Falta si abre ventanas o si necesita otros archivos. */
    output: z.string().optional(),
    notes: z.array(z.string()).default([]),
    errors: z.array(z.string()).default([]),
    see: z.array(z.string()).default([])
});

/** Un componente de ventanas: la función que lo crea, y lo que se puede hacer con él. */
const component = callable.extend({
    /** Nombre, qué es, qué admite y cuánto vale al crearlo. */
    properties: z.array(z.tuple([z.string(), z.string(), z.string(), z.string()])).default([]),
    /** Nombre, qué recibe la función y cuándo ocurre. */
    events: z.array(z.tuple([z.string(), z.string(), z.string()])).default([]),
    /** Las funciones de su biblioteca que se le pueden pedir. */
    actions: z.array(z.string()).default([])
});

export const collections = {
    docs: defineCollection({ loader: docsLoader(), schema: docsSchema() }),
    libraries: defineCollection({
        loader: glob({ base: CATALOG, pattern: "*.yaml" }),
        schema: z.strictObject({
            order: z.number(), name: z.string(),
            icon, text: z.string(), example: z.string(), output: z.string().optional(), rules: z.array(z.string())
        })
    }),
    groups: defineCollection({
        loader: glob({ base: CATALOG, pattern: "*/*.yaml" }),
        schema: z.strictObject({
            order: z.number(), name: z.string(), icon, text: z.string(),
            functions: z.record(z.string(), callable).default({}), components: z.record(z.string(), component).default({})
        })
    })
};
