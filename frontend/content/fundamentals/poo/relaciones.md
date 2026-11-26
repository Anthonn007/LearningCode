## Objetivo

Reconocer relaciones entre objetos por responsabilidad y ciclo de vida. Antes de empezar, repasa variables, funciones y la introducción a objetos.

## Una situación cotidiana

Un pedido se relaciona con quien compra, contiene sus líneas y puede aparecer en un lote de envíos. Cada vínculo tiene una responsabilidad distinta.

## Concepto

Una asociación conecta objetos. Una agregación describe una relación de todo y parte en la que las partes pueden existir por separado. En composición, el objeto dueño controla las partes que le pertenecen. El significado depende de las reglas del dominio, no de tener un atributo con una lista.

## Ejemplo paso a paso

```
Pedido ── referencia ───── Cliente
Lote ──── agrupa ────────── Pedido
Pedido ── crea y contiene ─ LineaPedido

FUNCIÓN total(pedido, entrega)
  RETORNAR pedido.subtotal() + entrega.costo()
FIN FUNCIÓN
```

El cliente existe aunque desaparezca un pedido. Un pedido puede pasar a otro lote sin dejar de existir. En este modelo cada línea pertenece a un pedido y su ciclo de vida se gestiona como parte de él. Al pasar entrega por separado, puedes combinar el mismo pedido con distintas opciones sin crear una subclase de Pedido para cada entrega.

## Aplicación laboral

Usa herencia cuando una variante debe poder sustituir al tipo base. Combina objetos cuando necesitas intercambiar una regla, como el coste de entrega, de forma independiente al pedido.

## Comprueba tu comprensión

Explica qué responsabilidad tiene cada objeto y comprueba el resultado con el ejercicio. Repasa el módulo y dibuja las relaciones del sistema de pedidos.
