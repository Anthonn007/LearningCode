## Objetivo

Validar cantidades de consola y comunicar errores a quien ejecutó el script.

## Concepto

Los argumentos son como importes anotados en un papel: llegan como texto.

## Ejemplo paso a paso

```
const entradas = process.argv.slice(2);
const importes = entradas.map(Number);
const invalidos = entradas.some((entrada, i) =>
  entrada.trim() === '' || !Number.isSafeInteger(importes[i]) || importes[i] <= 0
);
const total = importes.reduce((acumulado, importe) => acumulado + importe, 0);

if (invalidos || !Number.isSafeInteger(total)) {
  console.error('Usa importes enteros positivos que se puedan sumar con exactitud.');
  process.exitCode = 1;
} else {
  console.log(total);
}
```

slice(2) descarta las rutas del ejecutable y del script. Guarda el ejemplo como gastos.mjs. Con node gastos.mjs 120 80, el programa imprime 200. Con 120 abc, escribe el error y finaliza con código 1. Sin argumentos imprime 0.

## Aplicación laboral

Otro programa puede leer la salida estándar y comprobar el código de salida. Envía los diagnósticos a console.error para que el texto del resultado siga siendo fácil de procesar.
