---
title: Leer y escribir
description: "escribir muestra valores en la terminal, y leer pide uno a la persona."
---

`escribir` muestra valores en la terminal, y `leer` pide uno a la persona.

```clrs entrada="Ana|20"
nombre = ""
edad = 0

escribir "¿Cómo te llamas y cuántos años tienes?"
leer nombre, edad
escribir nombre, "cumplirá", edad + 1
```
```salida
¿Cómo te llamas y cuántos años tienes?
> Ana
> 20
Ana cumplirá 21
```

- **Varios valores** se separan con comas y se muestran con un espacio en medio.
- **La variable tiene que existir** antes de leerla.
- **`leer` reconoce los números:** si la persona escribe `20`, guarda un número, y si escribe `Ana`, un texto.
