## Objetivo

Agrupar el estado de un pedido y las operaciones que pueden modificarlo. Conviene haber practicado variables, funciones y listas.

## Una situación cotidiana

Una ficha de pedido conserva su estado. El personal sigue reglas para actualizarla, por ejemplo comprobar que esté pendiente antes de confirmarla.

## Concepto

Un objeto reúne datos y comportamiento. Una clase puede definir qué datos y operaciones tendrán sus instancias. Encapsular el estado permite controlar las transiciones mediante métodos.

## Ejemplo paso a paso

```
CLASE Pedido
  PRIVADO estado = "pendiente"

  MÉTODO confirmar()
    SI estado != "pendiente" ENTONCES RETORNAR FALSO
    estado = "confirmado"
    RETORNAR VERDADERO
FIN CLASE

pedido = NUEVO Pedido()
MOSTRAR pedido.confirmar()
MOSTRAR pedido.confirmar()
```

La primera llamada encuentra el estado pendiente, lo cambia a confirmado y devuelve verdadero. La segunda encuentra confirmado, devuelve falso y conserva el estado.

## Aplicación laboral

En una API de pedidos, el método de dominio puede validar el cambio de estado mientras el controlador se ocupa de traducir la respuesta al protocolo HTTP.

## Comprueba tu comprensión

Señala dónde vive el estado del pedido y qué desencadena un cambio. Continúa con «Programación funcional y declarativa».

