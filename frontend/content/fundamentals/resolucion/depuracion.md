## Objetivo

Partir de una diferencia observable, reducirla a un ejemplo y comprobar una hipótesis. Este caso utiliza variables, funciones y condicionales.

## Una situación cotidiana

Si faltan unidades en un recibo, revisa un producto concreto y el momento exacto en que el cálculo empieza a diferir.

## Concepto

Depurar consiste en investigar una diferencia entre lo esperado y lo observado. Reproduce el caso, inspecciona los valores en la decisión relevante, cambia una sola causa identificada y repite las pruebas.

## Ejemplo paso a paso

```
Caso reproducible
  stock = 8, cantidad = 8
  esperado = aceptada, restante 0
  observado = stock insuficiente, restante 8

Condición observada
  SI cantidad >= stock ENTONCES rechazar

Regla acordada
  rechazar únicamente cuando cantidad > stock
```

Con 8 y 8, la comparación original da verdadero y entra en el rechazo. Cambiar >= por > mantiene el rechazo para 9 y permite que 8 llegue a la resta. Si recibes una excepción en vez de un resultado, anota el mensaje y revisa qué llamada produjo el error y con qué datos.

## Aplicación laboral

En un ticket de incidencia, registra la entrada, la salida esperada, la observada y los pasos para reproducirla. Tras corregir la condición, comprueba los casos justo por debajo, igual y por encima del límite.

## Comprueba tu comprensión

Conserva tus respuestas de esta lección como evidencia de qué comprobaste. Para cerrar Fundamentos, vuelve al primer requisito y explica cómo tus casos de prueba lo verifican.
