import { useState } from "react";
import FormProducto from "../components/FormProducto";
import { useProductos } from "../context/ProductosContext";
import { Helmet } from "react-helmet-async";

const Admin = () => {
    const { productos, eliminarProducto, cargando, error } = useProductos();
    const [mostrarForm, setMostrarForm] = useState(false);
    const [modoFormulario, setModoFormulario] = useState("agregar");
    const [productoSeleccionado, setProductoSeleccionado] = useState(null);
    const [productoAEliminar, setProductoAEliminar] = useState(null);

    // Abrir formulario para AGREGAR
    const abrirFormularioAgregar = () => {
        setModoFormulario("agregar");
        setProductoSeleccionado(null);
        setMostrarForm(true);
    };

    // Abrir formulario para EDITAR
    const abrirFormularioEditar = (producto) => {
        setModoFormulario("editar");
        setProductoSeleccionado(producto);
        setMostrarForm(true);
    };

    // Cerrar formulario
    const cerrarFormulario = () => {
        setMostrarForm(false);
        setProductoSeleccionado(null);
    };

    // Confirmar eliminación
    const confirmarEliminacion = (producto) => {
        setProductoAEliminar(producto);
    };

    const handleEliminar = async () => {
        if (productoAEliminar) {
            await eliminarProducto(productoAEliminar.id);
            setProductoAEliminar(null);
        }
    };

    if (cargando) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="text-center">
                    <p className="text-gray-600">Cargando productos...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                    <p className="text-red-600">{error}</p>
                </div>
                <button
                    onClick={abrirFormularioAgregar}
                    className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <span>Agregar Producto</span>
                </button>
            </div>
        );
    }

    return (
        <>
            <Helmet>
                <title>Electronic Store - Panel de Administración</title>
                <meta name="description" content="Panel de administración para gestionar el catálogo de productos." />
            </Helmet>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Panel de Administración</h2>
                        <p className="text-gray-600 mt-1">Gestiona el catálogo de productos</p>
                    </div>
                    <button
                        onClick={abrirFormularioAgregar}
                        className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span>Agregar Producto</span>
                    </button>
                </div>

                {/* Lista de productos */}
                {productos.length === 0 ? (
                    <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                        <div className="text-6xl mb-4">📦</div>
                        <p className="text-gray-600 text-lg mb-4">No hay productos en el catálogo</p>
                        <button
                            onClick={abrirFormularioAgregar}
                            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            Agregar el primer producto
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {productos.map((producto) => {
                            const { id, nombre, precio, imagen, categoria } = producto;
                            const imagenSrc = imagen || `https://placehold.co/200x200?text=${encodeURIComponent(nombre)}`;

                            return (
                                <div
                                    key={producto.id}
                                    className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow"
                                >
                                    <div className="flex flex-col sm:flex-row gap-4 items-start">
                                        {/* Imagen del producto */}
                                        <div className="flex-shrink-0 w-full sm:w-32">
                                            <img
                                                src={imagenSrc}
                                                alt={nombre}
                                                className="w-full sm:w-32 sm:h-32 object-cover rounded-lg bg-gray-50"
                                                onError={(e) => {
                                                    e.currentTarget.src = `https://placehold.co/200x200?text=${encodeURIComponent(nombre)}`;
                                                }}
                                            />
                                        </div>

                                        {/* Información del producto */}
                                        <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 w-full">
                                            <div className="flex-1">
                                                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                                                    {nombre}
                                                </h3>
                                                <p className="text-2xl font-bold text-blue-600 mb-2">
                                                    ${Number(precio).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                </p>
                                                {categoria && (
                                                    <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                                                        {categoria}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Botones de editar y eliminar */}
                                            <div className="flex gap-3 sm:shrink-0">
                                                <button
                                                    onClick={() => abrirFormularioEditar(producto)}
                                                    className="flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-800 transition"
                                                >
                                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                    </svg>
                                                    <span className="text-sm">Editar</span>
                                                </button>
                                                <button
                                                    onClick={() => confirmarEliminacion(producto)}
                                                    className="flex items-center justify-center bg-red-50 text-red-600 px-3 py-2 rounded-lg hover:bg-red-100 transition"
                                                >
                                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}

                {/* Modal de confirmación de eliminar */}
                {productoAEliminar && (
                    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                        <div className="bg-white rounded-lg max-w-md w-full p-6 shadow-xl">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="bg-red-100 p-3 rounded-full">
                                    <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900">Confirmar eliminación</h3>
                                    <p className="text-sm text-gray-600 mt-1">Esta acción no se puede deshacer</p>
                                </div>
                            </div>

                            <div className="mb-6">
                                <p className="text-gray-700">
                                    ¿Estás seguro que querés eliminar <span className="font-semibold">"{productoAEliminar.nombre}"</span>?
                                </p>
                            </div>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setProductoAEliminar(null)}
                                    className="flex-1 px-4 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
                                >
                                    Cancelar
                                </button>
                                <button
                                    onClick={handleEliminar}
                                    className="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
                                >
                                    Eliminar
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Modal - Formulario */}
                {mostrarForm && (
                    <FormProducto
                        productoInicial={productoSeleccionado || {}}
                        modo={modoFormulario}
                        onCerrar={cerrarFormulario}
                    />
                )}
            </div>
        </>
    );
};

export default Admin;
