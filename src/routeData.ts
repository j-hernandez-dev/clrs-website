import { defineRouteMiddleware, type StarlightRouteData } from "@astrojs/starlight/route-data";

import { getArchitecture, getLessons, getLibraryEntries, type SidebarGroup, type SidebarLink } from "./data/navigation";

type Entries = StarlightRouteData["sidebar"];

const mark = (entries: Entries, current: string): Entries => entries.map(entry => entry.type === "link"
    ? { ...entry, isCurrent: entry.href === current }
    : { ...entry, entries: mark(entry.entries, current) });
const links = (entries: Entries): SidebarLink[] => entries.flatMap(entry => entry.type === "link" ? [entry] : links(entry.entries));
const isCurrent = (entry: Entries[number]): boolean => entry.type === "link" ? entry.isCurrent : entry.entries.some(isCurrent);
/** El grupo que tiene la página actual entre sus enlaces. */
const innermost = (entries: Entries): SidebarGroup | undefined => {
    const group = entries.find((entry): entry is SidebarGroup => entry.type === "group" && isCurrent(entry));

    return group && (innermost(group.entries) ?? group);
};

/** Cada apartado tiene su panel, y de una página se pasa a otra del mismo apartado. */
export const onRequest = defineRouteMiddleware(async ({ locals, url }) => {
    const route = locals.starlightRoute, current = url.pathname.replace(/\/?$/u, "/"), [, section] = current.split("/");

    if (section !== "aprendizaje" && section !== "documentacion") { return; }
    const reading = mark(section === "aprendizaje" ? await getLessons() : await getArchitecture(), current);

    route.sidebar = section === "aprendizaje" ? reading : [...reading, ...mark(await getLibraryEntries(), current)];
    const group = innermost(route.sidebar), isReading = reading.some(isCurrent);
    // Las lecciones se leen seguidas. En el catálogo se pasa de una función a otra de su grupo, sin contar la página que las reúne.
    const inOrder = isReading ? links(reading) : group ? links(group.entries).slice(1) : [], at = inOrder.findIndex(isCurrent);

    route.pagination = { prev: at > 0 ? inOrder[at - 1] : undefined, next: at >= 0 ? inOrder[at + 1] : undefined };
    if (isReading && group) {
        locals.heading = { crumbs: [{ label: section === "aprendizaje" ? "Aprendizaje" : "Documentación", href: `/${section}/` }, { label: group.label }] };
    }

    // El primer paso del índice es el título, que ya está a la vista.
    if (route.toc) {
        const items = route.toc.items.filter(({ slug }) => slug !== "_top");

        route.toc = items.length > 0 ? { ...route.toc, items } : undefined;
    }
});
