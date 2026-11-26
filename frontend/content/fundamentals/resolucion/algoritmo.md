## Objetivo

Escribir el orden de las decisiones y seguirlo a mano antes de programar. Este caso utiliza variables, funciones y condicionales.

## Una situación cotidiana

Una persona de almacén revisa primero que la solicitud esté bien escrita y luego comprueba si hay suficientes unidades.

## Concepto

Usa una secuencia de validaciones con resultados claros. La función del ejemplo recibe stock previamente validado como entero mayor o igual a cero y calcula una propuesta sin modificar un registro real.

## Ejemplo paso a paso

```
FUNCIÓN calcularSalida(stock, cantidad)
  SI cantidad no es entera O cantidad <= 0 ENTONCES
    RETORNAR {estado: "cantidad inválida", restante: stock}
  FIN SI
  SI cantidad > stock ENTONCES
    RETORNAR {estado: "stock insuficiente", restante: stock}
  FIN SI
  RETORNAR {estado: "aceptada", restante: stock - cantidad}
FIN FUNCIÓN
```

Con stock 8 y cantidad 2.5 se activa la primera validación y quedan 8. Para 9, la primera se supera y la segunda devuelve stock insuficiente. Para 8, se llega a la resta y el resultado es aceptada con 0.

## Aplicación laboral

Un equipo puede acordar el algoritmo con ejemplos antes de decidir dónde guardar los cambios. La decisión calculada se puede probar con entradas y salidas sin abrir una interfaz.

## Comprueba tu comprensión

Conserva tus respuestas de esta lección como evidencia de qué comprobaste. Continúa con «Casos de prueba y valores límite».
