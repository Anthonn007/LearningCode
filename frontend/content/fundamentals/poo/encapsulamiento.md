## Objetivo

Exponer una operación útil y mantener las reglas del estado dentro del objeto. Antes de empezar, repasa variables, funciones y la introducción a objetos.

## Una situación cotidiana

Un cajero acepta una solicitud de retiro y verifica el saldo. Quien usa el cajero solo necesita conocer qué datos enviar y cómo saber si la solicitud se aceptó.

## Concepto

El encapsulamiento controla el acceso al estado. Una abstracción presenta las operaciones relevantes y sus garantías. El método confirmar comprueba que el pedido tenga artículos y que siga pendiente.

## Ejemplo paso a paso

```
CLASE Pedido
  PRIVADO estado = "pendiente"
  PRIVADO unidades

  CONSTRUCTOR(cantidad)
    unidades = cantidad

  MÉTODO confirmar()
    SI estado != "pendiente" O unidades <= 0 ENTONCES RETORNAR FALSO
    estado = "confirmado"
    RETORNAR VERDADERO
FIN CLASE
```

Con dos unidades, la primera confirmación devuelve verdadero y cambia el estado. La segunda devuelve falso y conserva confirmado. Con cero unidades, la condición impide confirmar y el estado sigue pendiente.

## Aplicación laboral

Un controlador puede llamar a confirmar sin reproducir las reglas sobre estados. En un sistema con devoluciones, añade operaciones que representen las transiciones autorizadas y prueba cada camino.

## Comprueba tu comprensión

Explica qué responsabilidad tiene cada objeto y comprueba el resultado con el ejercicio. Continúa con «Herencia y polimorfismo».
