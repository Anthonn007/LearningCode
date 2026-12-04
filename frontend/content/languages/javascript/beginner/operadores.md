## Objetivo

Reconocer cuándo JavaScript suma, concatena o convierte valores.

## Ejemplo paso a paso

```
const texto = '120';
const importe = Number(texto);
console.log(texto + 80);
console.log(importe + 80);
console.log(texto === importe);
console.log(200 - importe);
```

Un formulario entrega texto. La primera operación produce la cadena «12080». Number convierte «120» al número 120 y la segunda suma produce 200. La comparación estricta devuelve false porque los tipos difieren. Por último la resta produce 80. Number('') devuelve 0 y Number('abc') devuelve NaN, así que comprueba también si la entrada está vacía y si el resultado cumple tus reglas.

## Aplicación laboral

Para importes en pesos enteros, valida con Number.isSafeInteger y comprueba el rango que exige el negocio antes de calcular.
