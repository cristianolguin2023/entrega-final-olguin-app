import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Header.css";
import { useCarrito } from "../context/carritoStore.js";
import { useAuth } from "../context/useAuth";
import BarraBusqueda from "./BarraBusqueda";
import Navbar from "./Navbar";
import BagIcon from "../assets/icons/BagIcon";
import X from "../assets/icons/X";

const Header = () => {
  const { totalItems } = useCarrito();
  const { usuario, isAuthenticated, logout } = useAuth();
  const [menuAbierto, setMenuAbierto] = useState(false);

  const navigate = useNavigate();

  const handleAuth = () => {
    if (isAuthenticated) {
      logout();
      navigate("/");
    } else {
      navigate("/login");
    }
    cerrarMenu();
  };

  const toggleMenu = () => {
    setMenuAbierto(!menuAbierto);
  };

  const cerrarMenu = () => {
    setMenuAbierto(false);
  };

  const esAdmin = usuario?.rol === 'admin';

  return (
    <>
      <header className="flex justify-between items-center px-4 md:px-10 border-b border-gray-200 relative z-50 py-3 bg-white">
        {/* Botón Menu Hamburguesa - Solo visible en móvil */}
        <button
          className="md:hidden flex flex-col justify-between w-6 h-5 z-50"
          onClick={toggleMenu}
          aria-label="Abrir menú"
        >
          <span className="w-full bg-black h-0.5 rounded transition-all duration-300"></span>
          <span className="w-full bg-black h-0.5 rounded transition-all duration-300"></span>
          <span className="w-full bg-black h-0.5 rounded transition-all duration-300"></span>
        </button>

        {/* Sección Izquierda: Logo */}
        <div className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800">
          <Link to="/" onClick={cerrarMenu}>
            🛍️ Electronic Store
          </Link>
        </div>

        {/* Sección Central: Navbar - Solo Desktop */}
        <div className="hidden md:block">
          <Navbar />
        </div>

        {/* Sección Derecha: Iconos */}
        <div className="flex items-center gap-2 md:gap-4">
          {/* Barra de Búsqueda - Solo Desktop */}
          <div className="hidden md:block">
            <BarraBusqueda />
          </div>

          {/* Usuario/Admin - Solo Desktop */}
          {isAuthenticated && (
            <>
              {esAdmin ? (
                <Link
                  to="/admin"
                  className="hidden md:inline text-sm font-medium text-gray-800 hover:underline transition-all duration-200"
                >
                  Hola, {usuario.nombre || usuario.usuario}
                </Link>
              ) : (
                <span className="hidden md:inline text-sm font-medium text-gray-800">
                  Hola, {usuario.nombre || usuario.usuario}
                </span>
              )}

              <button
                onClick={handleAuth}
                className="hidden md:flex justify-center rounded-md border border-gray-800 bg-gray-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-gray-700 transition-colors duration-200"
              >
                Cerrar Sesión
              </button>
            </>
          )}

          {!isAuthenticated && (
            <button
              onClick={handleAuth}
              className="hidden md:flex justify-center rounded-md border border-blue-600 bg-blue-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors duration-200"
            >
              Iniciar Sesión
            </button>
          )}

          {/* Carrito */}
          <Link
            to="/carrito"
            className="relative flex items-center gap-1 text-gray-800 hover:text-blue-600 transition-colors"
            onClick={cerrarMenu}
          >
            <BagIcon className="w-6 h-6" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </header>

      {/* Overlay Fullscreen para Móvil */}
      {menuAbierto && (
        <div
          className="fixed inset-0 bg-black/80 z-[60] md:hidden"
          onClick={cerrarMenu}
        >
          <div
            className="fixed inset-y-0 left-0 w-4/5 max-w-sm bg-white shadow-2xl z-[70] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header del menú móvil */}
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-800">Menú</h2>
              <button
                onClick={cerrarMenu}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Cerrar menú"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Contenido del menú */}
            <nav className="flex flex-col p-4 space-y-4">
              {/* Barra de búsqueda móvil */}
              <div className="pb-4 border-b border-gray-200">
                <BarraBusqueda />
              </div>

              {/* Usuario info */}
              {isAuthenticated && (
                <div className="pb-4 border-b border-gray-200">
                  <p className="text-sm font-medium text-gray-600 mb-2">
                    Hola, {usuario.nombre || usuario.usuario}
                  </p>
                  {esAdmin && (
                    <Link
                      to="/admin"
                      onClick={cerrarMenu}
                      className="block text-blue-600 hover:underline text-sm"
                    >
                      Panel de Administración
                    </Link>
                  )}
                </div>
              )}

              {/* Links de navegación */}
              <Link
                to="/"
                onClick={cerrarMenu}
                className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors py-2"
              >
                📦 Productos
              </Link>

              <Link
                to="/moda"
                onClick={cerrarMenu}
                className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors py-2"
              >
                👔 Moda
              </Link>

              <Link
                to="/carrito"
                onClick={cerrarMenu}
                className="text-lg font-medium text-gray-800 hover:text-blue-600 transition-colors py-2 flex items-center gap-2"
              >
                🛒 Carrito
                {totalItems > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold rounded-full px-2 py-1">
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Botón de autenticación */}
              <button
                onClick={handleAuth}
                className="mt-4 w-full justify-center rounded-md border border-blue-600 bg-blue-600 px-4 py-2.5 text-base font-semibold text-white hover:bg-blue-700 transition-colors duration-200"
              >
                {isAuthenticated ? "Cerrar Sesión" : "Iniciar Sesión"}
              </button>
            </nav>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
