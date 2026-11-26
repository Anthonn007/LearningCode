## Objetivo

Elegir una estrategia según el orden de los datos y reconocer cuándo un valor no existe. Como preparación, repasa listas, bucles y funciones.

## Una situación cotidiana

Para encontrar un nombre en una lista sin ordenar, puedes leerla desde el principio. En una guía ordenada, puedes abrir cerca del centro y elegir la mitad en la que todavía podría estar el nombre.

## Concepto

La búsqueda lineal inspecciona los elementos en orden. La binaria requiere datos ordenados con acceso directo por índice. Compara el elemento central y descarta el intervalo que ya no puede contener el valor.

## Ejemplo paso a paso

```
inicio = 0
fin = LONGITUD(datos) - 1
MIENTRAS inicio <= fin HACER
  medio = inicio + TRUNCAR((fin - inicio) / 2)
  SI datos[medio] = objetivo ENTONCES RETORNAR medio
  SI datos[medio] < objetivo ENTONCES inicio = medio + 1
  SI NO fin = medio - 1
FIN MIENTRAS
RETORNAR -1
```

En [3, 7, 10, 15, 21], la búsqueda de 15 empieza con índices 0 a 4. El centro es 2 y contiene 10. El intervalo pasa a 3–4. El nuevo centro es 3, contiene 15 y se devuelve 3. Si el intervalo queda vacío se devuelve -1.

## Aplicación laboral

Para una sola consulta en un archivo sin ordenar, recorrerlo puede ahorrar el trabajo de ordenarlo. Si el catálogo ya está ordenado y se realizan muchas consultas, la búsqueda binaria puede reducir las comparaciones.

## Comprueba tu comprensión

Predice el siguiente paso de la traza antes de revisar el resultado. Justifica una decisión del algoritmo con tus propias palabras. La próxima lección es «Burbuja, selección e inserción».
