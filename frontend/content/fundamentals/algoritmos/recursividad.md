## Objetivo

Definir un caso base y comprobar que cada llamada se acerca a él. Como preparación, repasa listas, bucles y funciones.

## Una situación cotidiana

Para contar una fila de cajas, puedes contar la primera y pedir que se cuenten las restantes. Cuando no quedan cajas, la respuesta es cero.

## Concepto

Una función recursiva se llama a sí misma con un problema más pequeño. El caso base devuelve un resultado directamente. Cada llamada pendiente puede consumir espacio en la pila de ejecución.

## Ejemplo paso a paso

```
FUNCIÓN sumaHasta(n)
  SI n = 0 ENTONCES RETORNAR 0
  RETORNAR n + sumaHasta(n - 1)
FIN FUNCIÓN
```

Para n = 3, las llamadas llegan a 3, 2, 1 y 0. El caso base devuelve 0. Las llamadas pendientes devuelven 1, luego 3 y por último 6. El ejemplo recibe solo enteros no negativos.

## Aplicación laboral

Al recorrer un árbol de carpetas, puedes procesar una carpeta y llamar a la misma función para sus hijos. En jerarquías muy profundas, un recorrido con una pila explícita evita acumular llamadas en la pila del entorno.

## Comprueba tu comprensión

Predice el siguiente paso de la traza antes de revisar el resultado. Justifica una decisión del algoritmo con tus propias palabras. La próxima lección es «Merge Sort y combinación de listas».
