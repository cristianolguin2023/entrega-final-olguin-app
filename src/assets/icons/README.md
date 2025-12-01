# Iconos SVG - Guía de Uso

## Componentes Disponibles

Esta carpeta contiene 6 componentes de iconos SVG reutilizables:

### 🛍️ BagIcon
**Uso:** Icono de bolsa de compras para el carrito
```jsx
import BagIcon from './assets/icons/BagIcon';
<BagIcon />
```

### ➕ CirclePlus
**Uso:** Icono de agregar/añadir elementos
```jsx
import CirclePlus from './assets/icons/CirclePlus';
<CirclePlus />
```

### ✏️ SquarePen
**Uso:** Icono de editar productos o contenido
```jsx
import SquarePen from './assets/icons/SquarePen';
<SquarePen />
```

### 🗑️ TrashIcon
**Uso:** Icono de eliminar elementos
```jsx
import TrashIcon from './assets/icons/TrashIcon';
<TrashIcon />
```

### 👤 UserIcon
**Uso:** Icono de usuario/perfil
```jsx
import UserIcon from './assets/icons/UserIcon';
<UserIcon />
```

### ❌ X
**Uso:** Icono de cerrar (modales, menús, etc.)
```jsx
import X from './assets/icons/X';
<X />
```

## Características

- **Escalables:** SVG vectorial sin pérdida de calidad
- **Personalizables:** Usan `currentColor` para heredar el color del texto
- **Consistentes:** Todos 24x24px con stroke-width de 2
- **Accesibles:** Clases CSS incluidas para estilos adicionales

## Ejemplo de Uso con Estilos

```jsx
<div className="text-blue-600 hover:text-blue-800">
  <BagIcon />
</div>
```

El icono heredará el color del contenedor padre.
