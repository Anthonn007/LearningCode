## Objetivo

Extraer una regla de inventario en una función con parámetros y retorno.

## Concepto

En una entrega se comprueba la cantidad antes de retirar productos.

## Ejemplo paso a paso

```
#include <iostream>

bool puedeSalir(int stock, int cantidad) {
    return cantidad > 0 && cantidad <= stock;
}

int main() {
    const int stock = 8;
    const int cantidad = 8;

    if (puedeSalir(stock, cantidad)) {
        std::cout << "Restante: " << stock - cantidad << '\n';
    } else {
        std::cout << "Salida rechazada\n";
    }
}
```

La función devuelve un bool: true si las dos comparaciones se cumplen. Con stock 8 y cantidad 8, ambas son verdaderas y se imprime «Restante: 0».

## Aplicación laboral

Prueba la misma función para la consola y para un informe. Si el inventario necesita explicar el motivo del rechazo, amplía el resultado para expresar esa diferencia.
