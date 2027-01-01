import type { StarlightRouteData } from "@astrojs/starlight/route-data";

/** Si una página ocupa todo el ancho y escribe su propio título, como la de inicio. Las demás son de la documentación. */
export const isWide = ({ entry }: StarlightRouteData) => entry.data.template === "splash";
