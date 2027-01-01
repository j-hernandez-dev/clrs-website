// Lo que enseñan las ventanas que dibuja `draw-windows.mjs`.

/** Un proyecto con tres requisitos. El primer archivo es el que está abierto. */
export const REQUIREMENTS_FILES = {
    "/ordenamiento/programa.clrs": `/* #proyecto Ordenamiento de listas */

/*
#id RF-001
#requisito Ordenar una secuencia
#descripcion
    El programa debe ordenar los enteros de un arreglo de menor a mayor,
    y conservar los que se repiten.
#titulo Gestión
    #prioridad Alta
    #estado Aprobado
#titulo Aceptación
    #criterio Un arreglo vacío queda vacío.
    #criterio Los valores repetidos aparecen las mismas veces.
*/

/* #implementa RF-001 */
OrdenarPorInsercion(A)
    retornar A

/*
#id RF-002
#requisito Mostrar el resultado
#descripcion Al terminar, el programa escribe el arreglo ordenado en la terminal.
#titulo Gestión
    #prioridad Media
    #estado Aprobado
    #dependencias RF-001
*/

/*
#id RNF-001
#requisito Memoria adicional
#descripcion El algoritmo no debe usar otro arreglo para ordenar.
#titulo Gestión
    #prioridad Baja
    #estado Propuesto
*/
`,
    "/ordenamiento/orden.prueba.clrs": `/* #verifica RF-001:Aprobada */
ProbarConRepetidos()
    escribir 1
`
};

export const SORTING = `incluir "clrs.lib.std"

OrdenarPorInsercion(A)
    para i = 1 hasta Longitud(A) - 1
        clave = A[i]
        j = i - 1

        mientras j >= 0 y A[j] > clave
            A[j + 1] = A[j]
            j = j - 1

        A[j + 1] = clave

    retornar A

Principal()
    escribir OrdenarPorInsercion([5, 2, 9, 1, 6])
`;

/** Los colores de los temas modernos de VS Code, con las letras del sitio. */
const dark = {
    "editor-background": "#1f1f1f",
    "editor-foreground": "#cccccc",
    foreground: "#cccccc",
    descriptionForeground: "#9d9d9d",
    "sideBar-background": "#181818",
    "sideBar-foreground": "#cccccc",
    "sideBar-border": "#2b2b2b",
    "panel-border": "#2b2b2b",
    "widget-border": "#313131",
    "button-background": "#0078d4",
    "button-foreground": "#ffffff",
    "button-hoverBackground": "#026ec1",
    "button-secondaryBackground": "#313131",
    "button-secondaryForeground": "#cccccc",
    "button-secondaryHoverBackground": "#3c3c3c",
    "input-background": "#313131",
    "input-border": "#3c3c3c",
    "input-foreground": "#cccccc",
    "input-placeholderForeground": "#989898",
    focusBorder: "#0078d4",
    "textLink-foreground": "#4daafc",
    "textLink-activeForeground": "#4daafc",
    "list-activeSelectionBackground": "#04395e",
    "list-activeSelectionForeground": "#ffffff",
    "list-hoverBackground": "#2a2d2e",
    "list-hoverForeground": "#cccccc",
    "editorWidget-background": "#202020",
    "editorWidget-foreground": "#cccccc",
    "testing-iconPassed": "#73c991",
    "testing-iconFailed": "#f14c4c",
    "badge-background": "#616161",
    "badge-foreground": "#f8f8f8",
    "settings-headerForeground": "#ffffff",
    "keybindingTable-headerBackground": "rgba(204,204,204,0.04)",
    "dropdown-background": "#313131",
    "dropdown-border": "#3c3c3c",
    "dropdown-foreground": "#cccccc",
    "textBlockQuote-background": "#2b2b2b",
    "textBlockQuote-border": "#616161",
    "charts-green": "#89d185",
    "charts-blue": "#3794ff",
    "charts-orange": "#d18616",
    "charts-yellow": "#cca700",
    "charts-purple": "#b180d7",
    "icon-foreground": "#cccccc",
    "toolbar-hoverBackground": "#5a5d5e50",
    "scrollbarSlider-background": "#79797966",
    "font-family": "Inter, sans-serif",
    "font-size": "13px",
    "editor-font-family": "\"JetBrains Mono\", monospace"
};

export const THEMES = {
    dark,
    light: {
        ...dark,
        "editor-background": "#ffffff",
        "editor-foreground": "#3b3b3b",
        foreground: "#3b3b3b",
        descriptionForeground: "#3b3b3bcc",
        "sideBar-background": "#f8f8f8",
        "sideBar-foreground": "#3b3b3b",
        "sideBar-border": "#e5e5e5",
        "panel-border": "#e5e5e5",
        "widget-border": "#e5e5e5",
        "button-background": "#005fb8",
        "button-secondaryBackground": "#e5e5e5",
        "button-secondaryForeground": "#3b3b3b",
        "input-background": "#ffffff",
        "input-border": "#cecece",
        "input-foreground": "#3b3b3b",
        "input-placeholderForeground": "#767676",
        focusBorder: "#005fb8",
        "textLink-foreground": "#005fb8",
        "list-activeSelectionBackground": "#e8e8e8",
        "list-activeSelectionForeground": "#000000",
        "list-hoverBackground": "#f2f2f2",
        "list-hoverForeground": "#3b3b3b",
        "editorWidget-background": "#f8f8f8",
        "editorWidget-foreground": "#3b3b3b",
        "testing-iconPassed": "#2e7d32",
        "testing-iconFailed": "#c72e2e",
        "settings-headerForeground": "#1f1f1f",
        "keybindingTable-headerBackground": "rgba(0,0,0,0.03)",
        "textBlockQuote-background": "#f8f8f8",
        "textBlockQuote-border": "#e5e5e5",
        "charts-green": "#388a34",
        "charts-blue": "#1a85ff",
        "charts-orange": "#b35900",
        "charts-yellow": "#8a6a00",
        "charts-purple": "#652d90",
        "icon-foreground": "#3b3b3b"
    }
};
