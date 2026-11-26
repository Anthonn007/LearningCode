## Objetivo

Reconocer el punto de entrada y mostrar un cálculo. Puedes seguir el ejemplo con papel y lápiz.

## Una situación cotidiana

Una orden de taller indica por dónde empezar y qué piezas se necesitan. main indica el punto de entrada del programa e include permite usar declaraciones de la biblioteca.

## Concepto

El compilador traduce el código de C++ y el enlazador reúne lo necesario para producir un ejecutable. iostream proporciona el flujo de salida std::cout.

## Ejemplo paso a paso

```
#include <iostream>

int main() {
    int cajas = 6;
    int unidadesPorCaja = 8;
    std::cout << cajas * unidadesPorCaja << '\n';
    return 0;
}
```

include incorpora la cabecera. main comienza la ejecución. Las dos declaraciones almacenan enteros. El flujo recibe el producto 48 y un salto de línea. return 0 indica que el programa terminó correctamente.

## Aplicación laboral

Un programa de almacén puede calcular cuántas unidades llegan en cajas completas y sumar por separado las unidades sueltas.

## Errores frecuentes y buenas prácticas

Conserva std:: delante de cout y el punto y coma al final de las instrucciones. Si el compilador informa varios errores, comienza por el primero.

## Resumen y práctica

Reconocer el punto de entrada y mostrar un cálculo. Antes de mirar la solución del ejercicio, anota los datos de entrada y anticipa qué resultado debería producir el ejemplo. Consulta el plan del curso para ver los próximos temas.

