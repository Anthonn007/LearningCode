## Objetivo

Recorrer datos y comprobar qué sucede con una lista vacía. Si es tu primer contacto con estos temas, repasa el módulo de introducción a la programación.

## Una situación cotidiana

Para contar el total de una compra, una persona revisa cada línea del recibo y agrega su importe.

## Concepto

Un bucle recorre una colección o repite instrucciones mientras se cumpla una condición. Un acumulador conserva el resultado parcial de cada iteración.

## Ejemplo paso a paso

```
total = 0
PARA CADA importe EN [120, 80, 30] HACER
  total = total + importe
FIN PARA
MOSTRAR total
```

Antes de recorrer la lista, total vale 0. En cada vuelta cambia a 120, 200 y 230. Si la colección está vacía, el cuerpo se ejecuta cero veces y el total queda en 0.

## Aplicación laboral

Un reporte suma las ventas de un turno. Si no hubo ventas, debe devolver 0 incluso cuando no tenga filas que recorrer.

## Comprueba tu comprensión

Explica qué dato cambia y qué resultado produce el ejemplo. Luego resuelve el ejercicio con papel y lápiz. La siguiente lección es «Entradas y resultados de una función».

