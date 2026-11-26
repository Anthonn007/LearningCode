## Objetivo

Seguir la espera de una operación de entrada y salida y manejar su resultado. Conviene haber practicado variables, funciones y listas.

## Una situación cotidiana

Al encargar comida, puedes seguir conversando mientras se prepara. Retomas la tarea del pedido cuando te avisan que está listo.

## Concepto

Una operación asíncrona puede completar su resultado más adelante. Una espera asíncrona suspende esa función hasta tener el resultado y permite que el entorno atienda otras tareas. La asincronía por sí sola no implica ejecución en paralelo.

## Ejemplo paso a paso

```
FUNCIÓN ASÍNCRONA cargarPedido(id)
  MOSTRAR "Cargando"
  INTENTAR
    pedido = ESPERAR consultarPedido(id)
    MOSTRAR pedido.estado
  CAPTURAR error
    MOSTRAR "No se pudo cargar el pedido"
  FIN INTENTAR
FIN FUNCIÓN
```

Si la consulta tiene éxito, se muestra «Cargando» y, más tarde, el estado que llega. Si falla, el camino de error muestra el mensaje correspondiente. Durante la espera el entorno puede atender otra interacción.

## Aplicación laboral

Un panel puede desactivar el botón de carga mientras espera para evitar clics duplicados y volver a habilitarlo al finalizar, tanto si la consulta tiene éxito como si falla.

## Comprueba tu comprensión

Señala dónde vive el estado del pedido y qué desencadena un cambio. Compara con la lección de eventos. Un mismo sistema puede usar los dos estilos.

