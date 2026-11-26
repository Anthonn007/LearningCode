## Objetivo

Seguir referencias entre nodos y entender cuándo cuesta encontrar una posición. Conviene haber practicado variables, condicionales, bucles y funciones.

## Una situación cotidiana

Imagina una búsqueda del tesoro en la que cada pista señala dónde está la siguiente. Para encontrar la tercera pista debes seguir las anteriores.

## Concepto

Cada nodo de una lista simplemente enlazada reúne un dato y una referencia al siguiente nodo. Conociendo el nodo anterior, una inserción solo cambia referencias locales. Buscar un índice puede exigir recorrer varios nodos y cada referencia ocupa espacio.

## Ejemplo paso a paso

```
cabeza → A → B → C → NULO
nuevo = NODO("X")
nuevo.siguiente = A.siguiente
A.siguiente = nuevo
MOSTRAR RECORRER(cabeza)
```

X apunta primero a B para conservar la cadena existente. Después A cambia su referencia a X. El recorrido muestra A, X, B y C.

## Aplicación laboral

Una cola implementada con nodos puede agregar al final y quitar del comienzo sin mover todos los elementos si guarda referencias al inicio y al final. Una lista dinámica suele ser más cómoda para consultar por índice.

## Comprueba tu comprensión

Explica qué operación es habitual en esta estructura y por qué el ejemplo la usa. Continúa con «Árboles y jerarquías» para comparar otra forma de almacenar datos.
