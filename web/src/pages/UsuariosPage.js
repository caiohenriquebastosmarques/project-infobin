import React, { useState, useEffect, useCallback } from 'react';
import createAuthClient from '../utils/api';
import { useNavigate } from 'react-router-dom';
import UserForm from '../components/UserForm';
import AdminLayout from '../components/AdminLayout';

// Componentes de ícones SVG
const UsersIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A3.02 3.02 0 0016.95 6h-2.66c-.88 0-1.68.5-2.08 1.29L9 12.66V22h3v-6h2v6h3zm-4.33-14.67l1.09 3.27h-2.18l1.09-3.27zM4 11c0-1.66 1.34-3 3-3s3 1.34 3 3v7H4v-7zm3-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" fill="currentColor"/>
  </svg>
);

const EditIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04c.39-.39.39-1.02 0-1.41l-2.34-2.34c-.39-.39-1.02-.39-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" fill="currentColor"/>
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
  </svg>
);

const StatusActiveIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="#10b981"/>
  </svg>
);

const StatusInactiveIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z" fill="#6b7280"/>
  </svg>
);

const LoadingSpinner = () => (
  <div style={styles.loadingContainer}>
    <div style={styles.spinner}></div>
    <p style={styles.loadingText}>Carregando usuários...</p>
  </div>
);

const UsuariosPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const navigate = useNavigate();
    
    const api = useCallback(createAuthClient, []);

    const fetchUsers = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api().get('/usuarios');
            setUsers(response.data);
        } catch (err) {
            console.error('Erro ao buscar usuários:', err);
            if (err.response && err.response.status === 401) {
                navigate('/admin/login');
            }
            setError('Falha ao carregar usuários. Verifique sua conexão e login.');
        } finally {
            setLoading(false);
        }
    }, [api, navigate]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleDelete = async (id_usuario, nome) => {
        if (!window.confirm(`Tem certeza que deseja excluir o usuário: ${nome}?`)) return;

        try {
            await api().delete(`/usuarios/${id_usuario}`);
            alert('Usuário excluído com sucesso!');
            setUsers(users.filter(user => user.id_usuario !== id_usuario));
        } catch (err) {
            console.error('Erro ao excluir usuário:', err);
            setError('Erro ao excluir usuário.');
        }
    };

    const handleOpenModal = (user) => {
        setCurrentUser(user); 
        setIsModalOpen(true);
    };

    const handleFormSubmit = () => {
        setIsModalOpen(false);
        fetchUsers();
    };

    // Filtros
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = statusFilter === 'all' || 
                            (statusFilter === 'active' && user.ativo) ||
                            (statusFilter === 'inactive' && !user.ativo);
        return matchesSearch && matchesStatus;
    });

    if (loading) return <AdminLayout><LoadingSpinner /></AdminLayout>;
    if (error) return (
        <AdminLayout>
            <div style={styles.errorContainer}>
                <p style={styles.errorText}>{error}</p>
                <button style={styles.retryButton} onClick={fetchUsers}>
                    Tentar Novamente
                </button>
            </div>
        </AdminLayout>
    );

    return (
        <AdminLayout>
            <div style={styles.container}>
                <div style={styles.header}>
                    <div style={styles.headerLeft}>
                        <div style={styles.titleContainer}>
                            <UsersIcon />
                            <h1 style={styles.title}>Gerenciamento de Usuários</h1>
                        </div>
                        <p style={styles.subtitle}>
                            {filteredUsers.length} {filteredUsers.length === 1 ? 'usuário encontrado' : 'usuários encontrados'}
                        </p>
                    </div>
                </div>

                <div style={styles.controls}>
                    <div style={styles.searchContainer}>
                        <input
                            type="text"
                            placeholder="Buscar usuários por nome ou email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={styles.searchInput}
                        />
                    </div>
                    <div style={styles.filterContainer}>
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            style={styles.filterSelect}
                        >
                            <option value="all">Todos os status</option>
                            <option value="active">Apenas ativos</option>
                            <option value="inactive">Apenas inativos</option>
                        </select>
                    </div>
                </div>

                {isModalOpen && currentUser && (
                    <UserForm 
                        user={currentUser} 
                        onClose={() => setIsModalOpen(false)} 
                        onSubmit={handleFormSubmit} 
                    />
                )}

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>ID</th>
                                <th style={styles.th}>Nome</th>
                                <th style={styles.th}>Email</th>
                                <th style={styles.th}>Status</th>
                                <th style={styles.th}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan="5" style={styles.noData}>
                                        {searchTerm || statusFilter !== 'all' 
                                            ? 'Nenhum usuário encontrado para os filtros aplicados.' 
                                            : 'Nenhum usuário cadastrado.'
                                        }
                                    </td>
                                </tr>
                            ) : (
                                filteredUsers.map(user => (
                                    <tr key={user.id_usuario} style={styles.tr}>
                                        <td style={styles.td}>
                                            <span style={styles.idBadge}>#{user.id_usuario}</span>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.nameCell}>
                                                <strong>{user.nome}</strong>
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.emailCell}>
                                                <EmailIcon />
                                                {user.email}
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={{
                                                ...styles.statusBadge,
                                                ...(user.ativo ? styles.statusActive : styles.statusInactive)
                                            }}>
                                                {user.ativo ? <StatusActiveIcon /> : <StatusInactiveIcon />}
                                                {user.ativo ? 'Ativo' : 'Inativo'}
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.actions}>
                                                <button 
                                                    style={styles.editButton} 
                                                    onClick={() => handleOpenModal(user)}
                                                    title="Editar usuário"
                                                >
                                                    <EditIcon />
                                                    Editar
                                                </button>
                                                <button 
                                                    style={styles.deleteButton} 
                                                    onClick={() => handleDelete(user.id_usuario, user.nome)}
                                                    title="Excluir usuário"
                                                >
                                                    <DeleteIcon />
                                                    Excluir
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AdminLayout>
    );
};

// Estilos atualizados
const styles = {
    container: {
        padding: '30px',
        backgroundColor: '#f8f9fa',
        minHeight: '100vh',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '20px',
    },
    headerLeft: {
        flex: 1,
    },
    titleContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        marginBottom: '8px',
    },
    title: {
        fontSize: '28px',
        fontWeight: '700',
        color: '#1a1a1a',
        margin: 0,
    },
    subtitle: {
        fontSize: '14px',
        color: '#666',
        margin: 0,
    },
    controls: {
        display: 'flex',
        gap: '15px',
        marginBottom: '25px',
        flexWrap: 'wrap',
    },
    searchContainer: {
        flex: 1,
        minWidth: '300px',
    },
    searchInput: {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #e1e5e9',
        borderRadius: '8px',
        fontSize: '14px',
        backgroundColor: 'white',
        transition: 'all 0.3s ease',
    },
    filterContainer: {
        minWidth: '200px',
    },
    filterSelect: {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #e1e5e9',
        borderRadius: '8px',
        fontSize: '14px',
        backgroundColor: 'white',
        cursor: 'pointer',
    },
    tableContainer: {
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
        overflow: 'hidden',
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    th: {
        padding: '16px 20px',
        backgroundColor: '#f8f9fa',
        color: '#333',
        fontWeight: '600',
        fontSize: '14px',
        textAlign: 'left',
        borderBottom: '1px solid #e1e5e9',
    },
    tr: {
        transition: 'background-color 0.2s ease',
    },
    td: {
        padding: '16px 20px',
        borderBottom: '1px solid #f0f0f0',
        fontSize: '14px',
    },
    idBadge: {
        backgroundColor: '#f1f5f9',
        color: '#475569',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: '600',
    },
    nameCell: {
        fontWeight: '500',
        color: '#1a1a1a',
    },
    emailCell: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#555',
    },
    statusBadge: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '6px 12px',
        borderRadius: '20px',
        fontSize: '12px',
        fontWeight: '600',
        width: 'fit-content',
    },
    statusActive: {
        backgroundColor: '#d1fae5',
        color: '#065f46',
    },
    statusInactive: {
        backgroundColor: '#f3f4f6',
        color: '#374151',
    },
    actions: {
        display: 'flex',
        gap: '8px',
    },
    editButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 12px',
        backgroundColor: 'transparent',
        color: '#007acc',
        border: '1px solid #007acc',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '12px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
    },
    deleteButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        padding: '8px 12px',
        backgroundColor: 'transparent',
        color: '#e74c3c',
        border: '1px solid #e74c3c',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '12px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
    },
    noData: {
        textAlign: 'center',
        padding: '40px',
        color: '#666',
        fontSize: '14px',
    },
    loadingContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 20px',
    },
    spinner: {
        width: '40px',
        height: '40px',
        border: '3px solid #f3f3f3',
        borderTop: '3px solid #007acc',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginBottom: '16px',
    },
    loadingText: {
        color: '#666',
        fontSize: '14px',
        margin: 0,
    },
    errorContainer: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px 20px',
        textAlign: 'center',
    },
    errorText: {
        color: '#e74c3c',
        fontSize: '16px',
        marginBottom: '20px',
    },
    retryButton: {
        padding: '10px 20px',
        backgroundColor: '#007acc',
        color: 'white',
        border: 'none',
        borderRadius: '6px',
        cursor: 'pointer',
        fontSize: '14px',
    },
};

// Adicionando animação do spinner
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

// Adicionando interatividade
const addInteractivity = () => {
    // Efeitos hover para botões da tabela
    const editButtons = document.querySelectorAll('button[title="Editar usuário"]');
    const deleteButtons = document.querySelectorAll('button[title="Excluir usuário"]');
    
    editButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.backgroundColor = '#007acc';
            btn.style.color = 'white';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.backgroundColor = 'transparent';
            btn.style.color = '#007acc';
        });
    });
    
    deleteButtons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            btn.style.backgroundColor = '#e74c3c';
            btn.style.color = 'white';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.backgroundColor = 'transparent';
            btn.style.color = '#e74c3c';
        });
    });

    // Efeito hover para linhas da tabela
    const tableRows = document.querySelectorAll('tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', () => {
            row.style.backgroundColor = '#f8f9fa';
        });
        row.addEventListener('mouseleave', () => {
            row.style.backgroundColor = '';
        });
    });

    // Efeitos para inputs
    const searchInput = document.querySelector('input[type="text"]');
    const filterSelect = document.querySelector('select');
    
    if (searchInput) {
        searchInput.addEventListener('focus', () => {
            searchInput.style.borderColor = '#007acc';
            searchInput.style.boxShadow = '0 0 0 3px rgba(0, 122, 204, 0.1)';
        });
        searchInput.addEventListener('blur', () => {
            searchInput.style.borderColor = '#e1e5e9';
            searchInput.style.boxShadow = 'none';
        });
    }
    
    if (filterSelect) {
        filterSelect.addEventListener('focus', () => {
            filterSelect.style.borderColor = '#007acc';
            filterSelect.style.boxShadow = '0 0 0 3px rgba(0, 122, 204, 0.1)';
        });
        filterSelect.addEventListener('blur', () => {
            filterSelect.style.borderColor = '#e1e5e9';
            filterSelect.style.boxShadow = 'none';
        });
    }
};

setTimeout(addInteractivity, 100);

export default UsuariosPage;