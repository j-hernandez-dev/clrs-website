---
title: Especificador de requisitos
description: "Reúne lo que tu programa debe cumplir y lo enlaza con el código que lo hace. Se escribe en los comentarios."
---

Reúne lo que tu programa debe cumplir y lo enlaza con el código que lo hace. Se escribe en los comentarios.

```requisitos
/*
#id RF-001
#requisito Ordenar una secuencia
#descripcion
    El programa debe ordenar los enteros de un arreglo de menor
    a mayor, y conservar los que se repiten.
#titulo Gestión
    #prioridad Alta
*/

/* #implementa RF-001 */
OrdenarPorInsercion(A)
    retornar A
```

Pulsa **Requisitos** y verás el documento, con cada requisito, su estado y sus enlaces:

![La ventana de requisitos, con el requisito RF-001 y el código que lo cumple](../../../assets/screenshots/requirements.png)

- **`#implementa`** dice qué función cumple un requisito, y **`#verifica`**, qué prueba lo comprueba.
- **Ir** te lleva a la línea donde está escrito.
- **Se exporta** a PDF y a Markdown.
