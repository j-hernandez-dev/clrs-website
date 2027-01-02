/**
 * Las figuras de las lecciones, en SVG. No llevan colores: los pone `Figure.astro` según la clase de cada pieza y el tema.
 *
 * - Cajas: `node`, `cell` y `frame`; con `hot`, lo que se mira; con `dim`, lo que ya no existe.
 * - Textos: `mono`, `small`, `soft`, `strong` y `accent`.
 */
type Anchor = "start" | "middle" | "end";
type Point = [x: number, y: number];

const escape = (text: string) => text.replace(/&/gu, "&amp;").replace(/</gu, "&lt;");
const label = (x: number, y: number, text: string, style = "", anchor: Anchor = "middle") =>
    `<text x="${x}" y="${y}" class="${style}" text-anchor="${anchor}">${escape(text)}</text>`;
const box = (x: number, y: number, width: number, height: number, style = "node", radius = 6) =>
    `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${radius}" class="${style}"/>`;

/** Una caja con su texto en el centro. */
const node = (x: number, y: number, width: number, height: number, text: string, style = "node", textStyle = "mono") =>
    box(x, y, width, height, style) + label(x + width / 2, y + height / 2 + 5, text, textStyle);

function arrow([fromX, fromY]: Point, [toX, toY]: Point) {
    const angle = Math.atan2(toY - fromY, toX - fromX);
    const barb = (turn: number) => `${(toX - 9 * Math.cos(angle + turn)).toFixed(1)} ${(toY - 9 * Math.sin(angle + turn)).toFixed(1)}`;

    return `<path d="M${fromX} ${fromY}L${toX} ${toY}M${barb(0.45)}L${toX} ${toY}L${barb(-0.45)}"/>`;
}

interface CellOptions { width?: number; height?: number; hot?: number[]; dim?: number[]; indexed?: boolean }

/** Las posiciones de un arreglo, con su número debajo. */
const cells = (x: number, y: number, values: string[], { width = 52, height = 42, hot = [], dim = [], indexed = true }: CellOptions = {}) =>
    values.map((value, index) => {
        const left = x + index * width, center = left + width / 2, isHot = hot.includes(index);

        return box(left, y, width, height, `cell${isHot ? " hot" : ""}${dim.includes(index) ? " dim" : ""}`, 0) +
            label(center, y + height / 2 + 5, value, isHot ? "mono strong" : "mono") +
            (indexed ? label(center, y + height + 18, String(index), "mono soft small") : "");
    }).join("");

const figure = (width: number, height: number, description: string, ...parts: string[]) =>
    `<svg viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" style="--width:${width}px" role="img" aria-label="${description}">${parts.join("")}</svg>`;

/** Cuánto crece el trabajo con la entrada. Cada curva va de 1 a 20, y se corta al salirse por arriba. */
function growth() {
    const curves: [name: string, style: string, work: (size: number) => number][] = [
        ["Θ(1)", "constant", () => 3],
        ["Θ(log n)", "logarithmic", size => 3 + Math.log2(size) * 1.3],
        ["Θ(n)", "linear", size => 2 + size],
        ["Θ(n log n)", "linearithmic", size => 3 + size * Math.log2(size) / 1.6],
        ["Θ(n²)", "quadratic", size => 2.4 + size * size / 1.5]
    ];
    const draw = ([name, style, work]: typeof curves[number]) => {
        const points: Point[] = [];

        for (let size = 1; size <= 20 && work(size) <= 46; size += 0.25) { points.push([44 + (size - 1) * 16, 232 - work(size) * 4.4]); }
        const [endX, endY] = points.at(-1)!;

        return `<path class="curve ${style}" d="M${points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}"/>` + label(endX + 12, endY + 4, name, "small", "start");
    };

    return figure(460, 270, "Cinco formas de crecer: constante, logarítmica, lineal, n log n y cuadrática",
        '<path class="axis" d="M44 20V232H372"/>',
        label(208, 260, "Tamaño de la entrada", "soft small"),
        '<text transform="translate(20 126) rotate(-90)" text-anchor="middle" class="soft small">Trabajo</text>',
        ...curves.map(draw));
}

/** Las llamadas de Factorial(5), cada una más adentro que la anterior, y lo que devuelven. */
function recursion() {
    const results = ["5 × 24 = 120", "4 × 6 = 24", "3 × 2 = 6", "2 × 1 = 2", "1"];

    return figure(400, 232, "Factorial de 5 llama a Factorial de 4, y así hasta 1. Los resultados vuelven de abajo arriba: 1, 2, 6, 24 y 120",
        ...results.map((result, depth) => {
            const x = 20 + depth * 26, y = 10 + depth * 44;

            return node(x, y, 170, 32, `Factorial(${5 - depth})`, depth === 4 ? "node hot" : "node") + label(384, y + 21, result, "mono", "end") +
                (depth > 0 ? arrow([x - 2, y - 12], [x - 2, y - 1]) : "");
        }));
}

export const FIGURES = {
    variable: figure(440, 104, "La variable puntos pasa de 10 a 15 y después a un texto",
        ...["10", "15", '"ninguno"'].map((value, step) => {
            const x = 20 + step * 146;

            return label(x + 54, 22, "puntos", "mono soft small") + node(x, 32, 108, 44, value, step === 2 ? "node hot" : "node") + (step > 0 ? arrow([x - 32, 54], [x - 6, 54]) : "");
        }),
        label(366, 98, "ahora es un texto", "soft small")),

    string: figure(300, 84, "Las letras de la palabra árbol, en las posiciones 0 a 4", cells(20, 10, [..."árbol"], { hot: [0, 4] })),

    function: figure(420, 92, "Promedio recibe 7 y 10, y devuelve 8.5",
        label(46, 51, "7, 10", "mono"), arrow([78, 46], [128, 46]),
        node(134, 20, 150, 52, "Promedio", "node hot", "mono strong"), arrow([290, 46], [340, 46]), label(372, 51, "8.5", "mono")),

    higherOrder: figure(470, 126, "Aplicar recibe la función Cuadrado y el número 6, y devuelve 36",
        node(14, 14, 124, 38, "Cuadrado", "node", "mono small"), node(14, 74, 124, 38, "6"), arrow([144, 33], [194, 54]), arrow([144, 93], [194, 74]),
        node(202, 38, 140, 52, "Aplicar", "node hot", "mono strong"), arrow([348, 64], [398, 64]), label(430, 69, "36", "mono")),

    scope: figure(440, 150, "El programa tiene su variable total, que vale 100, y Sumar tiene la suya, que vale 5",
        box(10, 10, 420, 130, "frame", 10), label(26, 34, "Programa", "small strong", "start"), node(28, 50, 150, 40, "total = 100"),
        box(226, 30, 188, 94, "frame inner", 10), label(242, 54, "Sumar(2, 3)", "mono small strong", "start"), node(242, 68, 156, 40, "total = 5", "node hot")),

    recursion: recursion(),

    array: figure(380, 172, "El arreglo notas antes y después: la posición 1 pasa de 6 a 7 y se añade un 10 al final",
        label(20, 36, "Antes", "soft small", "start"), cells(96, 10, ["8", "6", "9"]),
        label(20, 126, "Después", "soft small", "start"), cells(96, 100, ["8", "7", "9", "10"], { hot: [1, 3] })),

    shared: figure(360, 184, "Las variables a y b llevan al mismo arreglo; c lleva a una copia",
        node(20, 14, 46, 36, "a"), node(20, 64, 46, 36, "b"), arrow([72, 32], [180, 50]), arrow([72, 82], [180, 64]),
        cells(188, 36, ["99", "2"], { hot: [0], indexed: false }), label(300, 62, "el mismo", "soft small", "start"),
        node(20, 134, 46, 36, "c"), arrow([72, 152], [180, 152]), cells(188, 131, ["1", "2"], { indexed: false }), label(300, 157, "la copia", "soft small", "start")),

    loop: figure(340, 148, "La suma después de cada vuelta: 12, 17 y 25",
        label(20, 36, "precios", "mono soft small", "start"), cells(116, 10, ["12", "5", "8"], { width: 66 }), label(20, 118, "suma", "mono soft small", "start"),
        ...["12", "17", "25"].map((sum, index) => arrow([149 + index * 66, 76], [149 + index * 66, 96]) + label(149 + index * 66, 120, sum, index === 2 ? "mono strong accent" : "mono"))),

    matrix: figure(320, 150, "Una matriz de dos filas y tres columnas. tabla[1][2] es 6, el último de la segunda fila",
        ...[0, 1, 2].map(column => label(122 + column * 56, 20, String(column), "mono soft small")),
        ...[["1", "2", "3"], ["4", "5", "6"]].map((row, index) => label(74, 57 + index * 42, String(index), "mono soft small") + cells(94, 30 + index * 42, row, { width: 56, hot: index === 1 ? [2] : [], indexed: false })),
        label(16, 78, "fila", "soft small", "start"), label(178, 138, "tabla[1][2] es 6", "mono small")),

    files: figure(440, 112, "programa.clrs incluye orden.clrs, que se ejecuta primero",
        box(14, 24, 168, 64), label(98, 52, "orden.clrs", "mono"), label(98, 74, "se ejecuta primero", "soft small"), arrow([188, 56], [250, 56]),
        box(258, 24, 168, 64, "node hot"), label(342, 52, "programa.clrs", "mono"), label(342, 74, "usa sus funciones", "soft small")),

    structure: figure(340, 118, "La variable p lleva a un Punto con x igual a 3 e y igual a 4",
        node(20, 44, 46, 36, "p"), arrow([72, 62], [142, 62]), box(150, 10, 170, 98, "frame", 8), label(166, 32, "Punto", "small strong", "start"),
        ...[["x", "3"], ["y", "4"]].map(([name = "", value = ""], index) => box(164, 42 + index * 32, 142, 26, "node", 4) + label(176, 60 + index * 32, name, "mono small soft", "start") + label(294, 60 + index * 32, value, "mono small", "end"))),

    memory: figure(470, 132, "Un bloque de tres enteros: se reserva vacío, se guarda un 7 y se libera",
        label(70, 24, "Reservar", "mono small"), cells(16, 38, ["", "", ""], { width: 36, height: 40 }), arrow([134, 58], [170, 58]),
        label(234, 24, "datos[0] = 7", "mono small"), cells(180, 38, ["7", "", ""], { width: 36, height: 40, hot: [0] }), arrow([298, 58], [334, 58]),
        label(398, 24, "Liberar", "mono small"), cells(344, 38, ["", "", ""], { width: 36, height: 40, dim: [0, 1, 2] }), label(398, 124, "ya no se puede usar", "soft small")),

    growth: growth(),

    executable: figure(460, 124, "El ejecutable lleva dentro tu programa compilado y la máquina virtual",
        node(14, 32, 130, 52, "programa.clrs", "node", "mono small"), arrow([150, 58], [206, 58]),
        box(214, 10, 230, 104, "frame", 10), label(230, 32, "programa.exe", "mono small strong", "start"),
        node(230, 44, 198, 26, "tu programa", "node hot", "small"), node(230, 78, 198, 26, "la máquina virtual", "node", "small"))
};
