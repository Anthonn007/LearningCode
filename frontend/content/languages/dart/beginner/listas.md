## Objetivo

Declarar una lista de enteros y recorrer sus elementos. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Un reporte registra una cantidad de unidades por cada día de la semana que ya terminó. La lista crece a medida que llegan nuevos datos.

## Concepto

List<int> representa una lista de enteros. Una referencia final permanece asociada a la misma lista, pero una lista creada con un literal ordinario permite cambiar su contenido.

## Ejemplo paso a paso

```
void main() {
  final List<int> unidades = [2, 5, 3];
  unidades.add(4);

  var total = 0;
  for (final cantidad in unidades) {
    total += cantidad;
  }
  print('Total: $total');
}
```

add incorpora 4 al final. El bucle acumula 2, 7, 10 y 14. print muestra «Total: 14». Con unidades.add('4'), el argumento es String y el analizador rechaza la llamada.

## Aplicación laboral

Cuando los datos provienen de un formulario, conviértelos y valídalos antes de agregarlos. Mantén la colección tipada para que otras partes del programa puedan operar con enteros.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

