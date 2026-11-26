## Objetivo

Vincular una interacción a un estado que se conserva entre renderizados. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Un panel de inventario muestra cuántas unidades has agregado. Cada clic cambia el contador y la pantalla refleja el nuevo valor.

## Concepto

useState devuelve el estado del render actual y una función para solicitar una actualización. onClick recibe el manejador. Cuando el siguiente estado depende del anterior, puedes pasar una función de actualización.

## Ejemplo paso a paso

```
import { useState } from 'react';

export default function Contador() {
  const [cantidad, setCantidad] = useState(0);
  return (
    <button type="button" onClick={() => setCantidad(actual => actual + 1)}>
      Unidades: {cantidad}
    </button>
  );
}
```

En el primer render se muestra «Unidades: 0». Al pulsar, el manejador solicita sumar uno y React vuelve a renderizar con el nuevo estado. Tras tres pulsaciones se muestra «Unidades: 3». Usa el fragmento en un proyecto React configurado para JSX.

## Aplicación laboral

Si varios componentes necesitan leer el mismo contador, considera conservar su estado en un componente padre y pasar los datos y las acciones mediante props.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

