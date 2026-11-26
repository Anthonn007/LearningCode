## Objetivo

Dividir el problema en tareas y conservar los datos que influyen en la decisión. Este caso utiliza variables, funciones y condicionales.

## Una situación cotidiana

Para tramitar una salida en papel, alguien recibe la solicitud, comprueba la cifra, mira el stock y comunica el resultado. Esas tareas también se pueden identificar en el programa.

## Concepto

Descomponer permite trabajar con partes manejables. Un patrón identifica una operación que reaparece en distintos casos. Abstraer consiste en conservar lo relevante para una tarea, como stock y cantidad, mientras se dejan fuera datos como el nombre del producto.

## Ejemplo paso a paso

```
Formulario → validar cantidad → calcular decisión → mostrar resultado

calcular decisión recibe:
  stock disponible
  cantidad solicitada

calcular decisión entrega:
  estado de la solicitud
  stock que resulta de aplicar la regla
```

Para stock 8 y cantidad 3, la decisión entrega aceptada y 5. El formulario puede mostrar esos datos, y un proceso de importación puede reutilizarlos para construir un informe. Los dos orígenes comparten la misma decisión.

## Aplicación laboral

Si una aplicación web y una importación necesitan la misma regla, coloca el cálculo en una pieza compartida. Cada entrada puede tener su propia lectura de datos y cada salida su propio formato.

## Comprueba tu comprensión

Conserva tus respuestas de esta lección como evidencia de qué comprobaste. Continúa con «Diseño y comprobación del algoritmo».
