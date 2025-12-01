import { useBusqueda } from "../context/BusquedaContext";
import { useNavigate } from "react-router-dom";

const BarraBusqueda = () => {
    const { terminoBusqueda, setTerminoBusqueda } = useBusqueda();
    const navigate = useNavigate();

    const manejarBusqueda = (evento) => {
        const valor = evento.target.value;
        setTerminoBusqueda(valor);

        // Si hay texto, navegar a la página de búsqueda
        if (valor.trim()) {
            navigate("/busqueda");
        }
    };

    return (
        <form className="max-w-md mx-auto">
            <div className="relative">
                <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                    <svg
                        className="w-4 h-4 text-gray-500"
                        aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="none"
                        viewBox="0 0 24 24"
                    >
                        <path
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeWidth="2"
                            d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"
                        />
                    </svg>
                </div>
                <input
                    type="search"
                    id="search"
                    className="block w-full p-3 ps-9 bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 shadow-sm placeholder:text-gray-500"
                    placeholder="Buscar Productos..."
                    value={terminoBusqueda}
                    onChange={manejarBusqueda}
                />
            </div>
        </form>
    );
};

export default BarraBusqueda;
