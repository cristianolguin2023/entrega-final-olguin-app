import { useState } from "react";
import { useProductos } from "../context/ProductosContext";

const FormProducto = ({ productoInicial = {}, modo = "agregar", onCerrar }) => {
    const [producto, setProducto] = useState({
        nombre: productoInicial.nombre || "",
        precio: productoInicial.precio || "",
        descripcion: productoInicial.descripcion || "",
        imagen: productoInicial.imagen || "",
        categoria: productoInicial.categoria || "",
        ...productoInicial
    });

    const [errores, setErrores] = useState({});
    const { agregarProducto, editarProducto } = useProductos();

    const validarFormulario = () => {
        const nuevosErrores = {};

        if (!producto.nombre || producto.nombre.trim().length === 0) {
            nuevosErrores.nombre = "El nombre es obligatorio";
        }

        if (!producto.precio || Number(producto.precio) <= 0) {
            nuevosErrores.precio = "El precio debe ser mayor a 0";
        }

        if (!producto.descripcion || producto.descripcion.trim().length < 10) {
            nuevosErrores.descripcion = "La descripción debe tener al menos 10 caracteres";
        }

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const manejarChange = (evento) => {
        const { name, value } = evento.target;
        setProducto({ ...producto, [name]: value });
        if (errores[name]) {
            setErrores({ ...errores, [name]: "" });
        }
    };

    const manejarSubmit = async (evento) => {
        evento.preventDefault();

        if (!validarFormulario()) {
            return;
        }

        let resultado;
        if (modo === "agregar") {
            resultado = await agregarProducto(producto);
        } else {
            resultado = await editarProducto(producto);
        }

        if (resultado.success) {
            onCerrar();
        }
    };

    return (
        <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={onCerrar}
        >
            <div
                className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center">
                    <h3 className="text-xl font-bold text-gray-900">
                        {modo === "agregar" ? "Agregar Producto" : "Editar Producto"}
                    </h3>
                    <button
                        type="button"
                        onClick={onCerrar}
                        className="text-gray-400 hover:text-gray-600 transition"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                <form onSubmit={manejarSubmit} className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Nombre del Producto *
                            </label>
                            <input
                                type="text"
                                name="nombre"
                                value={producto.nombre}
                                onChange={manejarChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errores.nombre
                                    ? "border-red-300 focus:ring-red-500"
                                    : "border-gray-300 focus:ring-blue-500"
                                    }`}
                                placeholder="Ingrese el nombre del producto"
                            />
                            {errores.nombre && (
                                <p className="mt-1 text-sm text-red-600">{errores.nombre}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Precio *
                            </label>
                            <input
                                type="number"
                                name="precio"
                                value={producto.precio}
                                onChange={manejarChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errores.precio
                                    ? "border-red-300 focus:ring-red-500"
                                    : "border-gray-300 focus:ring-blue-500"
                                    }`}
                                placeholder="0.00"
                                min="0"
                                step="0.01"
                            />
                            {errores.precio && (
                                <p className="mt-1 text-sm text-red-600">{errores.precio}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Categoría
                            </label>
                            <input
                                type="text"
                                name="categoria"
                                value={producto.categoria}
                                onChange={manejarChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Ej: Electrónica, Moda, etc."
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                URL de Imagen
                            </label>
                            <input
                                type="text"
                                name="imagen"
                                value={producto.imagen}
                                onChange={manejarChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="https://ejemplo.com/imagen.jpg"
                            />
                        </div>

                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Descripción del Producto *
                            </label>
                            <textarea
                                name="descripcion"
                                rows="4"
                                value={producto.descripcion}
                                onChange={manejarChange}
                                className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${errores.descripcion
                                    ? "border-red-300 focus:ring-red-500"
                                    : "border-gray-300 focus:ring-blue-500"
                                    }`}
                                placeholder="Escriba la descripción del producto aquí (mínimo 10 caracteres)"
                            ></textarea>
                            {errores.descripcion && (
                                <p className="mt-1 text-sm text-red-600">{errores.descripcion}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex gap-3 mt-6">
                        <button
                            type="submit"
                            className="flex-1 bg-blue-600 text-white px-4 py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition"
                        >
                            {modo === "agregar" ? "Agregar Producto" : "Actualizar Producto"}
                        </button>
                        <button
                            type="button"
                            onClick={onCerrar}
                            className="flex-1 bg-gray-200 text-gray-700 px-4 py-2.5 rounded-lg font-semibold hover:bg-gray-300 transition"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormProducto;
