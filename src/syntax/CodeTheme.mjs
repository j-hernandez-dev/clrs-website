const COLORS = Object.freeze({
    background: "#12162a", bar: "#0e1122", border: "#2a3050", text: "#e6e9f5", muted: "#a7aecb",
    keyword: "#c4a1ff", function: "#7cc4ff", number: "#f5b97a", string: "#9be3a9", comment: "#969ebd", error: "#f6b3ad"
});

const rule = (foreground, ...scope) => ({ scope, settings: { foreground } });

/** Los colores del código, que es oscuro también en las páginas claras. */
export const CODE_THEME = {
    name: "clrs",
    type: "dark",
    colors: {
        "editor.background": COLORS.background,
        "editor.foreground": COLORS.text,
        "editor.selectionBackground": "#33406f",
        "editorGroupHeader.tabsBackground": COLORS.bar,
        "editorGroupHeader.tabsBorder": COLORS.border,
        "editorGroup.border": COLORS.border,
        "tab.activeBackground": COLORS.background,
        "tab.activeForeground": COLORS.text,
        "tab.activeBorderTop": "#2f55e4",
        "titleBar.activeBackground": COLORS.bar,
        "titleBar.activeForeground": COLORS.muted,
        "titleBar.border": COLORS.border,
        "terminal.background": COLORS.background,
        "terminal.ansiBlue": COLORS.function,
        "terminal.ansiGreen": COLORS.string,
        "panel.border": COLORS.border
    },
    tokenColors: [
        rule(COLORS.comment, "comment", "punctuation.definition.comment"),
        rule(COLORS.keyword, "keyword.control", "keyword.operator.logical", "storage.type", "variable.language"),
        rule(COLORS.function, "entity.name.function", "support.function", "entity.name.type", "support.type"),
        rule(COLORS.number, "constant.numeric", "constant.language"),
        rule(COLORS.string, "string", "punctuation.definition.string", "constant.character.escape"),
        rule(COLORS.error, "invalid")
    ]
};
