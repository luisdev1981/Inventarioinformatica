import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FaHome, FaBox, FaChartBar, FaTags, 
  FaSignOutAlt, FaBars, FaTimes, FaUser,
  FaShieldAlt
} from 'react-icons/fa';

const Layout = ({ children }) => {
  const location = useLocation();
  const { usuario, logout, esAdmin, esSupervisor } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { path: '/', icon: <FaHome />, label: 'Dashboard', roles: ['admin', 'supervisor', 'empleado'] },
    { path: '/inventario', icon: <FaBox />, label: 'Inventario', roles: ['admin', 'supervisor', 'empleado'] },
    { path: '/estadisticas', icon: <FaChartBar />, label: 'Estadísticas', roles: ['admin', 'supervisor'] },
    { path: '/categorias', icon: <FaTags />, label: 'Categorías', roles: ['admin'] },
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  const filteredMenuItems = menuItems.filter(item => {
    if (!item.roles) return true;
    return item.roles.includes(usuario?.rol || 'empleado');
  });

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="app-layout">
      {/* Sidebar para desktop */}
      <aside className="sidebar" style={{
        width: '250px',
        background: 'linear-gradient(180deg, #1e293b 0%, #0f172a 100%)',
        color: 'white',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        height: '100vh',
        zIndex: '1000'
      }}>
        <div className="sidebar-header" style={{
          marginBottom: '30px',
          paddingBottom: '20px',
          borderBottom: '1px solid #334155'
        }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '5px' }}>🔐 Sistema de Inventario</h2>
          <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Gestión segura de materiales</p>
        </div>

        {/* Información del usuario */}
        <div style={{
          padding: '15px',
          margin: '0 0 20px 0',
          background: 'rgba(255,255,255,0.1)',
          borderRadius: '8px',
          borderLeft: '3px solid #3b82f6'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <FaUser style={{ color: '#94a3b8' }} />
            <div>
              <div style={{ fontWeight: '600', color: 'white' }}>{usuario?.nombre}</div>
              <div style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{usuario?.email}</div>
            </div>
          </div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '6px',
            fontSize: '0.75rem',
            padding: '3px 8px',
            background: esAdmin ? '#8b5cf6' : esSupervisor ? '#06b6d4' : '#6b7280',
            borderRadius: '12px',
            width: 'fit-content',
            color: 'white'
          }}>
            <FaShieldAlt /> {usuario?.rol?.toUpperCase() || 'EMPLEADO'}
          </div>
        </div>

        <nav className="sidebar-nav" style={{ flex: '1' }}>
          <ul style={{ listStyle: 'none', padding: '0' }}>
            {filteredMenuItems.map((item) => (
              <li key={item.path} style={{ marginBottom: '8px' }}>
                <Link 
                  to={item.path} 
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px 15px',
                    color: isActive(item.path) ? 'white' : '#cbd5e1',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    background: isActive(item.path) ? '#3b82f6' : 'transparent',
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive(item.path)) {
                      e.currentTarget.style.background = '#334155';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive(item.path)) {
                      e.currentTarget.style.background = 'transparent';
                    }
                  }}
                >
                  <span style={{ marginRight: '12px', fontSize: '1.1rem' }}>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="sidebar-footer" style={{
          borderTop: '1px solid #334155',
          paddingTop: '20px'
        }}>
          <button 
            onClick={handleLogout}
            style={{
              display: 'flex',
              alignItems: 'center',
              width: '100%',
              padding: '12px 15px',
              background: 'transparent',
              border: 'none',
              color: '#ef4444',
              cursor: 'pointer',
              borderRadius: '8px',
              fontSize: '1rem',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
            }}
          >
            <FaSignOutAlt style={{ marginRight: '12px' }} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content" style={{
        flex: '1',
        marginLeft: '250px',
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh'
      }}>
        {/* Topbar */}
        <header className="topbar" style={{
          background: 'white',
          padding: '15px 30px',
          borderBottom: '1px solid #e2e8f0',
          boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button 
              className="menu-toggle"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{
                display: 'none',
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                color: '#6b7280',
                cursor: 'pointer',
                padding: '5px'
              }}
            >
              {sidebarOpen ? <FaTimes /> : <FaBars />}
            </button>
            
            <div className="topbar-title">
              <h1 style={{ fontSize: '1.5rem', color: '#1e293b', margin: '0' }}>Sistema de Inventario Seguro</h1>
              <p style={{ color: '#64748b', margin: '5px 0 0 0', fontSize: '0.9rem' }}>
                Autenticado como: {usuario?.nombre} ({usuario?.rol})
              </p>
            </div>
          </div>

          <div className="topbar-actions" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <div className="user-info" style={{ textAlign: 'right' }}>
              <div className="user-name" style={{ fontWeight: '600', color: '#1e293b' }}>{usuario?.nombre}</div>
              <div className="user-role" style={{ fontSize: '0.875rem', color: '#64748b' }}>{usuario?.rol}</div>
            </div>
            <button 
              onClick={handleLogout}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '8px 15px',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#dc2626';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#ef4444';
              }}
            >
              <FaSignOutAlt /> Salir
            </button>
          </div>
        </header>

        {/* Page content */}
        <div className="content-wrapper" style={{
          flex: '1',
          padding: '30px',
          background: '#f8fafc'
        }}>
          {children}
        </div>

        {/* Footer */}
        <footer className="footer" style={{
          background: '#1e293b',
          color: '#94a3b8',
          textAlign: 'center',
          padding: '20px',
          fontSize: '0.875rem'
        }}>
          <p style={{ margin: '0 0 5px 0' }}>© {new Date().getFullYear()} Sistema de Inventario - Usuario: {usuario?.nombre}</p>
          <p style={{ margin: '0' }}>Sesión activa | Último acceso: {new Date().toLocaleString()}</p>
        </footer>
      </main>

      {/* Estilos responsivos */}
      <style>
        {`
          @media (max-width: 768px) {
            .sidebar {
              transform: translateX(-100%);
              transition: transform 0.3s ease;
            }
            .sidebar.open {
              transform: translateX(0);
            }
            .main-content {
              margin-left: 0;
            }
            .menu-toggle {
              display: block !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default Layout;
