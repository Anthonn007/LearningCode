## Objetivo

Agrupar movimientos por producto y aplicar condiciones al resultado de cada grupo.

## Una situación cotidiana

En una pila de comprobantes de almacén puedes separar primero los de cada producto, sumar sus unidades y elegir después los grupos que alcanzaron un umbral.

## Concepto

WHERE filtra filas antes de agrupar. GROUP BY forma un grupo por código. HAVING filtra los grupos por el resultado de una agregación.

## Ejemplo paso a paso

```
SELECT codigo, SUM(unidades) AS total_salidas
FROM (VALUES
    (N'A12', N'aceptada', 3),
    (N'A12', N'aceptada', 5),
    (N'B20', N'aceptada', 4),
    (N'B20', N'rechazada', 7)
) AS movimientos(codigo, estado, unidades)
WHERE estado = N'aceptada'
GROUP BY codigo
HAVING SUM(unidades) >= 5
ORDER BY codigo;
```

La salida rechazada de 7 queda fuera por WHERE. A12 suma 8 y B20 suma 4. HAVING conserva solo A12, así que el reporte devuelve una fila con total_salidas igual a 8.

## Aplicación laboral

Un informe de reposición puede destacar productos con muchas salidas aceptadas. Define si el umbral incluye la igualdad y si el reporte debe mostrar productos sin movimientos.
