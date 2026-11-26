## Objetivo

Transformar una petición ambigua en reglas que se puedan verificar. Este caso utiliza variables, funciones y condicionales.

## Una situación cotidiana

Una persona de almacén pide «controlar las salidas». Antes de construir algo, necesitas saber qué cuenta como salida y cuándo se permite.

## Concepto

Un requisito describe una necesidad. Un criterio de aceptación concreta una condición observable para comprobar que la solución cumple esa necesidad. Identifica qué se conoce, qué falta y quién puede aclararlo.

## Ejemplo paso a paso

```
Caso: registrar la salida de un producto conocido.
Regla 1: la cantidad debe ser un entero mayor que cero.
Regla 2: se acepta si la cantidad es menor o igual al stock disponible.
Regla 3: al aceptar, resta la cantidad y devuelve el stock restante.
Regla 4: al rechazar, devuelve el motivo y conserva el stock.
```

Con stock 8 y cantidad 8, la solicitud se acepta y quedan 0 unidades. Con cantidad 9, se rechaza por stock insuficiente y quedan 8. El alcance inicial presupone que el producto existe. Si se incorpora la búsqueda por código, hay que acordar qué respuesta recibe un código desconocido.

## Aplicación laboral

Antes de estimar un ticket, revisa cada criterio con la persona que solicitó el cambio. Escribir un ejemplo aceptado y otro rechazado permite comprobar que ambas partes entendieron la misma regla.

## Comprueba tu comprensión

Conserva tus respuestas de esta lección como evidencia de qué comprobaste. Continúa con «Descomposición, patrones y abstracción».
