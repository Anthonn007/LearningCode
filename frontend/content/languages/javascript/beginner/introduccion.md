## Objetivo

Elegir entre const y let y observar un cambio de valor. Puedes seguir el ejemplo con papel y lápiz.

## Una situación cotidiana

Un contador de una tienda cambia cuando llega un cliente. La capacidad máxima permanece fija durante el turno.

## Concepto

const pide una inicialización y evita reasignar ese identificador. let permite reasignarlo. var tambi?n permite reasignar, pero su alcance es de funci?n (o global en un script) y no de bloque. En c?digo nuevo, usa const por defecto y let cuando debas reasignar. El número 12 y la cadena «12» son valores de tipos diferentes.

## Ejemplo paso a paso

```
const capacidad = 12;
let asistentes = 3;
asistentes = asistentes + 2;
console.log(capacidad - asistentes);
```

La primera línea fija el máximo. La segunda inicia el contador. La tercera suma 2 al valor actual y guarda 5. La consola muestra 7 lugares disponibles.

## Aplicación laboral

Una interfaz de reservas lee formularios. Un campo de texto entrega una cadena, así que debes convertir y validar su valor antes de usarlo como cantidad.

## Errores frecuentes y buenas prácticas

El operador + puede concatenar cadenas. Comprueba el tipo del dato antes de hacer aritmética y prefiere const cuando no habrá reasignación.

## Resumen y práctica

Elegir entre const y let y observar un cambio de valor. Antes de mirar la solución del ejercicio, anota los datos de entrada y anticipa qué resultado debería producir el ejemplo. Consulta el plan del curso para ver los próximos temas.

