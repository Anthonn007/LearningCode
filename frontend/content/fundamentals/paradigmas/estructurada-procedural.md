## Objetivo

Ordenar instrucciones con secuencias, decisiones y repeticiones, y agrupar tareas en procedimientos. Conviene haber practicado variables, funciones y listas.

## Una situación cotidiana

Una cocina sigue una receta en orden, repite una preparación por cada plato y aplica una regla si falta un ingrediente. También puede usar una receta aparte para preparar una salsa común a varios platos.

## Concepto

Las estructuras de control organizan el flujo. El enfoque procedural divide el programa en subrutinas con tareas definidas. Ambos enfoques pueden coexistir en el mismo programa.

## Ejemplo paso a paso

```
PROCEDIMIENTO confirmarPedido(cantidades)
  totalUnidades = 0
  PARA CADA cantidad EN cantidades HACER
    SI cantidad <= 0 ENTONCES
      MOSTRAR "Cantidad inválida"
      TERMINAR PROCEDIMIENTO
    FIN SI
    totalUnidades = totalUnidades + cantidad
  FIN PARA
  MOSTRAR "Unidades confirmadas", totalUnidades
FIN PROCEDIMIENTO

confirmarPedido([2, 3])
```

El procedimiento empieza con cero. Como las dos cantidades son positivas, acumula primero 2 y después 5. La última instrucción muestra «Unidades confirmadas» y 5. Con [2, 0, 3], termina al leer 0 y muestra solo «Cantidad inválida».

## Aplicación laboral

En un proceso de importación, separa la validación del guardado para poder probar cada tarea por separado. Si una lista vacía debe rechazarse, añade esa regla de manera explícita.

## Comprueba tu comprensión

Señala dónde vive el estado del pedido y qué desencadena un cambio. Continúa con «Programación orientada a objetos».

