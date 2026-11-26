## Objetivo

Elegir ejemplos que cubran resultados distintos y comprobar todos los datos de salida. Este caso utiliza variables, funciones y condicionales.

## Una situación cotidiana

Al probar una puerta con límite de altura, compruebas alguien justo en el límite y personas ligeramente por debajo y por encima.

## Concepto

Un caso de prueba especifica una entrada y el resultado esperado. Los valores límite prueban el punto donde cambia una decisión. Usa las reglas para fijar la expectativa antes de ejecutar el programa.

## Ejemplo paso a paso

```
Stock | Cantidad | Estado esperado    | Restante
8     | 7        | aceptada           | 1
8     | 8        | aceptada           | 0
8     | 9        | stock insuficiente | 8
8     | 0        | cantidad inválida  | 8
8     | 2.5      | cantidad inválida  | 8
```

Los tres primeros casos ejercitan el umbral del stock. Los dos últimos comprueban reglas diferentes, aunque devuelvan el mismo mensaje. En cada fila se validan tanto el estado como el stock restante.

## Aplicación laboral

Cuando una corrección cambia una regla, conserva un caso que hubiera fallado antes. Una prueba puede detectar una resta aplicada por error a una solicitud rechazada aunque el mensaje parezca correcto.

## Comprueba tu comprensión

Conserva tus respuestas de esta lección como evidencia de qué comprobaste. Continúa con «Interpretar fallos y depurar paso a paso».
