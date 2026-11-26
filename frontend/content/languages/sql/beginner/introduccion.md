## Objetivo

Elegir columnas, filtrar filas y ordenar resultados. Puedes seguir el ejemplo con papel y lápiz.

## Una situación cotidiana

Al revisar un inventario, puedes quedarte con los productos que tienen existencias y anotar solamente el nombre y la cantidad.

## Concepto

SELECT define las columnas del resultado, FROM identifica la fuente y WHERE conserva filas que cumplen una condición. ORDER BY determina el orden del resultado.

## Ejemplo paso a paso

```
SELECT nombre, existencias
FROM (VALUES (N'Cuaderno', 8), (N'Lápiz', 0), (N'Regla', 4))
    AS productos(nombre, existencias)
WHERE existencias > 0
ORDER BY existencias DESC;
```

VALUES crea tres filas de práctica y AS da nombre a la fuente y sus columnas. WHERE descarta Lápiz. SELECT devuelve nombre y existencias. DESC coloca Cuaderno con 8 antes de Regla con 4.

## Aplicación laboral

Un informe de almacén puede listar productos bajo un umbral para preparar un pedido. El equipo debe acordar si el umbral incluye productos agotados.

## Errores frecuentes y buenas prácticas

El orden de las filas puede variar cuando se omite ORDER BY. Si necesitas un orden estable con cantidades iguales, añade una columna de desempate.

## Resumen y práctica

Elegir columnas, filtrar filas y ordenar resultados. Antes de mirar la solución del ejercicio, anota los datos de entrada y anticipa qué resultado debería producir el ejemplo. Consulta el plan del curso para ver los próximos temas.

