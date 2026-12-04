## Objetivo

Acumular datos e identificar cuándo necesitas su posición.

## Ejemplo paso a paso

```
const importes = [120, 80, 25];
let total = 0;

for (const importe of importes) {
  total += importe;
}
console.log(total);

for (let i = 0; i < importes.length; i += 1) {
  console.log(i, importes[i]);
}
```

for…of visita los valores y el total pasa de 0 a 120, 200 y 225. El segundo bucle empieza con índice 0 y muestra cada posición junto con su importe. Al llegar a 3, i < importes.length es falso. Una lista vacía deja el total en 0 y el segundo bucle no muestra filas.

## Aplicación laboral

Usa for…of cuando te interesen los valores. Si el informe necesita identificar el renglón que falló, conserva su índice y decide si la interfaz lo presenta a partir de uno.
