## Objetivo

Distinguir tres formas de ordenar una lista y reconocer el efecto de cada pasada. Como preparación, repasa listas, bucles y funciones.

## Una situación cotidiana

Puedes ordenar tarjetas intercambiando vecinas, buscando la menor que falta o insertando cada tarjeta nueva en su lugar entre las ya ordenadas.

## Concepto

Burbuja compara pares vecinos y los intercambia si están invertidos. Selección busca el mínimo de la zona pendiente y lo lleva al comienzo. Inserción amplía la zona ordenada colocando cada elemento nuevo en su posición.

## Ejemplo paso a paso

```
Inicio     [5, 2, 4, 1]
Burbuja    [2, 4, 1, 5] tras recorrer los pares vecinos de izquierda a derecha
Selección  [1, 2, 4, 5] tras intercambiar el mínimo con la primera posición
Inserción  [2, 5, 4, 1] tras insertar el segundo elemento en el prefijo
```

Cada fila parte de la lista inicial. En burbuja, el 5 pasa junto a 2, luego junto a 4 y después junto a 1. En selección, 1 y 5 intercambian posiciones. En inserción, 2 se coloca antes que 5 y el prefijo ordenado queda [2, 5]. Una pasada puede coincidir con el resultado final por casualidad, como en selección para estos datos.

## Aplicación laboral

La inserción puede ser adecuada para una lista pequeña que ya está casi ordenada. Para ordenar entradas grandes, mide con datos representativos y considera el algoritmo de ordenamiento de la biblioteca.

## Comprueba tu comprensión

Predice el siguiente paso de la traza antes de revisar el resultado. Justifica una decisión del algoritmo con tus propias palabras. La próxima lección es «Recursividad y casos base».
