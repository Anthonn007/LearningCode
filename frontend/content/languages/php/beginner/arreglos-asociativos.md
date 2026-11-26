## Objetivo

Consultar datos por clave y distinguir un valor ausente de un cero. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Un almacén busca la existencia por código de producto. Un registro de cero indica un producto conocido sin unidades disponibles.

## Concepto

Un arreglo de PHP puede asociar claves con valores. array_key_exists comprueba si la clave existe, incluso si está asociada a null. El acceso con corchetes recupera el valor de una clave presente.

## Ejemplo paso a paso

```
<?php
$stock = ['A12' => 4, 'B20' => 0];
$codigo = 'B20';

if (array_key_exists($codigo, $stock)) {
    echo 'Unidades: ', $stock[$codigo], PHP_EOL;
} else {
    echo 'Código desconocido', PHP_EOL;
}
```

B20 existe y su valor es 0, así que se imprime «Unidades: 0». Cambiar el código a Z99 toma la rama de clave desconocida. Si se introduce null como valor, la clave todavía existe. Este inventario usa cantidades enteras.

## Aplicación laboral

Valida el código en la entrada y comprueba que la cantidad almacenada sea un entero. Diferenciar código desconocido y producto agotado permite mostrar mensajes correctos.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

