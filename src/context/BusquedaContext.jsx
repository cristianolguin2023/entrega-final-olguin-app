import { createContext, useState, useContext } from 'react';

const BusquedaContext = createContext();

export const BusquedaProvider = ({ children }) => {
    const [terminoBusqueda, setTerminoBusqueda] = useState('');

    const limpiarBusqueda = () => setTerminoBusqueda('');

    return (
        <BusquedaContext.Provider value={{ terminoBusqueda, setTerminoBusqueda, limpiarBusqueda }}>
            {children}
        </BusquedaContext.Provider>
    );
};

export const useBusqueda = () => {
    const context = useContext(BusquedaContext);
    if (!context) {
        throw new Error('useBusqueda debe ser usado dentro de un BusquedaProvider');
    }
    return context;
};
