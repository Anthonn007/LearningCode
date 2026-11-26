## Objetivo

Distinguir guardar un valor bajo una clave de comprobar pertenencia. Conviene haber practicado variables, condicionales, bucles y funciones.

## Una situación cotidiana

Un inventario asocia cada código de producto a una cantidad. Una lista de asistencia puede registrar cada persona una sola vez.

## Concepto

Un diccionario asocia claves únicas a valores. Un conjunto representa elementos únicos. Algunas implementaciones usan una tabla hash, que calcula una posición a partir de la clave y gestiona las colisiones cuando distintas claves llegan a la misma posición. El orden y el coste exacto dependen de la implementación.

## Ejemplo paso a paso

```
stock = {"A12": 4, "B20": 8}
stock["A12"] = 6
vistos = CONJUNTO("A12", "B20", "A12")
MOSTRAR stock["A12"], TAMAÑO(vistos)
```

La asignación sustituye el valor 4 por 6. El código A12 aparece dos veces en la entrada del conjunto, que conserva dos elementos. La salida es 6 y 2.

## Aplicación laboral

Usa un diccionario para consultar existencias por código y un conjunto para detectar códigos ya procesados. Si buscas una clave ausente, distingue entre ausencia y una existencia igual a cero.

## Comprueba tu comprensión

Explica qué operación es habitual en esta estructura y por qué el ejemplo la usa. Continúa con «Pilas y colas» para comparar otra forma de almacenar datos.
