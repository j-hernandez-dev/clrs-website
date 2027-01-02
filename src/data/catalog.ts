import { type CollectionEntry, getCollection } from "astro:content";

type Group = CollectionEntry<"groups">["data"];
type Callable = Group["functions"][string];
type Component = Group["components"][string];

/** Una función o un componente, con su sitio en el catálogo. */
export interface CatalogFunction extends Callable, Partial<Pick<Component, "properties" | "events" | "actions">> {
    name: string;
    href: string;
    id: string;
    kind: "Función" | "Procedimiento" | "Componente";
    /** Como la enseña la ayuda del editor. */
    signature: string;
}

export interface CatalogGroup { name: string; icon: string; text: string; id: string; href: string; functions: CatalogFunction[] }
export interface CatalogLibrary extends Omit<CollectionEntry<"libraries">["data"], "order"> { id: string; href: string; groups: CatalogGroup[] }

const toPath = (name: string) => name.normalize("NFD").replace(/\p{M}/gu, "")
    .replace(/([a-z\d])([A-Z])|([A-Z])(?=[A-Z][a-z])/gu, (_, before = "", after = "", single = "") => single ? `${single}-` : `${before}-${after}`)
    .toLowerCase().replace(/[^a-z\d]+/gu, "-");

function describe(name: string, data: Callable | Component, library: string, isComponent: boolean): CatalogFunction {
    const id = toPath(name), kind = data.returns ? "Función" : "Procedimiento";
    const signature = `${kind} ${name}(${Object.keys(data.parameters).join(", ")})${data.returns ? ` → ${data.returns[0]}` : ""}`;

    return { ...data, name, id, href: `/documentacion/${library}/${id}/`, kind: isComponent ? "Componente" : kind, signature };
}

async function load(): Promise<CatalogLibrary[]> {
    const groups = (await getCollection("groups")).sort((a, b) => a.data.order - b.data.order);

    return (await getCollection("libraries")).sort((a, b) => a.data.order - b.data.order).map(({ id: library, data }) => {
        const own = groups.filter(({ id }) => id.startsWith(`${library}/`)).map(({ data: { name, icon, text, functions, components } }): CatalogGroup => ({
            name, icon, text, id: toPath(name), href: `/documentacion/${library}/${toPath(name)}/`,
            functions: [
                ...Object.entries(functions).map(([title, item]) => describe(title, item, library, false)),
                ...Object.entries(components).map(([title, item]) => describe(title, item, library, true))
            ]
        }));
        const paths = own.flatMap(({ id, functions }) => [id, ...functions.map(item => item.id)]);
        const repeated = paths.find((path, index) => paths.indexOf(path) !== index);

        if (repeated !== undefined) { throw new Error(`En ${data.name} hay dos páginas con la dirección «${repeated}».`); }
        return { ...data, id: library, href: `/documentacion/${library}/`, groups: own };
    });
}

let libraries: Promise<CatalogLibrary[]> | undefined;

/** Las cuatro bibliotecas. Al construir el sitio se leen una vez; mientras se edita, siempre. */
export const getLibraries = () => import.meta.env.DEV ? load() : libraries ??= load();

/** Las funciones a las que remite otra. */
export function findRelated(all: CatalogLibrary[], item: CatalogFunction) {
    return item.see.map(name => {
        const found = all.flatMap(({ groups }) => groups.flatMap(({ functions }) => functions)).find(other => other.name === name);

        if (!found) { throw new Error(`«${item.name}» remite a «${name}», que no existe.`); }
        return found;
    });
}
