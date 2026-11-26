## Objetivo

Elegir cómo guardar una secuencia y recuperar un dato por posición. Conviene haber practicado variables, condicionales, bucles y funciones.

## Una situación cotidiana

Piensa en una fila de casilleros. Con el número del casillero puedes ir directo a él. Si quieres insertar otro en el medio, quizá debas mover los que vienen después.

## Concepto

Un arreglo clásico almacena elementos de forma contigua y tiene una longitud fija tras crearlo. Una lista dinámica basada en un arreglo puede ampliar su capacidad al agregar elementos. Usaremos índices desde cero y una lista dinámica en el ejemplo.

## Ejemplo paso a paso

```
ventas = [140, 90, 210]
MOSTRAR ventas[1]
AGREGAR 80 AL FINAL DE ventas
MOSTRAR LONGITUD(ventas)
```

Las posiciones iniciales son 0, 1 y 2. La primera salida es 90. Después de agregar 80 existen cuatro elementos y el último está en la posición 3.

## Aplicación laboral

Una pantalla de ventas puede mostrar importes en el orden de captura. Usa una lista dinámica si aún no sabes cuántos importes llegarán. Insertar en medio de una lista respaldada por un arreglo puede requerir desplazar elementos.

## Comprueba tu comprensión

Explica qué operación es habitual en esta estructura y por qué el ejemplo la usa. Continúa con «Matrices y coordenadas» para comparar otra forma de almacenar datos.
