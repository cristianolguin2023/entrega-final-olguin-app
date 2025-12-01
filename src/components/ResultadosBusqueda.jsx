import { useBusqueda } from "../context/BusquedaContext";
import { useProductos } from "../context/ProductosContext";
import { useCarrito } from "../context/carritoStore.js";
import { Link } from "react-router-dom";

const ResultadosBusqueda = () => {
    const { terminoBusqueda } = useBusqueda();
    const { productos } = useProductos();
    const { agregarItem, estaEnCarrito } = useCarrito();

    // Filtrado seguro
    const productosFiltrados = productos.filter((producto) => {
        const nombre = producto.nombre || "";
        const termino = terminoBusqueda || "";
        return nombre.toLowerCase().includes(termino.toLowerCase());
    });

    return (
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-gray-900 mb-6">
                Resultados de búsqueda: "{terminoBusqueda}"
            </h2>

            {productosFiltrados.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {productosFiltrados.map((producto) => {
                        const { id, nombre, precio, imagen, categoria } = producto;
                        const precioFormateado = Number(precio).toLocaleString("es-AR", {
                            style: "currency",
                            currency: "ARS",
                            maximumFractionDigits: 2,
                        });

                        return (
                            <article
                                key={id}
                                className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col h-full"
                            >
                                <img
                                    className="w-full h-48 object-contain bg-gray-50"
                                    src={imagen}
                                    alt={nombre}
                                    loading="lazy"
                                    onError={(e) => {
                                        const fallback = `https://placehold.co/600x400?text=${encodeURIComponent(nombre)}`;
                                        if (e.currentTarget.src !== fallback) e.currentTarget.src = fallback;
                                    }}
                                />
                                <div className="px-4 pt-3 pb-4 flex-1">
                                    <div className="mb-2">
                                        <span className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-600 rounded-full capitalize">
                                            {categoria}
                                        </span>
                                    </div>
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="m-0 text-base font-semibold text-gray-900 leading-snug line-clamp-2">
                                            {nombre}
                                        </h3>
                                        <p className="m-0 font-bold text-blue-600 whitespace-nowrap">
                                            {precioFormateado}
                                        </p>
                                    </div>
                                </div>
                                <div className="px-4 pb-4 flex justify-between gap-2">
                                    <button
                                        type="button"
                                        className={`inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold shadow-sm active:translate-y-px border flex-1 justify-center ${estaEnCarrito(id)
                                            ? "bg-gray-200 border-gray-300 text-gray-500 cursor-not-allowed"
                                            : "bg-blue-600 border-blue-600 text-white hover:bg-blue-700"
                                            }`}
                                        disabled={estaEnCarrito(id)}
                                        onClick={() => agregarItem(producto)}
                                    >
                                        {estaEnCarrito(id) ? "Agregado" : "Agregar"}
                                    </button>
                                    <Link
                                        className="inline-flex items-center justify-center rounded-md bg-white text-gray-700 border border-gray-300 px-3 py-2 text-sm font-semibold shadow-sm hover:bg-gray-50 active:translate-y-px flex-1"
                                        to={`/producto/${id}`}
                                    >
                                        Detalle
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>
            ) : (
                <div className="text-center py-12">
                    <p className="text-gray-500 text-lg">
                        No hay productos que coincidan con la búsqueda "{terminoBusqueda}".
                    </p>
                </div>
            )}
        </div>
    );
};

export default ResultadosBusqueda;
