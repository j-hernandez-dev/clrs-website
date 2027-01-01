const fold = (text: string) => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** Si un texto tiene todas las palabras buscadas, sin distinguir mayúsculas ni acentos. */
export const matches = (text: string, query: string) => {
    const where = fold(text);

    return fold(query).split(/\s+/u).every(word => where.includes(word));
};
