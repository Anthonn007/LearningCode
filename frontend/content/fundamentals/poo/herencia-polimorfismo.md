## Objetivo

Reconocer cuándo varias implementaciones pueden responder a la misma operación. Antes de empezar, repasa variables, funciones y la introducción a objetos.

## Una situación cotidiana

Un operador pide calcular el coste de entrega. El reparto y el retiro en tienda tienen reglas diferentes, pero ambos pueden responder con un importe.

## Concepto

Una clase derivada puede heredar y especializar comportamiento. El polimorfismo permite que una llamada a una operación común use la implementación del objeto recibido. Una clase abstracta puede declarar operaciones pendientes y aportar código compartido.

## Ejemplo paso a paso

```
CLASE ABSTRACTA Entrega
  MÉTODO ABSTRACTO costo()
FIN CLASE

CLASE A_Domicilio HEREDA Entrega
  MÉTODO costo() RETORNAR 150
FIN CLASE

CLASE Retiro HEREDA Entrega
  MÉTODO costo() RETORNAR 0
FIN CLASE

FUNCIÓN totalConEntrega(subtotal, entrega)
  RETORNAR subtotal + entrega.costo()
FIN FUNCIÓN
```

Con subtotal 450, un objeto A_Domicilio produce 600 y uno Retiro produce 450. totalConEntrega realiza la misma llamada en ambos casos. Según el objeto, se ejecuta la implementación de costo correspondiente.

## Aplicación laboral

Antes de crear una subclase, confirma que puede cumplir el contrato de la clase base. Si una variante no puede devolver un importe válido, modela esa situación explícitamente en el contrato.

## Comprueba tu comprensión

Explica qué responsabilidad tiene cada objeto y comprueba el resultado con el ejercicio. Continúa con «Interfaces y clases abstractas».
