import React, { useState, useEffect, useCallback } from 'react';
import createAuthClient from '../utils/api';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';

// Componentes de ícones SVG
const StarIcon = ({ filled = false }) => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#ffc107" : "none"} xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" 
      stroke="#ffc107" 
      strokeWidth="2"
      fill={filled ? "#ffc107" : "none"}
    />
  </svg>
);

const ReviewsIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 2H4c-1.1 0-1.99.9-1.99 2L2 22l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-7 9h-2V5h2v6zm0 4h-2v-2h2v2z" fill="currentColor"/>
  </svg>
);

const DeleteIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" fill="currentColor"/>
  </svg>
);

const UserIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
  </svg>
);

const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" fill="currentColor"/>
  </svg>
);

const CalendarIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19a2 2 0 002 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z" fill="currentColor"/>
  </svg>
);

const LoadingSpinner = () => (
  <div style={styles.loadingContainer}>
    <div style={styles.spinner}></div>
    <p style={styles.loadingText}>Carregando avaliações...</p>
  </div>
);

const StarRating = ({ rating }) => {
  return (
    <div style={styles.starContainer}>
      {[1, 2, 3, 4, 5].map((star) => (
        <StarIcon key={star} filled={star <= rating} />
      ))}
      <span style={styles.ratingText}>({rating})</span>
    </div>
  );
};

const AvaliacoesPage = () => {
    const [avaliacoes, setAvaliacoes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [ratingFilter, setRatingFilter] = useState('all');
    const navigate = useNavigate();
    
    const api = useCallback(createAuthClient, []);

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' };
        return new Date(dateString).toLocaleDateString('pt-BR', options);
    };

    const fetchAvaliacoes = useCallback(async () => {
        setLoading(true);
        setError('');
        try {
            const response = await api().get('/avaliacoes');
            setAvaliacoes(response.data);
        } catch (err) {
            console.error('Erro ao buscar avaliações:', err);
            if (err.response && err.response.status === 401) {
                navigate('/admin/login');
            }
            setError('Falha ao carregar avaliações. Verifique sua conexão e login.');
        } finally {
            setLoading(false);
        }
    }, [api, navigate]);

    useEffect(() => {
        fetchAvaliacoes();
    }, [fetchAvaliacoes]);

    const handleDelete = async (id_avaliacao, usuarioNome) => {
        if (!window.confirm(`ATENÇÃO: Tem certeza que deseja excluir a avaliação do usuário ${usuarioNome}?`)) return;

        try {
            await api().delete(`/avaliacoes/${id_avaliacao}`);
            alert('Avaliação excluída com sucesso!');
            setAvaliacoes(avaliacoes.filter(a => a.id_avaliacao !== id_avaliacao));
        } catch (err) {
            console.error('Erro ao excluir avaliação:', err);
            setError('Erro ao excluir avaliação.');
        }
    };

    // Filtros
    const filteredAvaliacoes = avaliacoes.filter(avaliacao => {
        const matchesSearch = avaliacao.usuario_nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            avaliacao.local_nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            (avaliacao.comentario && avaliacao.comentario.toLowerCase().includes(searchTerm.toLowerCase()));
        
        const matchesRating = ratingFilter === 'all' || 
                             avaliacao.nota.toString() === ratingFilter;
        
        return matchesSearch && matchesRating;
    });

    if (loading) return <AdminLayout><LoadingSpinner /></AdminLayout>;
    if (error) return (
        <AdminLayout>
            <div style={styles.errorContainer}>
                <p style={styles.errorText}>{error}</p>
                <button style={styles.retryButton} onClick={fetchAvaliacoes}>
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
                            <ReviewsIcon />
                            <h1 style={styles.title}>Moderação de Avaliações</h1>
                        </div>
                        <p style={styles.subtitle}>
                            {filteredAvaliacoes.length} {filteredAvaliacoes.length === 1 ? 'avaliação encontrada' : 'avaliações encontradas'}
                        </p>
                    </div>
                </div>

                <div style={styles.controls}>
                    <div style={styles.searchContainer}>
                        <input
                            type="text"
                            placeholder="Buscar por usuário, local ou comentário..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            style={styles.searchInput}
                        />
                    </div>
                    <div style={styles.filterContainer}>
                        <select
                            value={ratingFilter}
                            onChange={(e) => setRatingFilter(e.target.value)}
                            style={styles.filterSelect}
                        >
                            <option value="all">Todas as notas</option>
                            <option value="5">⭐ 5 estrelas</option>
                            <option value="4">⭐ 4 estrelas</option>
                            <option value="3">⭐ 3 estrelas</option>
                            <option value="2">⭐ 2 estrelas</option>
                            <option value="1">⭐ 1 estrela</option>
                        </select>
                    </div>
                </div>

                <div style={styles.tableContainer}>
                    <table style={styles.table}>
                        <thead>
                            <tr>
                                <th style={styles.th}>ID</th>
                                <th style={styles.th}>Local</th>
                                <th style={styles.th}>Usuário</th>
                                <th style={styles.th}>Nota</th>
                                <th style={styles.th}>Comentário</th>
                                <th style={styles.th}>Data</th>
                                <th style={styles.th}>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredAvaliacoes.length === 0 ? (
                                <tr>
                                    <td colSpan="7" style={styles.noData}>
                                        {searchTerm || ratingFilter !== 'all' 
                                            ? 'Nenhuma avaliação encontrada para os filtros aplicados.' 
                                            : 'Nenhuma avaliação para moderar.'
                                        }
                                    </td>
                                </tr>
                            ) : (
                                filteredAvaliacoes.map(avaliacao => (
                                    <tr key={avaliacao.id_avaliacao} style={styles.tr}>
                                        <td style={styles.td}>
                                            <span style={styles.idBadge}>#{avaliacao.id_avaliacao}</span>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.localCell}>
                                                <LocationIcon />
                                                {avaliacao.local_nome}
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.userCell}>
                                                <UserIcon />
                                                {avaliacao.usuario_nome}
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <StarRating rating={avaliacao.nota} />
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.comentario}>
                                                {avaliacao.comentario || (
                                                    <span style={styles.noComment}>Sem comentário</span>
                                                )}
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <div style={styles.dateCell}>
                                                <CalendarIcon />
                                                {formatDate(avaliacao.data_avaliacao)}
                                            </div>
                                        </td>
                                        <td style={styles.td}>
                                            <button 
                                                style={styles.deleteButton} 
                                                onClick={() => handleDelete(avaliacao.id_avaliacao, avaliacao.usuario_nome)}
                                                title="Excluir avaliação"
                                            >
                                                <DeleteIcon />
                                                Excluir
                                            </button>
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
    localCell: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontWeight: '500',
        color: '#1a1a1a',
    },
    userCell: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#555',
    },
    dateCell: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        color: '#666',
        fontSize: '13px',
    },
    starContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '4px',
    },
    ratingText: {
        fontSize: '12px',
        color: '#666',
        marginLeft: '6px',
    },
    comentario: {
        maxWidth: '250px',
        lineHeight: '1.4',
        color: '#555',
    },
    noComment: {
        color: '#999',
        fontStyle: 'italic',
        fontSize: '13px',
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
    // Efeitos hover para botões de delete
    const deleteButtons = document.querySelectorAll('button[title="Excluir avaliação"]');
    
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

export default AvaliacoesPage;