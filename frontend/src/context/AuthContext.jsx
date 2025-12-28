import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Configurar axios para incluir token en todas las peticiones
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, []);

  // Verificar si hay un usuario autenticado al cargar la app
  useEffect(() => {
    const verificarAutenticacion = async () => {
      const token = localStorage.getItem('token');
      const usuarioStorage = localStorage.getItem('usuario');
      
      if (token && usuarioStorage) {
        try {
          // Configurar axios con el token
          axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
          
          // Verificar token con el backend
          const response = await axios.get('http://localhost:5000/api/auth/perfil');
          
          if (response.data.success) {
            setUsuario(JSON.parse(usuarioStorage));
          } else {
            // Token inválido, limpiar
            localStorage.removeItem('token');
            localStorage.removeItem('usuario');
            delete axios.defaults.headers.common['Authorization'];
          }
        } catch (err) {
          console.error('Error verificando autenticación:', err);
          localStorage.removeItem('token');
          localStorage.removeItem('usuario');
          delete axios.defaults.headers.common['Authorization'];
        }
      }
      setLoading(false);
    };

    verificarAutenticacion();
  }, []);

  // Función para iniciar sesión
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', {
        email,
        password
      });

      if (response.data.success) {
        const { token, usuario: usuarioData } = response.data.data;
        
        // Guardar en localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('usuario', JSON.stringify(usuarioData));
        
        // Configurar axios
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Actualizar estado
        setUsuario(usuarioData);
        return { success: true };
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Error al iniciar sesión';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Función para registrar usuario
  const registrar = async (datosUsuario) => {
    setLoading(true);
    setError(null);
    
    try {
      const response = await axios.post('http://localhost:5000/api/auth/registrar', datosUsuario);

      if (response.data.success) {
        const { token, usuario: usuarioData } = response.data.data;
        
        // Guardar en localStorage
        localStorage.setItem('token', token);
        localStorage.setItem('usuario', JSON.stringify(usuarioData));
        
        // Configurar axios
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        
        // Actualizar estado
        setUsuario(usuarioData);
        return { success: true };
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || 'Error al registrar usuario';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Función para cerrar sesión
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
    delete axios.defaults.headers.common['Authorization'];
    setUsuario(null);
    setError(null);
  };

  const value = {
    usuario,
    loading,
    error,
    login,
    registrar,
    logout,
    isAuthenticated: !!usuario,
    esAdmin: usuario?.rol === 'admin',
    esSupervisor: usuario?.rol === 'supervisor' || usuario?.rol === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
