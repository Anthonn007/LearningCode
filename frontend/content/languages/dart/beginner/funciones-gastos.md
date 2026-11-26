## Objetivo

Separar el cálculo de gastos de la salida y distinguir un saldo agotado de un exceso.

## Concepto

Como al descontar recibos de un sobre, el saldo cambia con cada gasto: 200, 80 y 0.

## Ejemplo paso a paso

```
int calcularSaldo(int presupuesto, List<int> gastos) {
  var saldo = presupuesto;
  for (final gasto in gastos) {
    saldo -= gasto;
  }
  return saldo;
}

String describirSaldo(int saldo) {
  if (saldo < 0) return 'Exceso: ${-saldo}';
  if (saldo == 0) return 'Presupuesto agotado';
  return 'Disponible: $saldo';
}

void main() {
  final saldo = calcularSaldo(200, [120, 80]);
  print(describirSaldo(saldo));
}
```

La primera función devuelve un entero y la segunda devuelve el mensaje «Presupuesto agotado». La función presupone importes válidos y enteros.

## Aplicación laboral

En una aplicación móvil, la pantalla puede reutilizar el saldo y mostrarlo con estilos diferentes según su signo. Valida la entrada antes de llamar a la función.
