import React, { useState } from 'react';
import createAuthClient from '../utils/api';

// Componentes de ícones SVG
const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" fill="currentColor"/>
  </svg>
);

const SaveIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V7l-4-4zm-5 16c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm3-10H5V5h10v4z" fill="currentColor"/>
  </svg>
);

const UserIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" fill="currentColor"/>
  </svg>
);

const EmailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" fill="currentColor"/>
  </svg>
);

const PasswordIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM12 17c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" fill="currentColor"/>
  </svg>
);

const StatusIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" fill="currentColor"/>
  </svg>
);

const LoadingSpinner = () => (
  <div style={{
    display: 'inline-block', 
    width: '16px', 
    height: '16px', 
    border: '2px solid transparent', 
    borderTop: '2px solid currentColor', 
    borderRadius: '50%', 
    animation: 'spin 1s linear infinite', 
    marginRight: '8px'
  }}></div>
);

const UserForm = ({ user, onClose, onSubmit }) => {
    const api = createAuthClient();
    const [formData, setFormData] = useState({
        nome: user?.nome || '',
        email: user?.email || '',
        senha: '', // Senha é opcional na edição
        ativo: user?.ativo || 1,
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        const value = e.target.type === 'checkbox' ? (e.target.checked ? 1 : 0) : e.target.value;
        setFormData({ ...formData, [e.target.name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await api.put(`/usuarios/${user.id_usuario}`, formData);
            alert(`Usuário ${user.nome} atualizado com sucesso!`);
            onSubmit();
        } catch (err) {
            console.error('Erro ao editar usuário:', err.response || err);
            setError(err.response?.data?.message || 'Erro ao atualizar usuário.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={modalStyles.backdrop}>
            <div style={modalStyles.modal}>
                <div style={modalStyles.header}>
                    <div style={modalStyles.titleSection}>
                        <UserIcon />
                        <div>
                            <h2 style={modalStyles.title}>Editar Usuário</h2>
                            <p style={modalStyles.subtitle}>{user.nome}</p>
                        </div>
                    </div>
                    <button onClick={onClose} style={modalStyles.closeButton}>
                        <CloseIcon />
                    </button>
                </div>

                {error && (
                    <div style={modalStyles.error}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} style={modalStyles.form}>
                    <div style={modalStyles.formGroup}>
                        <label style={modalStyles.label}>
                            <UserIcon />
                            Nome Completo *
                        </label>
                        <input 
                            name="nome" 
                            value={formData.nome} 
                            onChange={handleChange} 
                            placeholder="Digite o nome completo"
                            required 
                            style={modalStyles.input}
                        />
                    </div>

                    <div style={modalStyles.formGroup}>
                        <label style={modalStyles.label}>
                            <EmailIcon />
                            Email *
                        </label>
                        <input 
                            name="email" 
                            value={formData.email} 
                            onChange={handleChange} 
                            placeholder="exemplo@email.com"
                            type="email" 
                            required 
                            style={modalStyles.input}
                        />
                    </div>

                    <div style={modalStyles.formGroup}>
                        <label style={modalStyles.label}>
                            <PasswordIcon />
                            Nova Senha
                        </label>
                        <input 
                            name="senha" 
                            value={formData.senha} 
                            onChange={handleChange} 
                            placeholder="Deixe vazio para manter a senha atual"
                            type="password" 
                            style={modalStyles.input}
                        />
                        <div style={modalStyles.helperText}>
                            A senha só será alterada se preenchida
                        </div>
                    </div>

                    <div style={modalStyles.checkboxGroup}>
                        <label style={modalStyles.checkboxLabel}>
                            <input
                                type="checkbox"
                                name="ativo"
                                checked={formData.ativo === 1}
                                onChange={handleChange}
                                style={modalStyles.checkbox}
                            />
                            <span style={modalStyles.checkboxCustom}></span>
                            <StatusIcon />
                            <div style={modalStyles.checkboxText}>
                                <div style={modalStyles.checkboxTitle}>Usuário Ativo</div>
                                <div style={modalStyles.checkboxDescription}>
                                    Usuários inativos não podem acessar o sistema
                                </div>
                            </div>
                        </label>
                    </div>

                    <div style={modalStyles.footer}>
                        <div style={modalStyles.requiredNote}>
                            * Campos obrigatórios
                        </div>
                        <div style={modalStyles.buttonGroup}>
                            <button 
                                type="button" 
                                onClick={onClose} 
                                style={modalStyles.cancelButton}
                                disabled={loading}
                            >
                                Cancelar
                            </button>
                            <button 
                                type="submit" 
                                disabled={loading} 
                                style={loading ? {...modalStyles.saveButton, ...modalStyles.saveButtonLoading} : modalStyles.saveButton}
                            >
                                {loading ? (
                                    <>
                                        <LoadingSpinner />
                                        Salvando...
                                    </>
                                ) : (
                                    <>
                                        <SaveIcon />
                                        Salvar Alterações
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

// Estilos atualizados
const modalStyles = {
    backdrop: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
        padding: '20px',
    },
    modal: {
        backgroundColor: 'white',
        borderRadius: '12px',
        width: '100%',
        maxWidth: '480px',
        maxHeight: '90vh',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        display: 'flex',
        flexDirection: 'column',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        padding: '24px 30px 20px',
        borderBottom: '1px solid #e1e5e9',
        backgroundColor: '#f8f9fa',
    },
    titleSection: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        flex: 1,
    },
    title: {
        margin: 0,
        fontSize: '20px',
        fontWeight: '600',
        color: '#1a1a1a',
        lineHeight: '1.3',
    },
    subtitle: {
        margin: '4px 0 0 0',
        fontSize: '14px',
        color: '#666',
        fontWeight: '400',
    },
    closeButton: {
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        padding: '8px',
        borderRadius: '6px',
        color: '#666',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease',
        flexShrink: 0,
    },
    form: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '30px',
        overflowY: 'auto',
    },
    formGroup: {
        marginBottom: '20px',
    },
    label: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#333',
        marginBottom: '8px',
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #e1e5e9',
        borderRadius: '8px',
        fontSize: '14px',
        transition: 'all 0.2s ease',
        backgroundColor: 'white',
        boxSizing: 'border-box',
    },
    helperText: {
        fontSize: '12px',
        color: '#666',
        marginTop: '6px',
        fontStyle: 'italic',
    },
    checkboxGroup: {
        margin: '25px 0',
        padding: '20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '8px',
        border: '1px solid #e1e5e9',
    },
    checkboxLabel: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '12px',
        cursor: 'pointer',
        margin: 0,
    },
    checkbox: {
        display: 'none',
    },
    checkboxCustom: {
        width: '20px',
        height: '20px',
        border: '2px solid #d1d5db',
        borderRadius: '4px',
        backgroundColor: 'white',
        transition: 'all 0.2s ease',
        flexShrink: 0,
        marginTop: '2px',
        position: 'relative',
    },
    checkboxText: {
        flex: 1,
    },
    checkboxTitle: {
        fontSize: '14px',
        fontWeight: '500',
        color: '#333',
        marginBottom: '4px',
    },
    checkboxDescription: {
        fontSize: '12px',
        color: '#666',
        lineHeight: '1.4',
    },
    footer: {
        marginTop: 'auto',
        paddingTop: '20px',
        borderTop: '1px solid #e1e5e9',
    },
    requiredNote: {
        fontSize: '12px',
        color: '#666',
        marginBottom: '20px',
        textAlign: 'center',
    },
    buttonGroup: {
        display: 'flex',
        gap: '12px',
    },
    cancelButton: {
        flex: 1,
        padding: '12px 24px',
        backgroundColor: 'transparent',
        color: '#666',
        border: '1px solid #d1d5db',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
    },
    saveButton: {
        flex: 1,
        padding: '12px 24px',
        backgroundColor: '#007acc',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'all 0.2s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
    },
    saveButtonLoading: {
        opacity: 0.7,
        cursor: 'not-allowed',
    },
    error: {
        backgroundColor: '#fee',
        color: '#c33',
        padding: '12px 20px',
        margin: '0 30px 20px',
        borderRadius: '8px',
        fontSize: '14px',
        border: '1px solid #fdd',
        textAlign: 'center',
    },
};

// Adicionando animação do spinner e estilos para checkbox
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

// Adicionando interatividade
const addFormInteractivity = () => {
    // Efeitos para inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            if (input.type !== 'checkbox') {
                input.style.borderColor = '#007acc';
                input.style.boxShadow = '0 0 0 3px rgba(0, 122, 204, 0.1)';
            }
        });
        
        input.addEventListener('blur', () => {
            if (input.type !== 'checkbox') {
                input.style.borderColor = '#e1e5e9';
                input.style.boxShadow = 'none';
            }
        });
    });

    // Efeitos para botões
    const closeBtn = document.querySelector('button[style*="closeButton"]');
    const cancelBtn = document.querySelector('button[style*="cancelButton"]');
    const saveBtn = document.querySelector('button[style*="saveButton"]');

    if (closeBtn) {
        closeBtn.addEventListener('mouseenter', () => {
            closeBtn.style.backgroundColor = '#f1f5f9';
            closeBtn.style.color = '#333';
        });
        closeBtn.addEventListener('mouseleave', () => {
            closeBtn.style.backgroundColor = '';
            closeBtn.style.color = '#666';
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('mouseenter', () => {
            cancelBtn.style.backgroundColor = '#f3f4f6';
            cancelBtn.style.borderColor = '#9ca3af';
        });
        cancelBtn.addEventListener('mouseleave', () => {
            cancelBtn.style.backgroundColor = 'transparent';
            cancelBtn.style.borderColor = '#d1d5db';
        });
    }

    if (saveBtn && !saveBtn.disabled) {
        saveBtn.addEventListener('mouseenter', () => {
            saveBtn.style.backgroundColor = '#005a9e';
            saveBtn.style.transform = 'translateY(-1px)';
        });
        saveBtn.addEventListener('mouseleave', () => {
            saveBtn.style.backgroundColor = '#007acc';
            saveBtn.style.transform = 'translateY(0)';
        });
    }

    // Checkbox customizado
    const checkbox = document.querySelector('input[type="checkbox"]');
    const checkboxCustom = document.querySelector('[style*="checkboxCustom"]');
    
    if (checkbox && checkboxCustom) {
        // Atualizar estado inicial
        if (checkbox.checked) {
            checkboxCustom.style.backgroundColor = '#007acc';
            checkboxCustom.style.borderColor = '#007acc';
            checkboxCustom.innerHTML = '✓';
            checkboxCustom.style.color = 'white';
            checkboxCustom.style.display = 'flex';
            checkboxCustom.style.alignItems = 'center';
            checkboxCustom.style.justifyContent = 'center';
            checkboxCustom.style.fontSize = '12px';
            checkboxCustom.style.fontWeight = 'bold';
        }

        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                checkboxCustom.style.backgroundColor = '#007acc';
                checkboxCustom.style.borderColor = '#007acc';
                checkboxCustom.innerHTML = '✓';
                checkboxCustom.style.color = 'white';
                checkboxCustom.style.display = 'flex';
                checkboxCustom.style.alignItems = 'center';
                checkboxCustom.style.justifyContent = 'center';
                checkboxCustom.style.fontSize = '12px';
                checkboxCustom.style.fontWeight = 'bold';
            } else {
                checkboxCustom.style.backgroundColor = 'white';
                checkboxCustom.style.borderColor = '#d1d5db';
                checkboxCustom.innerHTML = '';
            }
        });
    }
};

setTimeout(addFormInteractivity, 100);

export default UserForm;