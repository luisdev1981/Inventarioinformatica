import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { InventarioProvider } from './context/InventarioContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import InventarioList from './pages/InventarioList';
import ItemForm from './pages/ItemForm';
import Estadisticas from './pages/Estadisticas';
import Categorias from './pages/Categorias';

function App() {
  return (
    <AuthProvider>
      <InventarioProvider>
        <Router>
          <Routes>
            {/* Ruta pública */}
            <Route path="/login" element={<Login />} />
            
            {/* Rutas protegidas */}
            <Route path="/" element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/inventario" element={
              <ProtectedRoute>
                <Layout>
                  <InventarioList />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/inventario/nuevo" element={
              <ProtectedRoute roles={['admin', 'supervisor']}>
                <Layout>
                  <ItemForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/inventario/editar/:id" element={
              <ProtectedRoute roles={['admin', 'supervisor']}>
                <Layout>
                  <ItemForm />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/estadisticas" element={
              <ProtectedRoute>
                <Layout>
                  <Estadisticas />
                </Layout>
              </ProtectedRoute>
            } />
            
            <Route path="/categorias" element={
              <ProtectedRoute roles={['admin']}>
                <Layout>
                  <Categorias />
                </Layout>
              </ProtectedRoute>
            } />
            
            {/* Redirección por defecto */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </InventarioProvider>
    </AuthProvider>
  );
}

export default App;
