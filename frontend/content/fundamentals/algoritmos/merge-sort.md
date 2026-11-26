## Objetivo

Dividir una lista y combinar dos segmentos ordenados sin perder elementos. Como preparación, repasa listas, bucles y funciones.

## Una situación cotidiana

Supón que tienes dos montones de fichas ya ordenados. Compara las fichas de arriba y toma la menor. Cuando se acaba un montón, recoge las fichas que todavía quedan en el otro.

## Concepto

Merge Sort divide una lista en mitades hasta que cada segmento tiene cero o un elemento. Después combina los segmentos escogiendo repetidamente el menor de sus dos candidatos. Si toma el elemento del segmento izquierdo cuando hay un empate, conserva el orden relativo de los elementos equivalentes.

## Ejemplo paso a paso

```
Dividir      [7, 2, 5, 3] → [7, 2] y [5, 3]
Dividir      [7, 2] → [7] y [2]    [5, 3] → [5] y [3]
Combinar     [2, 7] y [3, 5]
Elegir       2 → 3 → 5 → 7
Resultado    [2, 3, 5, 7]
```

Durante la última combinación, se compara 2 con 3 y se toma 2. Luego se compara 7 con 3 y se toma 3. Se toma 5 al compararlo con 7, y se agrega el 7 restante. El ordenamiento hace O(n log n) trabajo y su implementación habitual para arreglos usa O(n) espacio auxiliar.

## Aplicación laboral

Al ordenar pedidos por fecha, la estabilidad permite mantener el orden previo de los pedidos con la misma fecha. Especifica qué se espera en los empates antes de elegir la herramienta.

## Comprueba tu comprensión

Predice el siguiente paso de la traza antes de revisar el resultado. Justifica una decisión del algoritmo con tus propias palabras. La próxima lección es «Quick Sort y particiones».
