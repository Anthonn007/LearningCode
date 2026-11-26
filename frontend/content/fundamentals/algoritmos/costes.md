## Objetivo

Identificar cómo crece el trabajo y la memoria al aumentar la entrada. Como preparación, repasa listas, bucles y funciones.

## Una situación cotidiana

Revisar una factura por cada cliente crece con el número de clientes. Comparar cada cliente con todos los demás crece mucho más rápido.

## Concepto

La complejidad temporal describe cómo crece el número de operaciones y la espacial cómo crece la memoria empleada. Cuando indicamos espacio auxiliar, contamos la memoria adicional sin incluir los datos de entrada. Big O expresa una cota superior de crecimiento para entradas suficientemente grandes.

## Ejemplo paso a paso

```
Operación                            Tiempo       Espacio auxiliar
Acumular todos los elementos         O(n)         O(1)
Copiar todos los elementos           O(n)         O(n)
Comparar cada par de elementos       O(n²)        O(1)
Búsqueda binaria iterativa           O(log n)     O(1)
```

Para 4 elementos hay 4 visitas en un recorrido y 6 pares distintos. Para 8 hay 8 visitas y 28 pares. Un recorrido puede mantener solo un acumulador. Una copia guarda un elemento adicional por cada elemento original.

## Aplicación laboral

Para detectar duplicados puedes comparar todos los pares o guardar los identificadores vistos en un conjunto hash. Con operaciones de pertenencia de tiempo constante esperado, el conjunto reduce el trabajo esperado de O(n²) a O(n), a cambio de hasta O(n) memoria adicional. Valida el intercambio con datos y mediciones reales.

## Comprueba tu comprensión

Predice el siguiente paso de la traza antes de revisar el resultado. Justifica una decisión del algoritmo con tus propias palabras. Puedes volver a una lección anterior y comparar su coste con otra estrategia.
