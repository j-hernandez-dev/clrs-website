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

## Cómo se muestra cada valor

Cada `escribir` empieza una línea. Los valores se ven como se escriben en CLRS, también un arreglo:

```clrs
escribir "Notas:", [8, 9.5], VERDAD
escribir "Una línea\ny otra"
```
```salida
Notas: [8, 9.5] VERDAD
Una línea
y otra
```

## Pedir un dato hasta que sirva

Una persona puede escribir cualquier cosa. Con un ciclo se le vuelve a preguntar:

```clrs entrada="veinte|20"
incluir "clrs.lib.std"

edad = ""

mientras no EsNumero(edad)
    escribir "¿Cuántos años tienes?"
    leer edad

escribir "El año que viene tendrás", edad + 1
```
```salida
¿Cuántos años tienes?
> veinte
¿Cuántos años tienes?
> 20
El año que viene tendrás 21
```
