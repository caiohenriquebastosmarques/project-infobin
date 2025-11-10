import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// Componentes de ícones SVG
const LocationIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" 
      fill={active ? "#007acc" : "#888"}
    />
  </svg>
);

const UsersIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M16 4c0-1.11.89-2 2-2s2 .89 2 2-.89 2-2 2-2-.89-2-2zm4 18v-6h2.5l-2.54-7.63A3.02 3.02 0 0016.95 6h-2.66c-.88 0-1.68.5-2.08 1.29L9 12.66V22h3v-6h2v6h3zm-4.33-14.67l1.09 3.27h-2.18l1.09-3.27zM4 11c0-1.66 1.34-3 3-3s3 1.34 3 3v7H4v-7zm3-1c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" 
      fill={active ? "#007acc" : "#888"}
    />
  </svg>
);

const ReviewsIcon = ({ active }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" 
      fill={active ? "#007acc" : "#888"}
    />
  </svg>
);

const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z" 
      fill="#ccc"
    />
  </svg>
);

const DashboardIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path 
      d="M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z" 
      fill="#fff"
    />
  </svg>
);

const AdminNav = ({ handleLogout }) => {
    const location = useLocation();
    const isActive = (path) => location.pathname === path;

    return (
        <nav style={styles.nav}>
            <div style={styles.header}>
                <div style={styles.logoContainer}>
                    <img 
                        src="https://cdn-icons-png.flaticon.com/128/5253/5253221.png" 
                        alt="Admin Logo" 
                        style={styles.logo}
                    />
                    <div style={styles.brandText}>
                        <h3 style={styles.brandName}>Admin System</h3>
                        <p style={styles.brandSubtitle}>Dashboard</p>
                    </div>
                </div>
            </div>
            
            <div style={styles.navSection}>
                <p style={styles.sectionTitle}>MENU PRINCIPAL</p>
                <ul style={styles.ul}>
                    <li style={styles.li}>
                        <Link 
                            to="/admin/locais" 
                            style={{ 
                                ...styles.link, 
                                ...(isActive('/admin/locais') ? styles.activeLink : {}) 
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive('/admin/locais')) {
                                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                                    e.target.style.color = '#fff';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive('/admin/locais')) {
                                    e.target.style.backgroundColor = '';
                                    e.target.style.color = '#ccc';
                                }
                            }}
                        >
                            <div style={styles.iconWrapper}>
                                <LocationIcon active={isActive('/admin/locais')} />
                            </div>
                            <span style={styles.linkText}>Locais</span>
                            {isActive('/admin/locais') && <div style={styles.activeIndicator}></div>}
                        </Link>
                    </li>
                    <li style={styles.li}>
                        <Link 
                            to="/admin/usuarios" 
                            style={{ 
                                ...styles.link, 
                                ...(isActive('/admin/usuarios') ? styles.activeLink : {}) 
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive('/admin/usuarios')) {
                                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                                    e.target.style.color = '#fff';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive('/admin/usuarios')) {
                                    e.target.style.backgroundColor = '';
                                    e.target.style.color = '#ccc';
                                }
                            }}
                        >
                            <div style={styles.iconWrapper}>
                                <UsersIcon active={isActive('/admin/usuarios')} />
                            </div>
                            <span style={styles.linkText}>Usuários</span>
                            {isActive('/admin/usuarios') && <div style={styles.activeIndicator}></div>}
                        </Link>
                    </li>
                    <li style={styles.li}>
                        <Link 
                            to="/admin/avaliacoes" 
                            style={{ 
                                ...styles.link, 
                                ...(isActive('/admin/avaliacoes') ? styles.activeLink : {}) 
                            }}
                            onMouseEnter={(e) => {
                                if (!isActive('/admin/avaliacoes')) {
                                    e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                                    e.target.style.color = '#fff';
                                }
                            }}
                            onMouseLeave={(e) => {
                                if (!isActive('/admin/avaliacoes')) {
                                    e.target.style.backgroundColor = '';
                                    e.target.style.color = '#ccc';
                                }
                            }}
                        >
                            <div style={styles.iconWrapper}>
                                <ReviewsIcon active={isActive('/admin/avaliacoes')} />
                            </div>
                            <span style={styles.linkText}>Avaliações</span>
                            {isActive('/admin/avaliacoes') && <div style={styles.activeIndicator}></div>}
                        </Link>
                    </li>
                </ul>
            </div>

            <div style={styles.footer}>
                <button 
                    onClick={handleLogout} 
                    style={styles.logoutButton}
                    onMouseEnter={(e) => {
                        e.target.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                        e.target.style.color = '#fff';
                        e.target.style.borderColor = '#666';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = 'transparent';
                        e.target.style.color = '#ccc';
                        e.target.style.borderColor = '#444';
                    }}
                >
                    <div style={styles.logoutIcon}>
                        <LogoutIcon />
                    </div>
                    <span style={styles.logoutText}>Sair do Sistema</span>
                </button>
            </div>
        </nav>
    );
};

// Estilos atualizados
const styles = {
    nav: {
        width: '200px',
        backgroundColor: '#0f0f0f',
        background: 'linear-gradient(180deg, #0f0f0f 0%, #1a1a1a 100%)',
        color: 'white',
        padding: '0',
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        position: 'fixed',
        left: 0,
        top: 0,
        boxShadow: '4px 0 20px rgba(0, 0, 0, 0.3)',
        zIndex: 1000,
        borderRight: '1px solid #2a2a2a',
    },
    header: {
        padding: '30px 25px 25px',
        borderBottom: '1px solid #2a2a2a',
        background: 'rgba(255, 255, 255, 0.02)',
    },
    logoContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
    },
    logo: {
        width: '42px',
        height: '42px',
        filter: 'invert(1)',
        borderRadius: '10px',
        padding: '8px',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
    },
    brandText: {
        display: 'flex',
        flexDirection: 'column',
    },
    brandName: {
        margin: '0',
        fontSize: '18px',
        fontWeight: '700',
        color: '#fff',
        letterSpacing: '-0.5px',
    },
    brandSubtitle: {
        margin: '4px 0 0 0',
        fontSize: '12px',
        color: '#888',
        fontWeight: '400',
        letterSpacing: '0.5px',
    },
    navSection: {
        flex: 1,
        padding: '25px 0',
    },
    sectionTitle: {
        fontSize: '11px',
        color: '#666',
        fontWeight: '600',
        letterSpacing: '1px',
        textTransform: 'uppercase',
        margin: '0 25px 15px 25px',
    },
    ul: {
        listStyle: 'none',
        padding: '0',
        margin: '0',
    },
    li: {
        margin: '0',
        position: 'relative',
    },
    link: {
        display: 'flex',
        alignItems: 'center',
        padding: '14px 25px',
        color: '#ccc',
        textDecoration: 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        borderLeft: '4px solid transparent',
        fontSize: '14px',
        fontWeight: '500',
    },
    activeLink: {
        backgroundColor: 'rgba(0, 122, 204, 0.15)',
        color: '#fff',
        borderLeft: '4px solid #007acc',
    },
    iconWrapper: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '24px',
        height: '24px',
        marginRight: '15px',
        transition: 'transform 0.2s ease',
    },
    linkText: {
        fontSize: '14px',
        fontWeight: '500',
        flex: 1,
        letterSpacing: '0.3px',
    },
    activeIndicator: {
        position: 'absolute',
        right: '20px',
        top: '50%',
        transform: 'translateY(-50%)',
        width: '6px',
        height: '6px',
        backgroundColor: '#007acc',
        borderRadius: '50%',
        boxShadow: '0 0 8px rgba(0, 122, 204, 0.5)',
    },
    footer: {
        padding: '20px 25px',
        borderTop: '1px solid #2a2a2a',
        background: 'rgba(255, 255, 255, 0.02)',
    },
    logoutButton: {
        display: 'flex',
        alignItems: 'center',
        padding: '12px 16px',
        backgroundColor: 'transparent',
        color: '#ccc',
        border: '1px solid #444',
        borderRadius: '8px',
        width: '100%',
        cursor: 'pointer',
        fontSize: '14px',
        fontWeight: '500',
        transition: 'all 0.3s ease',
    },
    logoutIcon: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: '12px',
        opacity: 0.8,
    },
    logoutText: {
        flex: 1,
        textAlign: 'left',
        fontSize: '14px',
        fontWeight: '500',
    },
};

export default AdminNav;