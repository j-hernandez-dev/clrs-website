import type { StarlightRouteData } from "@astrojs/starlight/route-data";
import { getCollection } from "astro:content";

import { getLibraries } from "./catalog";

type SidebarEntry = StarlightRouteData["sidebar"][number];
export type SidebarGroup = Extract<SidebarEntry, { type: "group" }>;
export type SidebarLink = Extract<SidebarEntry, { type: "link" }>;

/** Un grupo de páginas, con el icono que lo representa: uno de `src/icons`. */
export type TopicGroup = SidebarGroup & { icon: string };

/** Los apartados del sitio, en el orden de la cabecera. */
export const SECTIONS = [
    { href: "/", label: "Inicio" },
    { href: "/descargar/", label: "Descargar" },
    { href: "/aprendizaje/", label: "Aprendizaje" },
    { href: "/documentacion/", label: "Documentación" }
];

/** Las lecciones, en el orden en que se leen. */
const LESSONS = [
    { label: "Empezar", icon: "flag", pages: ["que-es", "primer-programa", "forma"] },
    { label: "Datos", icon: "values", pages: ["variables", "tipos", "operaciones", "entrada-salida"] },
    { label: "Estructuras de control", icon: "branch", pages: ["condiciones", "mientras", "para"] },
    { label: "Subprogramas", icon: "function", pages: ["funciones", "procedimientos", "alcance", "recursion", "orden-superior"] },
    { label: "Arreglos", icon: "array", pages: ["arreglos", "recorrer", "matrices"] },
    { label: "Bibliotecas y archivos", icon: "books", pages: ["bibliotecas", "archivos", "errores"] },
    { label: "Estructuras y memoria", icon: "records", pages: ["estructuras", "metodos", "memoria"] },
    { label: "Comandos de CLRS SDK", icon: "terminal", pages: ["comando", "ejecutar", "probar", "exportar", "compilar", "ver-bytecode", "servidores"] },
    { label: "Herramientas de CLRS Kit Español", icon: "toolbox", pages: ["diagrama-de-flujo", "requisitos", "explorador-de-pruebas", "depurador", "complejidad"] }
];

/** Cómo está hecho CLRS. */
const ARCHITECTURE = [
    { label: "General", icon: "layers", pages: ["proyecto", "camino"] },
    { label: "CLRS SDK", icon: "package", pages: ["sdk", "compilador", "bytecode", "maquina", "ventanas", "editores"] },
    { label: "CLRS Kit Español", icon: "extension", pages: ["kit", "kit-sdk", "kit-diagramas", "kit-complejidad"] },
    // Una página por versión, con la más reciente primero.
    { label: "Novedades", icon: "sparkles", pages: ["novedades-sdk-4-0-0"] }
];

const link = (label: string, href: string, attrs: SidebarLink["attrs"] = {}): SidebarLink => ({ type: "link", label, href, isCurrent: false, badge: undefined, attrs });
const group = (label: string, entries: SidebarEntry[]): SidebarGroup => ({ type: "group", label, entries, collapsed: true, badge: undefined });

/** Las páginas escritas de un apartado, con su título. Falla si falta una, o si sobra alguna que no está en ningún grupo. */
async function written(section: string, groups: typeof LESSONS) {
    const inSection = (id: string) => id.startsWith(`${section}/`) && id.split("/").length === 2;
    const titles = new Map((await getCollection("docs", ({ id }) => inSection(id))).map(({ id, data }) => [id.slice(section.length + 1), data.title]));
    const entries = groups.map(({ label, icon, pages }): TopicGroup => ({ icon, ...group(label, pages.map(page => {
        const title = titles.get(page);

        if (title === undefined) { throw new Error(`Falta la página ${section}/${page}.`); }
        titles.delete(page);
        return link(title, `/${section}/${page}/`);
    })) }));

    if (titles.size > 0) { throw new Error(`No están en ningún grupo de ${section}: ${[...titles.keys()].join(", ")}.`); }
    return entries;
}

export const getLessons = () => written("aprendizaje", LESSONS);
export const getArchitecture = () => written("documentacion", ARCHITECTURE);

/** Las bibliotecas, con sus grupos y sus funciones. */
export const getLibraryEntries = async () => (await getLibraries()).map(({ id, name, href, groups }) => group(name, [
    link("Presentación", href),
    ...id === "gui" ? [link("Lo que tienen todos", `${href}comunes/`)] : [],
    ...groups.map(({ name: label, href: all, functions }) => group(label, [link("Todas", all), ...functions.map(item => link(item.name, item.href, FUNCTION))]))
]));

/** Distingue una función de las demás páginas del catálogo. */
const FUNCTION = { class: "name" };
export const isFunction = ({ attrs }: SidebarLink) => attrs === FUNCTION || attrs.class === FUNCTION.class;
