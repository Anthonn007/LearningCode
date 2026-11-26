## Objetivo

Separar transformaciones puras y reconocer cuándo se describe el resultado esperado. Conviene haber practicado variables, funciones y listas.

## Una situación cotidiana

Una persona solicita «suma los importes de los pedidos confirmados». Puede dejar que otra elija cómo recorrer el registro y calcular el total.

## Concepto

Una función pura devuelve el mismo resultado para las mismas entradas y carece de efectos secundarios observables. Un enfoque declarativo describe el resultado deseado y delega detalles del procedimiento. Las transformaciones con funciones puras y las consultas SQL pueden expresar ese estilo.

## Ejemplo paso a paso

```
pedidos = [
  {estado: "confirmado", importe: 450},
  {estado: "pendiente", importe: 200},
  {estado: "confirmado", importe: 160}
]
confirmados = FILTRAR(pedidos, pedido → pedido.estado = "confirmado")
importes = MAPEAR(confirmados, pedido → pedido.importe)
total = REDUCIR(importes, 0, (suma, importe) → suma + importe)
MOSTRAR total
```

FILTRAR conserva el primer y el tercer pedido. MAPEAR obtiene [450, 160]. REDUCIR empieza en 0, suma 450 y después 160, y devuelve 610. Las transformaciones conservan intacta la lista original. MOSTRAR realiza la salida aparte.

## Aplicación laboral

Un reporte puede expresar la misma regla en SQL con SUM(importe) y un filtro WHERE estado = 'confirmado'. Para que una consulta sin coincidencias entregue el mismo cero del ejemplo, puedes aplicar COALESCE a SUM.

## Comprueba tu comprensión

Señala dónde vive el estado del pedido y qué desencadena un cambio. Continúa con «Programación orientada a eventos».

