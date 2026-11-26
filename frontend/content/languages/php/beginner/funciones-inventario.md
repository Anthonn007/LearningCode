## Objetivo

Usar una función tipada para verificar la disponibilidad y producir un resultado comprobable.

## Una situación cotidiana

Quien atiende el almacén revisa primero que la solicitud sea válida y después que haya suficientes unidades.

## Concepto

Una función puede declarar tipos de parámetros y de retorno. declare(strict_types=1) exige coincidencia de tipos escalares en las llamadas que hace este archivo, con las excepciones que permite PHP. La función devuelve un arreglo asociativo con el estado y el saldo.

## Ejemplo paso a paso

```
<?php
declare(strict_types=1);

function calcularSalida(int $stock, int $cantidad): array
{
    if ($cantidad <= 0) {
        return ['estado' => 'cantidad inválida', 'restante' => $stock];
    }
    if ($cantidad > $stock) {
        return ['estado' => 'stock insuficiente', 'restante' => $stock];
    }
    return ['estado' => 'aceptada', 'restante' => $stock - $cantidad];
}

$resultado = calcularSalida(8, 3);
echo $resultado['estado'], ': ', $resultado['restante'], PHP_EOL;
```

Con stock 8 y cantidad 3, ambas condiciones son falsas y el resultado contiene aceptada y 5. Si en este archivo pasas la cadena '3' como cantidad, PHP genera un TypeError antes de entrar a la función. El stock inicial debe ser no negativo.

## Aplicación laboral

Los formularios HTML suelen entregar texto. Valida y convierte la entrada antes de llamar a calcularSalida para presentar un mensaje claro y conservar separadas la entrada y la regla.
