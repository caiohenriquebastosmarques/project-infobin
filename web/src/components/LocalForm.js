import React, { useState, useEffect } from 'react';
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

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" fill="currentColor"/>
  </svg>
);

const InfoIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" fill="currentColor"/>
  </svg>
);

const LoadingSpinner = () => (
  <div style={{display: 'inline-block', width: '16px', height: '16px', border: '2px solid transparent', borderTop: '2px solid currentColor', borderRadius: '50%', animation: 'spin 1s linear infinite', marginRight: '8px'}}></div>
);

const initialState = {
  nome: '', telefone: '', descricao: '', latitude: '', longitude: '', funcionamento: '',
  rua: '', numero: '', bairro: '', cidade: '', estado: '', pais: '', cep: '', complemento: ''
};

const LocalForm = ({ local, onClose, onSubmit }) => {
  const api = createAuthClient(); 
  
  const [formData, setFormData] = useState(local || initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('basic');

  const isEditing = !!local; 

  useEffect(() => {
    setFormData(local || initialState);
  }, [local]); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    const endpoint = isEditing ? `/locais/${local.id_local}` : '/locais';
    const method = isEditing ? api.put : api.post;

    try {
      await method(endpoint, formData);
      alert(`Local ${isEditing ? 'atualizado' : 'adicionado'} com sucesso!`);
      onSubmit(); 
    } catch (err) {
      console.error('Erro ao submeter local:', err.response || err);
      setError(err.response?.data?.message || `Erro ao ${isEditing ? 'editar' : 'adicionar'} local. Verifique os dados.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={modalStyles.backdrop}>
      <div style={modalStyles.modal}>
        <div style={modalStyles.header}>
          <div style={modalStyles.titleSection}>
            <LocationIcon />
            <h2 style={modalStyles.title}>
              {isEditing ? `Editar: ${formData.nome}` : 'Novo Local'}
            </h2>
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

        <div style={modalStyles.tabs}>
          <button 
            style={{
              ...modalStyles.tab,
              ...(activeSection === 'basic' ? modalStyles.tabActive : {})
            }}
            onClick={() => setActiveSection('basic')}
          >
            <InfoIcon />
            Informações Básicas
          </button>
          <button 
            style={{
              ...modalStyles.tab,
              ...(activeSection === 'location' ? modalStyles.tabActive : {})
            }}
            onClick={() => setActiveSection('location')}
          >
            <LocationIcon />
            Localização
          </button>
        </div>

        <form onSubmit={handleSubmit} style={modalStyles.form}>
          {activeSection === 'basic' && (
            <div style={modalStyles.section}>
              <h3 style={modalStyles.sectionTitle}>Informações do Local</h3>
              <div style={modalStyles.grid}>
                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Nome do Local *</label>
                  <input 
                    name="nome" 
                    value={formData.nome} 
                    onChange={handleChange} 
                    placeholder="Digite o nome do local"
                    required 
                    style={modalStyles.input}
                  />
                </div>
                
                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Telefone</label>
                  <input 
                    name="telefone" 
                    value={formData.telefone} 
                    onChange={handleChange} 
                    placeholder="(00) 00000-0000"
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Horário de Funcionamento</label>
                  <input 
                    name="funcionamento" 
                    value={formData.funcionamento} 
                    onChange={handleChange} 
                    placeholder="Ex: Segunda a Sexta, 08:00-18:00"
                    style={modalStyles.input}
                  />
                </div>

                <div style={{...modalStyles.formGroup, gridColumn: '1 / -1'}}>
                  <label style={modalStyles.label}>Descrição *</label>
                  <textarea 
                    name="descricao" 
                    value={formData.descricao} 
                    onChange={handleChange} 
                    placeholder="Descreva o local, serviços oferecidos, etc."
                    required 
                    style={modalStyles.textarea}
                    rows="4"
                  />
                </div>
              </div>
            </div>
          )}

          {activeSection === 'location' && (
            <div style={modalStyles.section}>
              <h3 style={modalStyles.sectionTitle}>Localização e Endereço</h3>
              <div style={modalStyles.grid}>
                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Latitude *</label>
                  <input 
                    name="latitude" 
                    value={formData.latitude} 
                    onChange={handleChange} 
                    placeholder="Ex: -23.5505"
                    type="number" 
                    step="any" 
                    required 
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Longitude *</label>
                  <input 
                    name="longitude" 
                    value={formData.longitude} 
                    onChange={handleChange} 
                    placeholder="Ex: -46.6333"
                    type="number" 
                    step="any" 
                    required 
                    style={modalStyles.input}
                  />
                </div>

                <div style={{...modalStyles.formGroup, gridColumn: '1 / -1'}}>
                  <label style={modalStyles.label}>Rua *</label>
                  <input 
                    name="rua" 
                    value={formData.rua} 
                    onChange={handleChange} 
                    placeholder="Nome da rua"
                    required 
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Número</label>
                  <input 
                    name="numero" 
                    value={formData.numero} 
                    onChange={handleChange} 
                    placeholder="Número"
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>CEP</label>
                  <input 
                    name="cep" 
                    value={formData.cep} 
                    onChange={handleChange} 
                    placeholder="00000-000"
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Bairro</label>
                  <input 
                    name="bairro" 
                    value={formData.bairro} 
                    onChange={handleChange} 
                    placeholder="Bairro"
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Cidade *</label>
                  <input 
                    name="cidade" 
                    value={formData.cidade} 
                    onChange={handleChange} 
                    placeholder="Cidade"
                    required 
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>Estado *</label>
                  <input 
                    name="estado" 
                    value={formData.estado} 
                    onChange={handleChange} 
                    placeholder="Estado"
                    required 
                    style={modalStyles.input}
                  />
                </div>

                <div style={modalStyles.formGroup}>
                  <label style={modalStyles.label}>País *</label>
                  <input 
                    name="pais" 
                    value={formData.pais} 
                    onChange={handleChange} 
                    placeholder="País"
                    required 
                    style={modalStyles.input}
                  />
                </div>

                <div style={{...modalStyles.formGroup, gridColumn: '1 / -1'}}>
                  <label style={modalStyles.label}>Complemento</label>
                  <input 
                    name="complemento" 
                    value={formData.complemento} 
                    onChange={handleChange} 
                    placeholder="Complemento, apartamento, bloco, etc."
                    style={modalStyles.input}
                  />
                </div>
              </div>
            </div>
          )}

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
                    {isEditing ? 'Salvar Alterações' : 'Adicionar Local'}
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
    maxWidth: '700px',
    maxHeight: '90vh',
    overflow: 'hidden',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '24px 30px 20px',
    borderBottom: '1px solid #e1e5e9',
    backgroundColor: '#f8f9fa',
  },
  titleSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  title: {
    margin: 0,
    fontSize: '20px',
    fontWeight: '600',
    color: '#1a1a1a',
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
  },
  tabs: {
    display: 'flex',
    padding: '0 30px',
    borderBottom: '1px solid #e1e5e9',
    backgroundColor: '#f8f9fa',
  },
  tab: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '12px 20px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    color: '#666',
    borderBottom: '2px solid transparent',
    transition: 'all 0.2s ease',
  },
  tabActive: {
    color: '#007acc',
    borderBottomColor: '#007acc',
    backgroundColor: 'white',
  },
  form: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  section: {
    flex: 1,
    padding: '30px',
    overflowY: 'auto',
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#1a1a1a',
    margin: '0 0 20px 0',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#333',
    marginBottom: '6px',
  },
  input: {
    padding: '12px 16px',
    border: '1px solid #e1e5e9',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.2s ease',
    backgroundColor: 'white',
  },
  textarea: {
    padding: '12px 16px',
    border: '1px solid #e1e5e9',
    borderRadius: '8px',
    fontSize: '14px',
    transition: 'all 0.2s ease',
    backgroundColor: 'white',
    resize: 'vertical',
    minHeight: '100px',
    fontFamily: 'inherit',
  },
  footer: {
    padding: '20px 30px',
    borderTop: '1px solid #e1e5e9',
    backgroundColor: '#f8f9fa',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  requiredNote: {
    fontSize: '12px',
    color: '#666',
  },
  buttonGroup: {
    display: 'flex',
    gap: '12px',
  },
  cancelButton: {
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
const addFormInteractivity = () => {
  // Efeitos para inputs
  const inputs = document.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('focus', () => {
      input.style.borderColor = '#007acc';
      input.style.boxShadow = '0 0 0 3px rgba(0, 122, 204, 0.1)';
    });
    
    input.addEventListener('blur', () => {
      input.style.borderColor = '#e1e5e9';
      input.style.boxShadow = 'none';
    });
  });

  // Efeitos para botões
  const closeBtn = document.querySelector('button[style*="closeButton"]');
  const cancelBtn = document.querySelector('button[style*="cancelButton"]');
  const saveBtn = document.querySelector('button[style*="saveButton"]');
  const tabs = document.querySelectorAll('button[style*="tab"]');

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

  tabs.forEach(tab => {
    tab.addEventListener('mouseenter', () => {
      if (!tab.style.color.includes('007acc')) {
        tab.style.color = '#333';
        tab.style.backgroundColor = '#f1f5f9';
      }
    });
    tab.addEventListener('mouseleave', () => {
      if (!tab.style.color.includes('007acc')) {
        tab.style.color = '#666';
        tab.style.backgroundColor = '';
      }
    });
  });
};

setTimeout(addFormInteractivity, 100);

export default LocalForm;