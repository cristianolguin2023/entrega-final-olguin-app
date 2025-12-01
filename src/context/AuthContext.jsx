import { useState, useEffect, useMemo } from "react";
import { AuthContext } from "./authStore";

const USUARIOS_FAKE = [
  {
    id: 1,
    usuario: 'admin',
    contrasenia: '1234',
    rol: 'admin',
    nombre: 'Administrador'
  },
  {
    id: 2,
    usuario: 'usuario',
    contrasenia: '1234',
    rol: 'usuario',
    nombre: 'Usuario'
  }
];

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);

  // Recuperar sesión al cargar la aplicación
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const usuarioGuardado = localStorage.getItem('usuario');

    if (token && usuarioGuardado) {
      try {
        setUsuario(JSON.parse(usuarioGuardado));
      } catch (error) {
        console.error("Error al recuperar sesión:", error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('usuario');
      }
    }
  }, []);

  const login = (nombreUsuario, contrasenia) => {
    const usuarioLogin = USUARIOS_FAKE.find(
      u => u.usuario === nombreUsuario && u.contrasenia === contrasenia
    );

    if (usuarioLogin) {
      const token = `fake-token-${nombreUsuario}-${Date.now()}`;
      localStorage.setItem('authToken', token);
      localStorage.setItem('usuario', JSON.stringify(usuarioLogin));
      setUsuario(usuarioLogin);
      return { success: true, usuario: usuarioLogin };
    }
    return { success: false, error: "Usuario o contraseña incorrectos" };
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('usuario');
    setUsuario(null);
  };

  const isAuthenticated = !!usuario;

  const value = useMemo(
    () => ({
      usuario,
      isAuthenticated,
      login,
      logout
    }),
    [usuario, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

