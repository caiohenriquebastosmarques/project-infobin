import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LoginAdmin from './components/LoginAdmin';
import LocaisPage from './pages/LocaisPage'; 
import UsuariosPage from './pages/UsuariosPage';
import AvaliacoesPage from './pages/AvaliacoesPage';

// Componente para proteger rotas (checa se o token existe)
const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('adminToken');
    // Se não houver token, redireciona para a tela de login
    return token ? children : <Navigate to="/admin/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Rota de Login */}
        <Route path="/admin/login" element={<LoginAdmin />} />
        
        {/* Rotas Protegidas do Dashboard */}
        <Route 
          path="/admin/locais" 
          element={
            <ProtectedRoute>
              <LocaisPage />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/usuarios" 
          element={
            <ProtectedRoute>
              <UsuariosPage />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/admin/avaliacoes" 
          element={
            <ProtectedRoute>
              <AvaliacoesPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Rota /admin redireciona para a página de Locais (padrão do dashboard) */}
        <Route path="/admin" element={<Navigate to="/admin/locais" />} />
        
        {/* Rota raiz (/) redireciona para a página de login do admin durante o desenvolvimento */}
        <Route path="/" element={<Navigate to="/admin/login" />} />
        
        {/* Rota Catch-all (404) */}
        <Route path="*" element={<h1>404 | Página Não Encontrada</h1>} />
      </Routes>
    </Router>
  );
}

export default App;