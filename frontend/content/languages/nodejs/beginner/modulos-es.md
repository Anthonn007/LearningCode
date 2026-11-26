## Objetivo

Separar un cálculo de la entrada y salida del programa. Repasa la primera lección del curso antes de practicar.

## Una situación cotidiana

Un programa de consola y un reporte pueden compartir la misma regla. Colocar esa regla en un módulo permite usarla sin repetirla.

## Concepto

export declara qué nombres ofrece un módulo. import selecciona los nombres necesarios. La extensión .mjs indica de forma explícita que el archivo es un módulo ES. Incluye la extensión al importar con una ruta relativa de archivo.

## Ejemplo paso a paso

```
// subtotal.mjs
export function subtotal(precio, cantidad) {
  return precio * cantidad;
}

// informe.mjs
import { subtotal } from './subtotal.mjs';
console.log(subtotal(150, 3));
```

Divide el ejemplo en los dos archivos indicados y ejecuta node informe.mjs desde esa carpeta. Node carga subtotal.mjs, resuelve el nombre exportado y después ejecuta la llamada. La consola muestra 450.

## Aplicación laboral

Mantener la lógica separada evita que importar subtotal también imprima un reporte. Las pruebas pueden importar la función y verificar su resultado.

## Comprueba tu comprensión

Antes de leer la solución, escribe el resultado esperado y explica qué instrucción determina ese resultado.

