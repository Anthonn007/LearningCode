## Objetivo

Separar los datos iniciales, el cálculo y el resultado. Puedes seguir el ejemplo con papel y lápiz.

## Una situación cotidiana

En una panadería, harina y agua son insumos, la preparación los transforma y el pan es el resultado. En un programa, la transformación se aplica a datos.

## Concepto

La entrada puede venir de un formulario, un archivo o una API. El procesamiento aplica reglas y la salida puede mostrarse, guardarse o entregarse a otro sistema.

## Ejemplo paso a paso

```
LEER minutos
horas = TRUNCAR(minutos / 60)
resto = minutos MOD 60
MOSTRAR horas, resto
```

LEER obtiene el total. TRUNCAR conserva las horas completas y MOD calcula lo que sobra después de agrupar de 60 en 60. Con 135 minutos la salida es 2 horas y 15 minutos.

## Aplicación laboral

Una mesa de ayuda muestra la duración de un incidente. Mantener el total en minutos facilita hacer cálculos y convertirlo al mostrarlo ayuda a leer el informe.

## Errores frecuentes y buenas prácticas

Indica la unidad en el nombre o en la interfaz. Antes de convertir, comprueba que el valor sea entero y no negativo.

## Resumen y práctica

Separar los datos iniciales, el cálculo y el resultado. Antes de mirar la solución del ejercicio, anota los datos de entrada y anticipa qué resultado debería producir el ejemplo. Consulta el plan del curso para ver los próximos temas.

