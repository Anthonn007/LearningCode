## Objetivo

Recorrer objetos, validar entradas y conservar el resultado en una estructura reutilizable.

## Una situación cotidiana

En una caja de recibos, cada papel contiene una descripción y un importe. Apartar los recibos incompletos permite calcular el total y explicar qué quedó fuera.

## Concepto

Un objeto agrupa propiedades relacionadas. Un arreglo conserva una secuencia de objetos. Number.isSafeInteger exige un número entero representable con exactitud y evita aceptar una cadena como si fuera un importe.

## Ejemplo paso a paso

```
function resumir(gastos) {
  let total = 0;
  const descartados = [];

  for (const [indice, gasto] of gastos.entries()) {
    const nombre = gasto.descripcion;
    if (typeof nombre !== 'string' || nombre.trim() === '' ||
        !Number.isSafeInteger(gasto.importe) || gasto.importe <= 0) {
      descartados.push(indice);
      continue;
    }
    total += gasto.importe;
  }

  return { total, descartados };
}

console.log(resumir([
  { descripcion: 'Papel', importe: 120 },
  { descripcion: '', importe: 70 },
  { descripcion: 'Tinta', importe: 80 }
]));
```

entries permite leer el índice y el gasto a la vez. Se suma 120, se registra el índice 1 y se suma 80. El resultado contiene total 200 y descartados [1]. El ejemplo recibe una lista de objetos y supone que la suma de importes cabe en el rango seguro.

## Aplicación laboral

La capa de entrada transforma filas o formularios en objetos. La función de cálculo puede probarse con esos objetos sin depender de cómo se recibieron los datos.
