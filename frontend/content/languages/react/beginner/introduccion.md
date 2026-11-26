## Objetivo

Describir una interfaz pequeña con un componente que recibe datos. Conviene conocer variables y funciones de JavaScript.

## Una situación cotidiana

Una plantilla de credencial siempre imprime el nombre en el mismo lugar, aunque se use para diferentes personas. Un componente puede reutilizar su estructura con diferentes props.

## Concepto

Un componente funcional devuelve la descripción de la interfaz. JSX permite escribir esa descripción junto a JavaScript. Las props son datos que el componente recibe del padre y debe tratar como solo lectura.

## Ejemplo paso a paso

```
function Saludo({ nombre }) {
  return <p>Hola, {nombre}</p>;
}

export default function App() {
  return <Saludo nombre="Ana" />;
}
```

Saludo extrae nombre del objeto de props. Las llaves en JSX introducen el valor de JavaScript. App utiliza el componente con Ana. En un proyecto React con JSX, la pantalla muestra Hola, Ana.

## Aplicación laboral

Un catálogo puede reutilizar la misma tarjeta para cada producto. El componente recibe el nombre y el precio y los presenta con la misma estructura.

## Errores frecuentes y buenas prácticas

Empieza los nombres de componentes con mayúscula para que JSX los interprete como componentes. Evita modificar las props dentro del componente.

## Resumen y práctica

Describir una interfaz pequeña con un componente que recibe datos. Antes de mirar la solución del ejercicio, anota los datos de entrada y anticipa qué resultado debería producir el ejemplo. Consulta el plan del curso para ver los próximos temas.

