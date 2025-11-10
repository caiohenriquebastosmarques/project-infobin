import React from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNav from './AdminNav';

const AdminLayout = ({ children }) => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('adminToken');
        navigate('/admin/login');
    };

    return (
        <div style={styles.container}>
            {/* 1. Sidebar de Navegação */}
            <AdminNav handleLogout={handleLogout} />

            {/* 2. Área do Conteúdo Principal */}
            <main style={styles.content}>
                {children}
            </main>
        </div>
    );
};

// Estilos para o Layout
const styles = {
    container: {
        display: 'flex',
        minHeight: '100vh',
    },
    content: {
        marginLeft: '200px', // Mesma largura da Sidebar
        flexGrow: 1,
        padding: '20px',
        backgroundColor: '#f4f4f4',
    }
};

export default AdminLayout;