## Objetivo

Predecir qué elemento sale primero según las reglas de la estructura. Conviene haber practicado variables, condicionales, bucles y funciones.

## Una situación cotidiana

De una pila de platos retiras primero el que colocaste arriba. En una fila de atención se atiende primero a quien llegó antes.

## Concepto

Una pila usa LIFO, último en entrar y primero en salir. Una cola usa FIFO, primero en entrar y primero en salir. Antes de extraer, decide cómo manejar una estructura vacía.

## Ejemplo paso a paso

```
pila = PILA_VACÍA()
cola = COLA_VACÍA()
PARA CADA tarea EN ["A", "B", "C"] HACER
  APILAR(pila, tarea)
  ENCOLAR(cola, tarea)
FIN PARA
MOSTRAR DESAPILAR(pila), DESENCOLAR(cola)
```

Después de insertar A, B y C, la pila entrega C y la cola entrega A. B y C quedan en la cola. A y B quedan en la pila.

## Aplicación laboral

Un editor puede usar una pila para deshacer acciones recientes. Una cola sirve para atender trabajos en orden de llegada cuando todos tienen la misma prioridad.

## Comprueba tu comprensión

Explica qué operación es habitual en esta estructura y por qué el ejemplo la usa. Continúa con «Listas enlazadas» para comparar otra forma de almacenar datos.
