declare namespace App {
    interface Locals {
        /** Lo que va encima del título en las páginas que lo necesitan. */
        heading?: {
            /** El camino hasta la página, sin ella. Un paso sin dirección no es un enlace. */
            crumbs: { label: string; href?: string }[];
            /** De qué clase es: «Función», «Biblioteca»… */
            kind?: string;
            /** Si el título es un nombre del lenguaje y va con letra de código. */
            isName?: boolean;
        };
    }
}
