const ENTITIES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;" };

/** El HTML de un texto del catálogo, que admite `código` y **negrita**. */
export const inline = (text: string) => text.replace(/[&<>]/gu, sign => ENTITIES[sign] ?? sign)
    .replace(/`([^`]+)`/gu, "<code dir=\"auto\">$1</code>").replace(/\*\*([^*]+)\*\*/gu, "<strong>$1</strong>");

/** El mismo texto sin marcas, para la descripción de una página. */
export const plain = (text: string) => text.replace(/[`*]/gu, "");
