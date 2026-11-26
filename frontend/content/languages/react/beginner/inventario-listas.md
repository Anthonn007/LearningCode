## Objetivo

Mostrar una colección de productos con claves estables y un estado de existencias por fila.

## Concepto

Piensa en una estantería donde cada producto conserva su código aunque cambie de lugar.

## Ejemplo paso a paso

```
const productos = [
  { codigo: 'A12', nombre: 'Cuaderno', stock: 4 },
  { codigo: 'B20', nombre: 'Lápiz', stock: 0 },
  { codigo: 'C30', nombre: 'Regla', stock: 2 }
];

export default function Inventario() {
  return (
    <ul>
      {productos.map(producto => (
        <li key={producto.codigo}>
          {producto.nombre}: {producto.stock === 0 ? 'Agotado' : producto.stock}
        </li>
      ))}
    </ul>
  );
}
```

map produce una fila por producto. React usa key para identificar elementos entre renderizados. La condición muestra «Agotado» para Lápiz y los números 4 y 2 para las otras filas. El ejemplo presupone códigos únicos y existencias válidas.

## Aplicación laboral

En un panel que permite ordenar o filtrar, usa el código como clave. Elegir la posición como clave puede asociar el estado de una fila editable con otro producto cuando cambia el orden.
