## Objetivo

Seguir una partición y explicar cómo el pivote afecta el trabajo. Como preparación, repasa listas, bucles y funciones.

## Una situación cotidiana

Si eliges una tarjeta como referencia, puedes agrupar las menores a un lado, las iguales juntas y las mayores al otro lado.

## Concepto

Quick Sort selecciona un pivote, particiona los elementos y ordena recursivamente los grupos pendientes. En este ejemplo, usamos tres grupos separados para seguir las comparaciones. Otras implementaciones particionan dentro del arreglo.

## Ejemplo paso a paso

```
Entrada       [6, 2, 8, 4, 2]
Pivote        4
Menores       [2, 2]
Iguales       [4]
Mayores       [6, 8]
Orden final   [2, 2, 4, 6, 8]
```

Se compara cada valor con el 4. Los dos 2 quedan en menores y el 6 y el 8 quedan en mayores. Tras ordenar las particiones, se concatenan menores, iguales y mayores. Las particiones equilibradas dan O(n log n) trabajo. Las particiones muy desiguales repetidas pueden llevar a O(n²).

## Aplicación laboral

Una implementación que siempre usa el primer elemento como pivote puede degradarse con datos ya ordenados. Una elección aleatoria reduce la probabilidad de esa secuencia de particiones, aunque el peor caso sigue siendo posible.

## Comprueba tu comprensión

Predice el siguiente paso de la traza antes de revisar el resultado. Justifica una decisión del algoritmo con tus propias palabras. La próxima lección es «Complejidad temporal, espacial y Big O».
