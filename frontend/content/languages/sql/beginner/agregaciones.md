## Objetivo

Distinguir contar filas, contar datos presentes y sumar importes. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Para cerrar una caja puedes contar los recibos y sumar sus importes. Si falta un importe, ese recibo todavía existe.

## Concepto

COUNT(*) cuenta filas. COUNT(columna) cuenta los valores distintos de NULL, incluidos los ceros. SUM(columna) suma los valores presentes. Sobre un conjunto vacío, COUNT devuelve cero y SUM devuelve NULL.

## Ejemplo paso a paso

```
SELECT COUNT(*) AS pedidos,
       COUNT(importe) AS importes_registrados,
       SUM(importe) AS importe_total
FROM (VALUES (N'confirmado', 450),
             (N'confirmado', NULL),
             (N'pendiente', 160)) AS datos(estado, importe)
WHERE estado = N'confirmado';
```

WHERE conserva las dos filas confirmadas. COUNT(*) devuelve 2, COUNT(importe) devuelve 1 y SUM(importe) devuelve 450. El importe pendiente queda fuera del cálculo.

## Aplicación laboral

En un reporte conviene mostrar cuántos importes faltan para que el equipo pueda interpretar la suma. Si el informe debe mostrar cero cuando no hay importes, COALESCE(SUM(importe), 0) lo expresa.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

