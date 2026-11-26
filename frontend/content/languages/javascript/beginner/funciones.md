## Objetivo

Encapsular un cálculo y reutilizar su resultado. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Un carrito y un recibo necesitan el mismo subtotal. Es más fácil mantener una regla compartida que duplicar el cálculo.

## Concepto

Los parámetros son los nombres de las entradas de la función. return entrega un valor a quien llama. console.log muestra datos en la consola.

## Ejemplo paso a paso

```
function subtotal(precio, cantidad) {
  return precio * cantidad;
}

const cuadernos = subtotal(150, 3);
const lapices = subtotal(25, 4);
console.log(cuadernos + lapices);
```

La primera llamada devuelve 450 y la segunda 100. La última línea suma los resultados e imprime 550. Si quitas return, cada llamada devuelve undefined y sumarlos produce NaN.

## Aplicación laboral

Separa la validación de los campos del formulario del cálculo con entradas numéricas. Así puedes probar subtotal directamente con números.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

