import { useState, useEffect, createContext, useContext } from 'react';
import { toast } from 'react-toastify';

export const ProductosContext = createContext();

export const ProductosProvider = ({ children }) => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    const API_FAKE = "https://fakestoreapi.com/products";
    const API_MOCK = "https://692a57707615a15ff24c7389.mockapi.io/productos";
    useEffect(() => {
        cargarProductos();
    }, []);

    const cargarProductos = async () => {
        try {
            setCargando(true);
            setError(null);


            const [resFake, resMock] = await Promise.allSettled([
                fetch(API_FAKE),
                fetch(API_MOCK)
            ]);

            let productosCombinados = [];

            if (resFake.status === "fulfilled" && resFake.value.ok) {
                const dataFake = await resFake.value.json();
                const productosFakeNormalizados = dataFake.map(p => ({
                    id: p.id,
                    nombre: p.title,
                    precio: p.price,
                    imagen: p.image,
                    categoria: p.category,
                    descripcion: p.description
                }));
                productosCombinados = [...productosCombinados, ...productosFakeNormalizados];
            } else {
                console.warn("Falló carga de FakeStoreAPI");
            }

            if (resMock.status === "fulfilled" && resMock.value.ok) {
                const dataMock = await resMock.value.json();
                const productosMockNormalizados = dataMock.map(p => ({
                    id: `mock-${p.id}`,
                    nombre: p.nombre || p.title || "Sin Nombre",
                    precio: p.precio || p.price || 0,
                    imagen: p.imagen || p.image || "https://placehold.co/600x400?text=Sin+Imagen",
                    categoria: p.categoria || p.category || "General",
                    descripcion: p.descripcion || p.description || ""
                }));
                productosCombinados = [...productosCombinados, ...productosMockNormalizados];
            } else {
                console.warn("Falló carga de MockAPI");
            }

            setProductos(productosCombinados);

        } catch (error) {
            console.error("Error al cargar productos:", error);
            const mensajeError = error.message || "Error al cargar los productos";
            setError(mensajeError);
            toast.error('❌ ' + mensajeError);

        } finally {
            setCargando(false);
        }
    };

    const agregarProducto = async (producto) => {
        try {
            setError(null);

            const respuesta = await fetch(API_MOCK, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(producto),
            });

            if (!respuesta.ok)
                throw new Error(`Error HTTP: ${respuesta.status}`);

            const nuevoProducto = await respuesta.json();
            // Agregar prefijo al nuevo producto para consistencia local
            const productoConPrefijo = { ...nuevoProducto, id: `mock-${nuevoProducto.id}` };
            console.log("Producto agregado: ", productoConPrefijo);

            // Agregar el nuevo producto a la lista
            setProductos([...productos, productoConPrefijo]);
            toast.success('✅ Producto agregado exitosamente');
            return { success: true, producto: productoConPrefijo };

        } catch (error) {
            console.error("Error al agregar:", error);
            const mensajeError = "Hubo un problema al agregar el producto.";
            setError(mensajeError);
            toast.error('❌ ' + mensajeError);
            return { success: false, error: mensajeError };
        }
    };

    // Función para editar producto
    const editarProducto = async (producto) => {
        try {
            setError(null);

            const esMockApi = producto.id.toString().startsWith("mock-");
            const idReal = esMockApi ? producto.id.replace("mock-", "") : producto.id;

            let productoActualizado = producto;
            let persistido = false;

            if (esMockApi) {
                try {
                    const respuesta = await fetch(`${API_MOCK}/${idReal}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ ...producto, id: idReal }),
                    });

                    if (respuesta.ok) {
                        const data = await respuesta.json();
                        productoActualizado = { ...data, id: producto.id };
                        persistido = true;
                    }
                } catch (e) {
                    console.warn("Error al persistir en MockAPI", e);
                }
            }

            setProductos(productos.map(p =>
                p.id === producto.id ? productoActualizado : p
            ));

            if (persistido) {
                toast.success('✅ Producto actualizado exitosamente');
            } else {
                toast.info('✏️ Producto actualizado (Solo sesión actual)');
            }

            return { success: true, producto: productoActualizado };

        } catch (error) {
            console.error("Error al editar:", error);
            const mensajeError = "Hubo un problema al editar el producto.";
            setError(mensajeError);
            toast.error('❌ ' + mensajeError);
            return { success: false, error: mensajeError };
        }
    };

    const eliminarProducto = async (id) => {
        try {
            setError(null);

            const esMockApi = id.toString().startsWith("mock-");
            const idReal = esMockApi ? id.replace("mock-", "") : id;
            let eliminadoDeServidor = false;

            if (esMockApi) {
                try {
                    const respuesta = await fetch(`${API_MOCK}/${idReal}`, {
                        method: "DELETE",
                    });
                    if (respuesta.ok) eliminadoDeServidor = true;
                } catch (e) {
                    console.warn("No se pudo eliminar de MockAPI", e);
                }
            }

            // Filtra y crea un nuevo array sin el producto eliminado (UI Optimista)
            setProductos(productos.filter(p => p.id !== id));

            if (eliminadoDeServidor) {
                toast.success('✅ Producto eliminado exitosamente');
            } else {
                toast.info('🗑️ Producto eliminado (Solo sesión actual)');
            }

            return { success: true };

        } catch (error) {
            console.error(error.message);
            const mensajeError = "Hubo un problema al eliminar el producto.";
            setError(mensajeError);
            toast.error('❌ ' + mensajeError);
            return { success: false, error: mensajeError };
        }
    };

    return (
        <ProductosContext.Provider value={{
            productos,
            cargando,
            error,
            cargarProductos,
            agregarProducto,
            editarProducto,
            eliminarProducto
        }}>
            {children}
        </ProductosContext.Provider>
    );
};

export const useProductos = () => useContext(ProductosContext);
