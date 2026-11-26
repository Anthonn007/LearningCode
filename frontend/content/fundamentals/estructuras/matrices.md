## Objetivo

Leer y modificar una celda usando fila y columna. Conviene haber practicado variables, condicionales, bucles y funciones.

## Una situación cotidiana

Una sala de cine identifica cada asiento con dos datos. El asiento 2 de la fila 1 y el asiento 1 de la fila 2 ocupan lugares distintos.

## Concepto

Una matriz rectangular representa datos por filas y columnas. En este pseudocódigo cada fila tiene la misma cantidad de columnas y ambos índices empiezan en cero.

## Ejemplo paso a paso

```
asientos = [[0, 1, 0], [1, 0, 0]]
MOSTRAR asientos[0][1]
asientos[1][2] = 1
MOSTRAR asientos[1]
```

La primera salida es 1. La asignación cambia la tercera columna de la segunda fila. La segunda salida es [1, 0, 1].

## Aplicación laboral

Un sistema de reservas puede representar una sala pequeña como matriz. Si el recinto es irregular o tiene muchos espacios que nunca se usan, una representación por coordenadas y valores puede ocupar menos.

## Comprueba tu comprensión

Explica qué operación es habitual en esta estructura y por qué el ejemplo la usa. Continúa con «Diccionarios, conjuntos y tablas hash» para comparar otra forma de almacenar datos.
