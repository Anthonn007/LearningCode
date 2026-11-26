## Objetivo

Expresar una decisión y probar qué ocurre en el límite. Si es tu primer contacto con estos temas, repasa el módulo de introducción a la programación.

## Una situación cotidiana

Una persona que atiende un mostrador revisa el horario antes de aceptar una solicitud.

## Concepto

Una condición produce un valor verdadero o falso. SI ejecuta un bloque cuando la condición se cumple. SI NO cubre el resto de casos.

## Ejemplo paso a paso

```
LEER cantidad, existencias
SI cantidad <= 0 ENTONCES
  MOSTRAR "Cantidad inválida"
SI NO SI cantidad <= existencias ENTONCES
  MOSTRAR "Pedido aceptado"
SI NO
  MOSTRAR "Sin existencias suficientes"
FIN SI
```

Con 5 existencias, 0 entra en la primera rama, 5 en la segunda y 6 en la tercera. El orden importa. Validar al inicio evita aceptar una cantidad inválida.

## Aplicación laboral

Al revisar un ticket de negocio, pregunta si una compra por la cantidad exacta disponible debe aceptarse. Registra ese valor como caso de prueba.

## Comprueba tu comprensión

Explica qué dato cambia y qué resultado produce el ejemplo. Luego resuelve el ejercicio con papel y lápiz. La siguiente lección es «Repetición con bucles».

