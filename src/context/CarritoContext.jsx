import { useState, useEffect, useMemo, useCallback } from "react";
import { CarritoContext } from "./carritoStore";
import { toast } from 'react-toastify';

export const CarritoProvider = ({ children }) => {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("carrito");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("carrito", JSON.stringify(items));
  }, [items]);

  const agregarItem = useCallback((producto) => {
    const existe = items.find((item) => item.id === producto.id);

    if (existe) {
      toast.info('🛒 Cantidad actualizada en el carrito');
      setItems((prev) =>
        prev.map((item) =>
          item.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        )
      );
    } else {
      toast.success('✅ Producto agregado al carrito');
      setItems((prev) => [...prev, { ...producto, cantidad: 1 }]);
    }
  }, [items]);

  const eliminarItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    toast.info('🗑️ Producto eliminado del carrito');
  }, []);

  const actualizarCantidad = useCallback(
    (id, cantidad) => {
      if (cantidad <= 0) {
        eliminarItem(id);
        return;
      }
      setItems((prev) =>
        prev.map((item) => (item.id === id ? { ...item, cantidad } : item))
      );
    },
    [eliminarItem]
  );

  const vaciarCarrito = useCallback(() => {
    setItems([]);
    toast.success('🗑️ Carrito vaciado');
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.cantidad, 0);
  const totalPrecio = items.reduce(
    (sum, item) => sum + (item.price || item.precio || 0) * item.cantidad,
    0
  );

  const estaEnCarrito = useCallback((id) => items.some((item) => item.id === id), [items]);
  const value = useMemo(
    () => ({
      items,
      agregarItem,
      eliminarItem,
      actualizarCantidad,
      vaciarCarrito,
      totalItems,
      totalPrecio,
      estaEnCarrito,
    }),
    [items, totalItems, totalPrecio, actualizarCantidad, estaEnCarrito, agregarItem, eliminarItem, vaciarCarrito]
  );

  return <CarritoContext.Provider value={value}>{children}</CarritoContext.Provider>;
};
