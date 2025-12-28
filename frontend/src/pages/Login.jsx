import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FaSignInAlt, FaUserPlus, FaLock, FaEnvelope, FaUser } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [datosRegistro, setDatosRegistro] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmarPassword: ''
  });
  
  const { login, registrar, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    const resultado = await login(email, password);
    if (resultado.success) {
      navigate('/');
    }
  };

  const handleRegistro = async (e) => {
    e.preventDefault();
    
    if (datosRegistro.password !== datosRegistro.confirmarPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    
    const { confirmarPassword, ...datosEnvio } = datosRegistro;
    const resultado = await registrar(datosEnvio);
    
    if (resultado.success) {
      navigate('/');
    }
  };

  const handleChangeRegistro = (e) => {
    const { name, value } = e.target;
    setDatosRegistro(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '15px',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        overflow: 'hidden',
        width: '100%',
        maxWidth: '400px'
      }}>
        {/* Header */}
        <div style={{
          background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
          padding: '30px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h1 style={{ margin: 0, fontSize: '1.8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            <FaLock /> Sistema de Inventario
          </h1>
          <p style={{ marginTop: '10px', opacity: '0.9' }}>
            {mostrarRegistro ? 'Crear nueva cuenta' : 'Inicia sesión para continuar'}
          </p>
        </div>

        {/* Contenido del formulario */}
        <div style={{ padding: '30px' }}>
          {error && (
            <div style={{
              background: '#fee2e2',
              color: '#dc2626',
              padding: '10px 15px',
              borderRadius: '8px',
              marginBottom: '20px',
              border: '1px solid #fca5a5'
            }}>
              {error}
            </div>
          )}

          {mostrarRegistro ? (
            // Formulario de Registro
            <form onSubmit={handleRegistro}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>
                  <FaUser style={{ marginRight: '8px' }} /> Nombre Completo
                </label>
                <input
                  type="text"
                  name="nombre"
                  value={datosRegistro.nombre}
                  onChange={handleChangeRegistro}
                  required
                  placeholder="Ingresa tu nombre"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.2s'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>
                  <FaEnvelope style={{ marginRight: '8px' }} /> Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={datosRegistro.email}
                  onChange={handleChangeRegistro}
                  required
                  placeholder="correo@ejemplo.com"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>
                  <FaLock style={{ marginRight: '8px' }} /> Contraseña
                </label>
                <input
                  type="password"
                  name="password"
                  value={datosRegistro.password}
                  onChange={handleChangeRegistro}
                  required
                  minLength="6"
                  placeholder="Mínimo 6 caracteres"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <div style={{ marginBottom: '25px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>
                  <FaLock style={{ marginRight: '8px' }} /> Confirmar Contraseña
                </label>
                <input
                  type="password"
                  name="confirmarPassword"
                  value={datosRegistro.confirmarPassword}
                  onChange={handleChangeRegistro}
                  required
                  placeholder="Repite tu contraseña"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: loading ? '#9ca3af' : '#10b981',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  transition: 'background 0.2s'
                }}
              >
                <FaUserPlus /> {loading ? 'Registrando...' : 'Registrarse'}
              </button>
            </form>
          ) : (
            // Formulario de Login
            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: '20px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>
                  <FaEnvelope style={{ marginRight: '8px' }} /> Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="correo@ejemplo.com"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    transition: 'border-color 0.2s'
                  }}
                />
              </div>

              <div style={{ marginBottom: '25px' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '8px',
                  fontWeight: '600',
                  color: '#374151',
                  fontSize: '0.9rem'
                }}>
                  <FaLock style={{ marginRight: '8px' }} /> Contraseña
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Ingresa tu contraseña"
                  style={{
                    width: '100%',
                    padding: '12px 15px',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '1rem'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '14px',
                  background: loading ? '#9ca3af' : '#3b82f6',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  fontWeight: '600',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  transition: 'background 0.2s'
                }}
              >
                <FaSignInAlt /> {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
              </button>
            </form>
          )}

          {/* Enlace para cambiar entre login/registro */}
          <div style={{
            textAlign: 'center',
            marginTop: '25px',
            paddingTop: '20px',
            borderTop: '1px solid #e5e7eb'
          }}>
            <button
              type="button"
              onClick={() => setMostrarRegistro(!mostrarRegistro)}
              style={{
                background: 'none',
                border: 'none',
                color: '#3b82f6',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                margin: '0 auto'
              }}
            >
              {mostrarRegistro ? (
                <>
                  <FaSignInAlt /> ¿Ya tienes cuenta? Inicia sesión
                </>
              ) : (
                <>
                  <FaUserPlus /> ¿No tienes cuenta? Regístrate
                </>
              )}
            </button>
          </div>

          {/* Información de demo (opcional) */}
          <div style={{
            marginTop: '25px',
            padding: '15px',
            background: '#f9fafb',
            borderRadius: '8px',
            fontSize: '0.85rem',
            color: '#6b7280',
            textAlign: 'center'
          }}>
            <p style={{ margin: 0 }}>
              <strong>Demo:</strong> Puedes usar cualquier email y contraseña (mínimo 6 caracteres)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
