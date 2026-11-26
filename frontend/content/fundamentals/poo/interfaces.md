## Objetivo

Elegir un contrato común y reconocer cuándo conviene compartir implementación o estado. Antes de empezar, repasa variables, funciones y la introducción a objetos.

## Una situación cotidiana

Una tienda puede confirmar pedidos por correo o mediante un aviso en la aplicación. Ambos medios aceptan un mensaje, aunque utilizan mecanismos distintos.

## Concepto

Una interfaz expresa las operaciones que una implementación ofrece a sus consumidores. Una clase abstracta puede servir como base y compartir estado o implementación. Cada lenguaje determina qué miembros admite una interfaz y cómo expresa el contrato.

## Ejemplo paso a paso

```
INTERFAZ Notificador
  MÉTODO enviar(mensaje)
FIN INTERFAZ

CLASE RegistroDeAvisos IMPLEMENTA Notificador
  PRIVADO mensajes = []

  MÉTODO enviar(mensaje)
    AGREGAR mensaje A mensajes
FIN CLASE

PROCEDIMIENTO avisarConfirmacion(notificador, id)
  notificador.enviar("Pedido confirmado " + id)
FIN PROCEDIMIENTO
```

Avisar la confirmación de A-12 con RegistroDeAvisos agrega un mensaje a su lista. Un notificador de correo podría ejecutar su propio envío al recibir la misma llamada. El procedimiento no necesita saber cómo se almacena o entrega el mensaje.

## Aplicación laboral

Para probar el flujo de confirmación, entrega una implementación que registre los mensajes. Así puedes comprobar qué mensaje recibió y con qué frecuencia.

## Comprueba tu comprensión

Explica qué responsabilidad tiene cada objeto y comprueba el resultado con el ejercicio. Continúa con «Asociación, agregación y composición».
