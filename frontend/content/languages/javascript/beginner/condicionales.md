## Objetivo

Clasificar un presupuesto como disponible, agotado o excedido.

## Ejemplo paso a paso

```
const presupuesto = 200;
const total = 220;
const saldo = presupuesto - total;

if (saldo < 0) {
  console.log('Exceso:', -saldo);
} else if (saldo === 0) {
  console.log('Presupuesto agotado');
} else {
  console.log('Disponible:', saldo);
}
```

El saldo es -20. La primera condición es verdadera, así que se muestra «Exceso: 20». Las siguientes ramas quedan fuera en esa ejecución. Con un gasto de 200 solo se ejecuta la rama de igualdad y con 180 se imprime el saldo disponible.

## Aplicación laboral

Al redactar los criterios de aceptación, asigna un mensaje a cada estado. Prueba un importe justo por debajo, igual y justo por encima del presupuesto.
