## Objetivo

Usar una condición booleana para aplicar una regla de negocio. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Un almacén autoriza un pedido cuando la cantidad solicitada cabe en el inventario. Una solicitud de cero unidades también debe rechazarse.

## Concepto

En C#, la expresión de if debe producir un bool. && evalúa la expresión derecha solo si la izquierda es verdadera. else se ejecuta cuando falla la condición completa.

## Ejemplo paso a paso

```
int disponibles = 8;
int cantidad = 8;

if (cantidad > 0 && cantidad <= disponibles)
{
    Console.WriteLine($"Aceptado. Quedan {disponibles - cantidad}");
}
else
{
    Console.WriteLine("Solicitud rechazada");
}
```

La cantidad es positiva y el inventario permite entregarla. Se ejecuta la primera rama y se imprime «Aceptado. Quedan 0». Con cantidad 0, la primera comparación falla y se imprime el rechazo.

## Aplicación laboral

Escribe la comparación para el límite exacto antes de programar. Si el cliente necesita motivos distintos, valida la cantidad primero y comprueba la existencia en una decisión posterior.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

