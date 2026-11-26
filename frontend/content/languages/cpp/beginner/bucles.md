## Objetivo

Recorrer un arreglo y calcular un total. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Al contar cajas, sumas las unidades de cada una a la cuenta que llevas.

## Concepto

Un for basado en rango visita cada elemento del arreglo. Aquí la variable unidades recibe una copia de cada entero y total conserva el resultado parcial.

## Ejemplo paso a paso

```
#include <iostream>

int main() {
    const int cajas[]{6, 4, 7};
    int total = 0;

    for (int unidades : cajas) {
        total += unidades;
    }

    std::cout << total << '\n';
}
```

La primera iteración suma 6, la segunda añade 4 y la última añade 7. Los totales parciales son 6, 10 y 17. La consola imprime 17.

## Aplicación laboral

Para un reporte, elige un tipo numérico cuyo rango admita el total máximo. Este ejemplo usa int porque las cantidades son pequeñas y conocidas.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

