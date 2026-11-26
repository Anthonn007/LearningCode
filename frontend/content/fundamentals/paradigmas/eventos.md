## Objetivo

Distinguir un evento de la función que lo atiende. Conviene haber practicado variables, funciones y listas.

## Una situación cotidiana

Cuando suena el timbre de una tienda, alguien sigue un procedimiento previsto para atender. El procedimiento se prepara antes de que ocurra el aviso.

## Concepto

Un evento representa algo que sucedió. Un manejador es una función registrada para reaccionar ante un tipo de evento. El emisor puede comunicar el hecho a varios manejadores.

## Ejemplo paso a paso

```
AL RECIBIR PedidoConfirmado HACER registrarActividad
AL RECIBIR PedidoConfirmado HACER actualizarPanel

EMITIR PedidoConfirmado CON id = 42
```

Al registrar manejadores aún no hay un pedido confirmado. Cuando se emite el evento con id 42, ambos manejadores reciben el dato. Un manejador registra la actividad y el otro actualiza el panel.

## Aplicación laboral

En una interfaz web, el clic de un botón puede iniciar la confirmación. Si el servidor acepta el cambio, la aplicación puede comunicar ese resultado a los componentes interesados. En este ejemplo, cada manejador trabaja sin depender del orden del otro.

## Comprueba tu comprensión

Señala dónde vive el estado del pedido y qué desencadena un cambio. Continúa con «Programación asíncrona».

