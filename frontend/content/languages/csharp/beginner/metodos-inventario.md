## Objetivo

Separar una decisión de la salida de consola y devolver el resultado de forma explícita.

## Una situación cotidiana

La persona que autoriza una entrega puede comunicar su decisión y las unidades restantes. Quien prepara el informe decide cómo mostrar esos datos.

## Concepto

Un método recibe parámetros con tipos y devuelve un resultado. Una tupla con nombres permite devolver varios datos relacionados. Aquí el método calcula el resultado y la consola lo presenta.

## Ejemplo paso a paso

```
var salida = CalcularSalida(8, 8);
Console.WriteLine($"{salida.Estado}: {salida.Restante}");

static (string Estado, int Restante) CalcularSalida(int stock, int cantidad)
{
    if (cantidad <= 0)
        return ("cantidad inválida", stock);

    if (cantidad > stock)
        return ("stock insuficiente", stock);

    return ("aceptada", stock - cantidad);
}
```

La cantidad 8 supera cero y no es mayor que el stock. El método llega a la resta y devuelve aceptada con 0. Con 9 toma la segunda salida y devuelve stock insuficiente con 8. El stock inicial debe ser no negativo.

## Aplicación laboral

Una prueba puede comparar ambos campos del resultado sin capturar texto de consola. En una aplicación, actualiza el inventario únicamente tras una salida aceptada.
