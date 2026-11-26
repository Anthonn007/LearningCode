## Objetivo

Distinguir la definición de una clase del estado de cada instancia. Antes de empezar, repasa variables, funciones y la introducción a objetos.

## Una situación cotidiana

Una plantilla de pedido indica qué campos llenar. Cada pedido rellenado tiene su propio identificador y estado.

## Concepto

La clase declara atributos y métodos. El constructor recibe los datos necesarios para inicializar una instancia. Una llamada a un método trabaja con el estado del objeto que la recibe.

## Ejemplo paso a paso

```
CLASE Pedido
  ATRIBUTOS id, estado

  CONSTRUCTOR(codigo)
    id = codigo
    estado = "pendiente"

  MÉTODO descripcion()
    RETORNAR id + " / " + estado
FIN CLASE

primero = NUEVO Pedido("A-12")
segundo = NUEVO Pedido("A-13")
MOSTRAR primero.descripcion()
MOSTRAR segundo.descripcion()
```

Cada ejecución de NUEVO inicializa una instancia distinta. El primer objeto guarda A-12 y el segundo A-13. Los dos empiezan pendientes y producen descripciones diferentes.

## Aplicación laboral

Al registrar un pedido, inicializa el identificador y el estado inicial en el constructor. Si el identificador es obligatorio, rechaza uno vacío antes de entregar un objeto al resto del sistema.

## Comprueba tu comprensión

Explica qué responsabilidad tiene cada objeto y comprueba el resultado con el ejercicio. Continúa con «Encapsulamiento y abstracción».
