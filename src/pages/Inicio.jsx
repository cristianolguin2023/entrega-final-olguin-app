import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../context/carritoStore.js";
import { Helmet } from "react-helmet-async";
import { useBusqueda } from "../context/BusquedaContext";
import { useProductos } from "../context/ProductosContext";
import "./Inicio.css";

const PRODUCTOS_POR_PAGINA = 8;

const Productos = () => {
  const { productos, cargando } = useProductos();
  const [paginaActual, setPaginaActual] = useState(1);

  const { agregarItem, estaEnCarrito } = useCarrito();
  const { terminoBusqueda } = useBusqueda();

  // Resetear a página 1 cuando cambia la búsqueda
  useEffect(() => {
    setPaginaActual(1);
  }, [terminoBusqueda]);

  // Filtrado
  const productosFiltrados = productos.filter((producto) => {
    const termino = terminoBusqueda.toLowerCase();
    const nombre = (producto.nombre || "").toLowerCase();
    const categoria = (producto.categoria || "").toLowerCase();
    return nombre.includes(termino) || categoria.includes(termino);
  });

  // Paginación
  const indiceUltimoProducto = paginaActual * PRODUCTOS_POR_PAGINA;
  const indicePrimerProducto = indiceUltimoProducto - PRODUCTOS_POR_PAGINA;
  const productosActuales = productosFiltrados.slice(indicePrimerProducto, indiceUltimoProducto);
  const totalPaginas = Math.ceil(productosFiltrados.length / PRODUCTOS_POR_PAGINA);

  const cambiarPagina = (numeroPagina) => setPaginaActual(numeroPagina);

  if (cargando) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Electronic Store - Productos</title>
        <meta name="description" content="Explora nuestro catálogo completo de productos electrónicos y tecnología. Los mejores precios y calidad garantizada." />
      </Helmet>
      <section className="py-8 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4">
            Productos
          </h2>

          {productosFiltrados.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No se encontraron productos que coincidan con tu búsqueda.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {productosActuales.map((producto) => {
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

              {/* Paginador */}
              {totalPaginas > 1 && (
                <div className="flex justify-center items-center gap-2 mt-8">
                  <button
                    onClick={() => cambiarPagina(paginaActual - 1)}
                    disabled={paginaActual === 1}
                    className={`px-4 py-2 rounded-lg border ${paginaActual === 1
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                      }`}
                  >
                    Anterior
                  </button>

                  <div className="flex gap-1">
                    {Array.from({ length: totalPaginas }).map((_, index) => (
                      <button
                        key={index}
                        onClick={() => cambiarPagina(index + 1)}
                        className={`w-10 h-10 rounded-lg border ${paginaActual === index + 1
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                          }`}
                      >
                        {index + 1}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => cambiarPagina(paginaActual + 1)}
                    disabled={paginaActual === totalPaginas}
                    className={`px-4 py-2 rounded-lg border ${paginaActual === totalPaginas
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                      }`}
                  >
                    Siguiente
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
};

export default Productos;
