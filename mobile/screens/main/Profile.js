import React, { useState, useEffect, useContext } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TextInput, 
    Alert, 
    ActivityIndicator,
    ScrollView,
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import api from '../../config/api';
import { AuthContext } from '../../context/AuthContext';

// Cores da paleta minimalista
const COLORS = {
    primary: '#000000',
    secondary: '#666666',
    tertiary: '#999999',
    background: '#FFFFFF',
    surface: '#F8F8F8',
    border: '#E5E5E5',
    accent: '#1A1A1A',
    textPrimary: '#1A1A1A',
    textSecondary: '#666666',
    textTertiary: '#999999',
    error: '#D32F2F', // Vermelho para logout/erro
};

export default function ProfileScreen() {
    const { logout, userName } = useContext(AuthContext);
    const [loading, setLoading] = useState(true);
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [focusedInput, setFocusedInput] = useState(null);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            // Simulação de chamada de API, usando um nome de usuário padrão se não houver
            const mockResponse = { data: { nome: userName || 'Usuário Padrão', email: 'usuario@exemplo.com' } };
            const response = await api.get('/perfil').catch(() => mockResponse); 
            
            setNome(response.data.nome);
            setEmail(response.data.email);
            setLoading(false);
        } catch (e) {
            Alert.alert('Erro', 'Falha ao carregar perfil.');
            setLoading(false);
        }
    };

    const handleUpdateProfile = async () => {
        if (!nome || !email) {
            Alert.alert('Campos Obrigatórios', 'Nome e email são obrigatórios.');
            return;
        }

        setIsUpdating(true);
        try {
            await api.put('/perfil', { nome, email, senha: senha || undefined });
            Alert.alert('Sucesso', 'Perfil atualizado com sucesso!');
            setSenha('');
        } catch (e) {
            const errorMessage = e.response?.data?.message || 'Falha ao atualizar perfil.';
            Alert.alert('Erro', errorMessage);
        } finally {
            setIsUpdating(false);
        }
    };

    // --- FUNÇÃO DE LOGOUT MANTIDA ORIGINALMENTE (IMEDIATA) ---
    const handleLogout = () => {
        logout();
    };
    // --------------------------------------------------------

    const handleInputFocus = (inputName) => {
        setFocusedInput(inputName);
    };

    const handleInputBlur = () => {
        setFocusedInput(null);
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Carregando perfil...</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
        >
            <ScrollView 
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header do Perfil */}
                <View style={styles.header}>
                    <View style={styles.avatar}>
                        <MaterialCommunityIcons name="account" size={36} color={COLORS.textPrimary} />
                    </View>
                    <Text style={styles.userName}>{nome || userName}</Text>
                    <Text style={styles.userEmail}>{email}</Text>
                </View>

                {/* Formulário de Edição */}
                <View style={styles.formSection}>
                    <Text style={styles.sectionTitle}>Informações Pessoais</Text>
                    
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Nome completo</Text>
                        <TextInput
                            style={[
                                styles.input,
                                focusedInput === 'nome' && styles.inputFocused
                            ]}
                            placeholder="Seu nome completo"
                            placeholderTextColor={COLORS.textTertiary}
                            value={nome}
                            onChangeText={setNome}
                            onFocus={() => handleInputFocus('nome')}
                            onBlur={handleInputBlur}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Email</Text>
                        <TextInput
                            style={[
                                styles.input,
                                focusedInput === 'email' && styles.inputFocused
                            ]}
                            placeholder="seu@email.com"
                            placeholderTextColor={COLORS.textTertiary}
                            keyboardType="email-address"
                            autoCapitalize="none"
                            value={email}
                            onChangeText={setEmail}
                            onFocus={() => handleInputFocus('email')}
                            onBlur={handleInputBlur}
                        />
                    </View>

                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Nova senha</Text>
                        <TextInput
                            style={[
                                styles.input,
                                focusedInput === 'senha' && styles.inputFocused
                            ]}
                            placeholder="Deixe vazio para manter a atual"
                            placeholderTextColor={COLORS.textTertiary}
                            secureTextEntry
                            value={senha}
                            onChangeText={setSenha}
                            onFocus={() => handleInputFocus('senha')}
                            onBlur={handleInputBlur}
                        />
                        <Text style={styles.passwordHint}>
                           
                        </Text>
                    </View>

                    <TouchableOpacity 
                        style={[
                            styles.updateButton,
                            isUpdating && styles.updateButtonDisabled
                        ]}
                        onPress={handleUpdateProfile}
                        disabled={isUpdating}
                        activeOpacity={0.9}
                    >
                        {isUpdating ? (
                            <ActivityIndicator size="small" color="#FFFFFF" />
                        ) : (
                            <>
                                <MaterialCommunityIcons name="check" size={20} color="#FFFFFF" />
                                <Text style={styles.updateButtonText}>Atualizar Perfil</Text>
                            </>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Botão de Logout */}
                <TouchableOpacity 
                    style={styles.logoutButton}
                    onPress={handleLogout}
                    activeOpacity={0.8}
                >
                    <MaterialCommunityIcons name="logout" size={20} color={COLORS.error} />
                    <Text style={styles.logoutText}>Sair da Conta</Text>
                </TouchableOpacity>

            </ScrollView>
        </KeyboardAvoidingView>
    );
}

// --- ESTILOS MINIMALISTAS COM FONTES MÍNIMAS DE 18PX ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background, 
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingVertical: 24, 
        paddingBottom: 40, 
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    loadingText: {
        marginTop: 10,
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textSecondary, 
        fontWeight: '300',
    },
    header: {
        alignItems: 'center',
        marginBottom: 30, 
        paddingTop: 10,
    },
    avatar: {
        width: 70, 
        height: 70, 
        borderRadius: 35, 
        backgroundColor: COLORS.surface, 
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1, 
        borderColor: COLORS.border, 
        marginBottom: 16, 
    },
    userName: {
        // MAIOR QUE 18 (24)
        fontSize: 26, 
        fontWeight: '500', 
        color: COLORS.textPrimary, 
        marginBottom: 4,
    },
    userEmail: {
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textTertiary, 
        fontWeight: '300', 
    },
    formSection: {
        marginBottom: 32, 
    },
    sectionTitle: {
        // MAIOR QUE 18 (20)
        fontSize: 20, 
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: 18, 
        letterSpacing: 0.2,
    },
    inputContainer: {
        marginBottom: 20, // Aumentado para acomodar o texto maior
    },
    label: {
        // MINIMO 18
        fontSize: 18, 
        fontWeight: '500',
        color: COLORS.textSecondary, 
        marginBottom: 8, 
        letterSpacing: 0.2,
    },
    input: {
        backgroundColor: COLORS.surface, 
        borderWidth: 1, 
        borderColor: COLORS.border, 
        borderRadius: 8, 
        paddingHorizontal: 16,
        paddingVertical: 14, // Aumentado
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textPrimary, 
        fontWeight: '400',
        shadowColor: 'transparent', 
        elevation: 0,
    },
    inputFocused: {
        borderColor: COLORS.accent, 
        backgroundColor: COLORS.background, 
        borderWidth: 1.5,
    },
    passwordHint: {
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textTertiary, 
        marginTop: 6, 
        marginLeft: 4,
        fontWeight: '300',
        lineHeight: 22,
    },
    updateButton: {
        backgroundColor: COLORS.primary, 
        borderRadius: 8, 
        paddingVertical: 16, // Aumentado
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 10, 
        shadowColor: 'rgba(0,0,0,0.1)',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 1,
        shadowRadius: 4,
        elevation: 2, 
    },
    updateButtonDisabled: {
        opacity: 0.6,
    },
    updateButtonText: {
        // MINIMO 18
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        marginLeft: 8, 
        letterSpacing: 0.5,
    },
    // Estilos para o botão de Logout
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.surface, 
        borderRadius: 8, 
        padding: 16, // Aumentado
        borderWidth: 1,
        borderColor: COLORS.border, 
        shadowColor: 'transparent',
        elevation: 0,
        marginTop: 16, 
    },
    logoutText: {
        // MINIMO 18
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.error, 
        marginLeft: 8, 
        letterSpacing: 0.3,
    },
});