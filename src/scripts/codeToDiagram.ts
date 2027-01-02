/**
 * Mueve la animación de `CodeToDiagram.astro`. Todo sale de un reloj: `draw` deja la escena como tiene que estar en un instante, así que se
 * puede parar y seguir en cualquier punto.
 */

/** Por dónde se llega a una figura, y cuánto vale todo al llegar. */
interface Step { node: string; edge: string | null; start: number; arrival: number; i: number | null; best: number | null; done: boolean }
interface Box { x: number; y: number; width: number; height: number }

const VALUES = [3, 8, 2, 9, 5];
/** Las líneas del programa, por la figura en la que se convierten. */
const LINES = ["set", "first", "loop", "test", "take", "write"];

const TYPING = { start: 0.4, every: 0.26, lasts: 0.4 };
const FLIGHT = { start: 2.7, every: 0.55, lasts: 0.85 };
const DRAWING = 0.45, LIT = 0.34, HOLD = 4, FADE = 0.5;

const landing = (line: number) => FLIGHT.start + line * FLIGHT.every + FLIGHT.lasts;
/** Cuándo aparece cada figura y cada flecha. */
const NODE_TIMES: Record<string, number> = { start: FLIGHT.start + 0.2, ...Object.fromEntries(LINES.map((node, line) => [node, landing(line) - 0.12])), end: landing(5) + 0.45 };
const EDGE_TIMES: Record<string, number> = {
    "start-set": landing(0), "set-first": landing(1), "first-loop": landing(2), "loop-test": landing(3), "test-take": landing(4),
    "take-loop": landing(4) + 0.3, "test-loop": landing(4) + 0.5, "loop-write": landing(5), "write-end": landing(5) + 0.3
};
const LONG = new Set(["test-loop", "loop-write"]);

/** El recorrido del programa, calculado con los mismos datos que enseña. */
function trace() {
    const steps: Step[] = [];
    let time = landing(5) + 1.5, i: number | null = null, best: number | null = null, done = false;
    const visit = (node: string, edge: string | null) => {
        const arrival = time + (edge === null ? 0 : LONG.has(edge) ? 0.55 : 0.3);

        steps.push({ node, edge, start: time, arrival, i, best, done });
        time = arrival + LIT;
    };

    visit("start", null);
    visit("set", "start-set");
    best = 0;
    visit("first", "set-first");
    for (let from = "first-loop", next = 1; next < VALUES.length; next++) {
        i = next;
        visit("loop", from);
        visit("test", "loop-test");
        from = "test-loop";
        if (VALUES[i] > VALUES[best]) {
            best = i;
            visit("take", "test-take");
            from = "take-loop";
        }
        if (next === VALUES.length - 1) { visit("loop", from); }
    }
    done = true;
    visit("write", "loop-write");
    visit("end", "write-end");
    return { steps, end: time };
}

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const ease = (value: number) => (value < 0.5 ? 4 * value ** 3 : 1 - (2 - 2 * value) ** 3 / 2);
const between = (from: number, to: number, part: number) => from + (to - from) * part;

export function play(stage: HTMLElement) {
    if (!document.documentElement.classList.contains("motion")) { return; }

    const all = <T extends Element>(selector: string) => [...stage.querySelectorAll<T & HTMLElement>(selector)];
    const body = stage.querySelector<HTMLElement>(".body")!, svg = stage.querySelector<SVGSVGElement>(".diagram svg")!;
    const code = stage.querySelector<HTMLElement>(".code")!, runner = stage.querySelector<SVGCircleElement>(".runner")!, button = stage.querySelector("button")!;
    const lines = all<HTMLElement>(".line"), texts = lines.map(line => line.querySelector<HTMLElement>(".text")!), cells = all<HTMLElement>(".cell");
    const nodes = new Map(all<SVGGElement>(".node").map(node => [node.dataset.node!, node])), edges = all<SVGGElement>("[data-edge]");
    const ways = new Map(all<SVGPathElement>(".edge").map(edge => [edge.dataset.edge!, edge.querySelector<SVGPathElement>(".way")!]));
    const shown = (name: string) => stage.querySelector<HTMLElement>(`[data-value="${name}"]`)!;
    const values = { i: shown("i"), mayor: shown("mayor"), output: shown("output") };
    const narrow = matchMedia("(max-width: 50rem)"), { steps, end } = trace(), total = end + HOLD + FADE;

    // La copia de cada línea que viaja hasta su figura.
    const chips = texts.map(text => {
        const chip = document.createElement("span");

        chip.className = "chip";
        chip.append(text.cloneNode(true));
        body.append(chip);
        return chip;
    });
    let routes: { from: Box; to: Box }[] = [], fonts = { from: 16, to: 13 };

    const measure = () => {
        const origin = body.getBoundingClientRect(), drawing = svg.getBoundingClientRect(), scale = drawing.width / 420;

        fonts = { from: parseFloat(getComputedStyle(code).fontSize), to: 13 * scale };
        routes = LINES.map((name, line) => {
            const text = texts[line].getBoundingClientRect(), [x, y, outer, tall] = nodes.get(name)!.dataset.box!.split(" ").map(Number);
            // En el rombo, lo que ocupa su texto.
            const width = tall > 40 ? outer * 0.62 : outer, height = Math.min(tall, 34);

            return {
                from: { x: text.left - origin.left - 8, y: text.top - origin.top, width: text.width + 16, height: text.height },
                to: { x: drawing.left - origin.left + (x - width / 2) * scale, y: drawing.top - origin.top + (y - height / 2) * scale, width: width * scale, height: height * scale }
            };
        });
    };

    const draw = (time: number) => {
        const isSwapped = narrow.matches, leaving = clamp((time - (total - FADE)) / FADE);

        body.style.opacity = String(1 - leaving);
        lines.forEach((line, index) => {
            const typed = clamp((time - TYPING.start - index * TYPING.every) / TYPING.lasts), gone = clamp((time - FLIGHT.start - index * FLIGHT.every) / 0.25);

            texts[index].style.clipPath = typed === 1 ? "none" : `inset(0 ${100 - typed * 100}% 0 0)`;
            line.style.opacity = isSwapped ? String(1 - gone) : "1";
        });
        chips.forEach((chip, index) => {
            const part = (time - FLIGHT.start - index * FLIGHT.every) / FLIGHT.lasts;

            if (part <= 0 || part >= 1.2) {
                chip.style.opacity = "0";
                return;
            }
            const { from, to } = routes[index], moved = ease(clamp(part)), lift = Math.sin(moved * Math.PI) * (isSwapped ? 0 : 36);

            chip.style.opacity = String(Math.min(clamp(part * 8), 1 - clamp((part - 1) * 5)));
            chip.style.width = `${between(from.width, to.width, moved)}px`;
            chip.style.height = `${between(from.height, to.height, moved)}px`;
            chip.style.fontSize = `${between(fonts.from, fonts.to, moved)}px`;
            chip.style.transform = `translate(${between(from.x, to.x, moved)}px, ${between(from.y, to.y, moved) - lift}px)`;
        });
        for (const [name, node] of nodes) {
            const grown = clamp((time - NODE_TIMES[name]) / 0.3);

            node.style.opacity = String(grown);
            node.style.scale = String(between(0.86, 1, 1 - (1 - grown) ** 3));
        }
        for (const edge of edges) {
            const part = clamp((time - EDGE_TIMES[edge.dataset.edge!]) / DRAWING), way = edge.querySelector<SVGPathElement>(".way"), tip = edge.querySelector<SVGPathElement>(".tip");

            if (way === null || tip === null) {
                edge.style.opacity = String(part);
                continue;
            }
            way.style.opacity = part === 0 ? "0" : "1";
            way.style.strokeDashoffset = String(1 - ease(part));
            tip.style.opacity = String(clamp((part - 0.8) * 5));
        }

        // La ejecución: el punto recorre la flecha y, al llegar, se encienden la figura y su línea.
        const step = steps.findLast(({ start }) => time >= start), isOver = time >= end, here = step !== undefined && time >= step.arrival ? step : steps[steps.indexOf(step!) - 1];

        if (step?.edge && time < step.arrival) {
            const way = ways.get(step.edge)!, { x, y } = way.getPointAtLength(way.getTotalLength() * clamp((time - step.start) / (step.arrival - step.start)));

            runner.style.opacity = "1";
            runner.setAttribute("cx", String(x));
            runner.setAttribute("cy", String(y));
        } else { runner.style.opacity = "0"; }

        const active = step !== undefined && time >= step.arrival && !isOver ? step.node : null;

        for (const [name, node] of nodes) { node.classList.toggle("active", name === active); }
        lines.forEach(line => line.classList.toggle("active", line.dataset.node === active));
        cells.forEach((cell, index) => {
            cell.style.opacity = step !== undefined && steps.indexOf(here ?? step) >= 1 ? "1" : "0.35";
            cell.classList.toggle("current", !isOver && here?.i === index && !here.done);
            cell.classList.toggle("best", here?.best === index);
        });
        values.i.textContent = String(here?.i ?? "–");
        values.mayor.textContent = here?.best == null ? "–" : String(VALUES[here.best]);
        values.output.textContent = here?.done ? String(VALUES[here.best!]) : "–";
    };

    let time = 0, last = 0, frame = 0, isVisible = false, isPaused = false;
    const advance = (now: number) => {
        // Si la pestaña estuvo escondida, sigue donde estaba.
        time = (time + Math.min(now - last, 100) / 1000) % total;
        last = now;
        draw(time);
        frame = requestAnimationFrame(advance);
    };
    const update = () => {
        const isMoving = isVisible && !isPaused;

        button.dataset.state = isPaused ? "paused" : "playing";
        if (isMoving && frame === 0) {
            last = performance.now();
            frame = requestAnimationFrame(advance);
        } else if (!isMoving) {
            cancelAnimationFrame(frame);
            frame = 0;
        }
    };

    stage.toggleAttribute("data-ready", true);
    button.hidden = false;
    button.addEventListener("click", () => {
        isPaused = !isPaused;
        update();
    });
    new ResizeObserver(() => {
        measure();
        draw(time);
    }).observe(body);
    void document.fonts.ready.then(measure);
    new IntersectionObserver(([{ isIntersecting }]) => {
        isVisible = isIntersecting;
        update();
    }, { threshold: 0.2 }).observe(stage);
    measure();
    draw(time);
    update();
}
