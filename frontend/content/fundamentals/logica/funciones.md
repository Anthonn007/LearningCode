## Objetivo

Separar un cálculo reutilizable del lugar donde se muestra. Si es tu primer contacto con estos temas, repasa el módulo de introducción a la programación.

## Una situación cotidiana

Una calculadora recibe números y devuelve un resultado que puedes incorporar a otro cálculo.

## Concepto

Los parámetros son nombres declarados por la función. Los argumentos son los valores que envías al llamarla. RETORNAR entrega un valor a quien la invocó.

## Ejemplo paso a paso

```
FUNCION subtotal(precio, cantidad)
  RETORNAR precio * cantidad
FIN FUNCION
productoA = subtotal(150, 3)
productoB = subtotal(80, 2)
MOSTRAR productoA + productoB
```

La primera llamada vincula precio con 150 y cantidad con 3 y devuelve 450. La segunda devuelve 160. La función que invoca ambas puede mostrar 610.

## Aplicación laboral

Un comercio puede reutilizar el cálculo en la vista de carrito y en un reporte. Si se añade un impuesto, acuerda primero si forma parte del subtotal o del total.

## Comprueba tu comprensión

Explica qué dato cambia y qué resultado produce el ejemplo. Luego resuelve el ejercicio con papel y lápiz. Puedes practicar este cálculo con uno de los lenguajes del catálogo.

