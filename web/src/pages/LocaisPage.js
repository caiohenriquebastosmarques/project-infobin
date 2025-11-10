import React, { useState, useEffect, useCallback } from 'react';
import createAuthClient from '../utils/api';
import LocalForm from '../components/LocalForm'; 
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';

// Componentes de ícones SVG
const AddIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" fill="currentColor"/>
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

const LocationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" fill="currentColor"/>
  </svg>
);

const PhoneIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 15.5c-1.25 0-2.45-.2-3.57-.57-.35-.11-.74-.03-1.02.24l-2.2 2.2c-2.83-1.44-5.15-3.75-6.59-6.59l2.2-2.21c.28-.26.36-.65.25-1C8.7 6.45 8.5 5.25 8.5 4c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1 0 9.39 7.61 17 17 17 .55 0 1-.45 1-1v-3.5c0-.55-.45-1-1-1z" fill="currentColor"/>
  </svg>
);

const LoadingSpinner = () => (
  <div style={styles.loadingContainer}>
    <div style={styles.spinner}></div>
    <p style={styles.loadingText}>Carregando locais...</p>
  </div>
);

const LocaisPage = () => {
    const [locais, setLocais] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentLocal, setCurrentLocal] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const navigate = useNavigate();
    
    const api = useCallback(createAuthClient, []);

    const fetchLocais = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api().get('/locais'); 
            setLocais(response.data);
        } catch (err) {
            console.error('Erro ao buscar locais:', err);
            if (err.response && err.response.status === 401) {
                navigate('/admin/login');
            }
            setError('Falha ao carregar locais. Verifique sua conexão e login.');
        } finally {
            setLoading(false);
        }
    }, [api, navigate]); 

    useEffect(() => {
        fetchLocais();
    }, [fetchLocais]);

    const handleDelete = async (id_local) => {
        if (!window.confirm("Tem certeza que deseja excluir este local?")) return;

        try {
            await api().delete(`/locais/${id_local}`);
            alert('Local excluído com sucesso!');
            setLocais(locais.filter(local => local.id_local !== id_local));
        } catch (err) {
            console.error('Erro ao excluir local:', err);
            setError('Erro ao excluir local.');
        }
    };

    const handleOpenModal = (local = null) => {
        setCurrentLocal(local);
        setIsModalOpen(true);
    };

    const handleFormSubmit = () => {
        setIsModalOpen(false);
        fetchLocais();
    };

    // Filtro de busca
    const filteredLocais = locais.filter(local =>
        local.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        local.cidade.toLowerCase().includes(searchTerm.toLowerCase()) ||
        local.rua.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <AdminLayout><LoadingSpinner /></AdminLayout>;
    if (error) return (
        <AdminLayout>
            <div style={styles.errorContainer}>
                <p style={styles.errorText}>{error}</p>
                <button style={styles.retryButton} onClick={fetchLocais}>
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
                            <LocationIcon />
                            <h1 style={styles.title}>Gerenciamento de Locais</h1>
                        </div>
                        <p style={styles.subtitle}>
                            {filteredLocais.length} {filteredLocais.length === 1 ? 'local encontrado' : 'locais encontrados'}
                        </p>
                    </div>
                    <button 
                        style={styles.addButton} 
                        onClick={() => handleOpenModal(null)}
                        onMouseEnter={(e) => e.target.style.transform = 'translateY(-2px)'}
                        onMouseLeave={(e) => e.target.style.transform = 'translateY(0)'}
                    >
                        <AddIcon />
                        Adicionar Local
                    </button>
                </div>

                <div style={styles.controls}>
                    <div style={styles.searchContainer}>
                        <input
                            type="text"
                            placeholder="Buscar locais por nome, cidade ou endereço..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={styles.searchInput}
                        />
                    </div>
                </div>

                {isModalOpen && (
                    <LocalForm 
                        local={currentLocal} 
                        onClose={() => setIsModalOpen(false)} 
                        onSubmit={handleFormSubmit} 
                    />
                )}

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>Nome</th>
                                <th style={styles.th}>Telefone</th>
                                <th style={styles.th}>Endereço</th>
                                <th style={styles.th}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLocais.length === 0 ? (
                                <tr>
                                    <td colSpan="4" style={styles.noData}>
                                        {searchTerm ? 'Nenhum local encontrado para sua busca.' : 'Nenhum local cadastrado.'}
                                    </td>
                                </tr>
                            ) : (
                                filteredLocais.map(local => (
                                    <tr key={local.id_local} style={styles.tr}>
                                        <td style={styles.td}>
                                            <div style={styles.nameCell}>
                                                <strong>{local.nome}</strong>
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.phoneCell}>
                                                <PhoneIcon />
                                                {local.telefone}
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.addressCell}>
                                                <div>{local.rua}, {local.numero}</div>
                                                <div style={styles.city}>{local.cidade}</div>
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.actions}>
                                                <button 
                                                    style={styles.editButton} 
                                                    onClick={() => handleOpenModal(local)}
                                                    title="Editar local"
                                                >
                                                    <EditIcon />
                                                    Editar
                                                </button>
                                                <button 
                                                    style={styles.deleteButton} 
                                                    onClick={() => handleDelete(local.id_local)}
                                                    title="Excluir local"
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
    addButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 20px',
        backgroundColor: '#007acc',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '600',
        transition: 'all 0.3s ease',
        boxShadow: '0 2px 8px rgba(0, 122, 204, 0.3)',
    },
    controls: {
        marginBottom: '25px',
    },
    searchContainer: {
        maxWidth: '500px',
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
    nameCell: {
        fontWeight: '500',
        color: '#1a1a1a',
    },
    phoneCell: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#555',
    },
    addressCell: {
        color: '#555',
    },
    city: {
        fontSize: '12px',
        color: '#888',
        marginTop: '2px',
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
    const editButtons = document.querySelectorAll('button[title="Editar local"]');
    const deleteButtons = document.querySelectorAll('button[title="Excluir local"]');
    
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
};

setTimeout(addInteractivity, 100);

export default LocaisPage;