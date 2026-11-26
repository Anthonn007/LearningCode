## Objetivo

Declarar valores con tipos e interpolar un resultado. Puedes seguir el ejemplo con papel y lápiz.

## Una situación cotidiana

En un recibo, el número de unidades y el texto impreso cumplen funciones diferentes. Un tipo ayuda a distinguir qué se puede hacer con cada valor.

## Concepto

int representa valores enteros y final indica que una variable solo se asigna una vez. Una cadena admite interpolación con un signo de dólar seguido de un identificador.

## Ejemplo paso a paso

```
void main() {
  final int precio = 90;
  final int cantidad = 4;
  final int total = precio * cantidad;
  print('Total: $total');
}
```

main identifica el inicio. Las primeras dos declaraciones fijan los datos. La multiplicación produce 360 y print muestra Total: 360 al interpolar ese valor.

## Aplicación laboral

Una pantalla de ventas puede calcular el total a partir de una cantidad obtenida en el formulario. La conversión y la validación deben ocurrir antes del cálculo.

## Errores frecuentes y buenas prácticas

Conserva el cálculo como número y conviértelo a texto al mostrarlo. Cuando interpolas una expresión completa, encierra la expresión entre llaves.

## Resumen y práctica

Declarar valores con tipos e interpolar un resultado. Antes de mirar la solución del ejercicio, anota los datos de entrada y anticipa qué resultado debería producir el ejemplo. Consulta el plan del curso para ver los próximos temas.

