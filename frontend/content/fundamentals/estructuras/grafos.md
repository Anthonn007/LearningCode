## Objetivo

Representar relaciones que admiten varios caminos y ciclos. Conviene haber practicado variables, condicionales, bucles y funciones.

## Una situación cotidiana

En una red de estaciones puedes llegar al mismo destino mediante distintos recorridos. Algunas conexiones solo se pueden usar en un sentido.

## Concepto

Un grafo se compone de vértices y aristas. Puede ser dirigido o no dirigido. Una lista de adyacencia enumera los vecinos de cada vértice. Para recorrer un grafo con ciclos, registra qué vértices ya visitaste.

## Ejemplo paso a paso

```
Centro → Norte, Este
Norte → Terminal
Este → Terminal, Centro
Terminal → sin salidas
```

Desde Centro se llega a Terminal por Norte o por Este. Centro → Este → Centro forma un ciclo. Cada recorrido mostrado sigue la dirección de las aristas.

## Aplicación laboral

En un mapa de transporte modela las rutas como aristas dirigidas si la conexión de ida no implica una de vuelta. Si añades tiempos de viaje, la ruta con menos conexiones puede tardar más.

## Comprueba tu comprensión

Explica qué operación es habitual en esta estructura y por qué el ejemplo la usa. Repasa los ejemplos anteriores y elige una estructura para organizar las rutas de tu barrio.
