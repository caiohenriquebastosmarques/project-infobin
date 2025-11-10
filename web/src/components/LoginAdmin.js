import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:3000/api/admin'; 

const LoginAdmin = () => {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await axios.post(`${API_URL}/login`, {
                email,
                senha
            });

            const { token } = response.data;

            localStorage.setItem('adminToken', token);
            
            // Redireciona para o dashboard principal
            navigate('/admin/locais'); 
            
        } catch (err) {
            console.error('Erro de login:', err.response || err);
            setError(err.response?.data?.message || 'Email ou senha incorretos.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.leftPanel}>
                <div style={styles.logoContainer}>
                    <img 
                        src="https://cdn-icons-png.flaticon.com/128/5253/5253221.png" 
                        alt="Logo" 
                        style={styles.logo}
                    />
                    <h1 style={styles.brandName}>infobin</h1>
                    <p style={styles.tagline}>Gestão e Controle Centralizado</p>
                </div>
            </div>
            
            <div style={styles.rightPanel}>
                <div style={styles.formContainer}>
                    <form onSubmit={handleSubmit} style={styles.form}>
                        <h2 style={styles.title}>Acesso Administrativo</h2>
                        <p style={styles.subtitle}>Entre com suas credenciais</p>
                        
                        {error && <div style={styles.error}>{error}</div>}
                        
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                style={styles.input}
                                placeholder="seu@email.com"
                            />
                        </div>
                        
                        <div style={styles.formGroup}>
                            <label style={styles.label}>Senha</label>
                            <input
                                type="password"
                                value={senha}
                                onChange={(e) => setSenha(e.target.value)}
                                required
                                style={styles.input}
                                placeholder="••••••••"
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            disabled={loading} 
                            style={loading ? {...styles.button, ...styles.buttonLoading} : styles.button}
                        >
                            {loading ? (
                                <>
                                    <span style={styles.spinner}></span>
                                    Entrando...
                                </>
                            ) : 'Entrar'}
                        </button>
                        
                        <div style={styles.footer}>
                            <p style={styles.footerText}>
                                Problemas para acessar? <a href="#" style={styles.link}>Contate o suporte</a>
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

// Estilos atualizados
const styles = {
    container: {
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: '#ffffff',
        fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    },
    leftPanel: {
        flex: 1,
        backgroundColor: '#000000',
        color: 'white',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
    },
    rightPanel: {
        flex: 1,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fafafa',
    },
    logoContainer: {
        textAlign: 'center',
        zIndex: 2,
    },
    logo: {
        width: '80px',
        height: '80px',
        marginBottom: '20px',
        filter: 'invert(1)',
    },
    brandName: {
        fontSize: '28px',
        fontWeight: '700',
        margin: '0 0 10px 0',
        letterSpacing: '-0.5px',
    },
    tagline: {
        fontSize: '16px',
        opacity: 0.7,
        margin: 0,
        fontWeight: '400',
    },
    formContainer: {
        width: '380px',
        padding: '0 20px',
    },
    form: {
        backgroundColor: 'white',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.05)',
        border: '1px solid #eaeaea',
    },
    title: {
        fontSize: '24px',
        fontWeight: '600',
        margin: '0 0 8px 0',
        color: '#000',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: '14px',
        color: '#666',
        margin: '0 0 30px 0',
        textAlign: 'center',
    },
    formGroup: {
        marginBottom: '20px',
    },
    label: {
        display: 'block',
        marginBottom: '8px',
        fontSize: '14px',
        fontWeight: '500',
        color: '#333',
    },
    input: {
        width: '100%',
        padding: '12px 16px',
        border: '1px solid #e1e1e1',
        borderRadius: '8px',
        fontSize: '15px',
        transition: 'all 0.2s ease',
        boxSizing: 'border-box',
        backgroundColor: '#fafafa',
    },
    inputFocus: {
        borderColor: '#000',
        backgroundColor: 'white',
        boxShadow: '0 0 0 3px rgba(0, 0, 0, 0.05)',
    },
    button: {
        width: '100%',
        padding: '12px 16px',
        backgroundColor: '#000',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: '500',
        cursor: 'pointer',
        transition: 'all 0.2s ease',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: '10px',
    },
    buttonLoading: {
        opacity: 0.7,
        cursor: 'not-allowed',
    },
    spinner: {
        width: '16px',
        height: '16px',
        border: '2px solid rgba(255, 255, 255, 0.3)',
        borderTop: '2px solid white',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
        marginRight: '8px',
    },
    error: {
        backgroundColor: '#fee',
        color: '#c33',
        padding: '12px 16px',
        borderRadius: '8px',
        marginBottom: '20px',
        fontSize: '14px',
        border: '1px solid #fdd',
    },
    footer: {
        marginTop: '30px',
        textAlign: 'center',
    },
    footerText: {
        fontSize: '13px',
        color: '#666',
        margin: 0,
    },
    link: {
        color: '#000',
        textDecoration: 'none',
        fontWeight: '500',
    },
};

// Adicionando estilos CSS para animação
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

// Adicionando interatividade aos inputs
const addInputInteractivity = () => {
    // Esta função seria executada após o componente ser montado
    // para adicionar interatividade aos inputs
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.style.borderColor = '#000';
            input.style.backgroundColor = 'white';
            input.style.boxShadow = '0 0 0 3px rgba(0, 0, 0, 0.05)';
        });
        
        input.addEventListener('blur', () => {
            input.style.borderColor = '#e1e1e1';
            input.style.backgroundColor = '#fafafa';
            input.style.boxShadow = 'none';
        });
    });
};

// Simulando a execução após o componente ser montado
setTimeout(addInputInteractivity, 100);

export default LoginAdmin;