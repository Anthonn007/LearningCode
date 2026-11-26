## Objetivo

Distinguir JavaScript del entorno que lo ejecuta y leer argumentos. Conviene conocer variables y funciones de JavaScript.

## Una situación cotidiana

Una calculadora puede recibir los datos desde un formulario o desde una orden escrita. El cálculo puede ser igual aunque cambie el origen de los datos.

## Concepto

Node.js ejecuta JavaScript fuera del navegador. process.argv contiene la ruta del ejecutable, la ruta del script y después los argumentos escritos al invocarlo.

## Ejemplo paso a paso

```
const nombre = process.argv[2] ?? 'estudiante';
console.log('Hola, ' + nombre);
```

La primera línea obtiene el tercer elemento, que corresponde al primer argumento del usuario, o usa el valor de respaldo. La segunda línea imprime el saludo. Si guardas el archivo como saludo.js, node saludo.js Ana muestra Hola, Ana.

## Aplicación laboral

Un script de reportes puede recibir desde la consola el nombre de un archivo. Comprueba ese argumento antes de abrir el archivo y muestra un mensaje claro cuando falte.

## Errores frecuentes y buenas prácticas

Los argumentos llegan como texto. Antes de procesar un número, conviértelo y comprueba el resultado. Las APIs del DOM pertenecen al navegador.

## Resumen y práctica

Distinguir JavaScript del entorno que lo ejecuta y leer argumentos. Antes de mirar la solución del ejercicio, anota los datos de entrada y anticipa qué resultado debería producir el ejemplo. Consulta el plan del curso para ver los próximos temas.

