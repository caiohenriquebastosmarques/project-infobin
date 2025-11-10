// screens/auth/Register.js
import React, { useState } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    StyleSheet, 
    Alert, 
    TouchableOpacity,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
} from 'react-native';
import api from '../../config/api';

// Cores da paleta minimalista (Preto e Branco/Cinza) - IDÊNTICAS ao LoginScreen.js
const COLORS = {
    primary: '#000000',      // Preto
    secondary: '#666666',    // Cinza médio
    tertiary: '#999999',     // Cinza claro
    background: '#FFFFFF',   // Branco
    surface: '#F8F8F8',      // Fundo leve do input
    border: '#E5E5E5',       // Borda clara
    accent: '#1A1A1A',       // Preto (para foco e acentos)
    textPrimary: '#1A1A1A',
    textSecondary: '#666666',
    textTertiary: '#999999',
    link: '#1A1A1A',         // Preto para links
};

export default function RegisterScreen({ navigation }) {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [focusedInput, setFocusedInput] = useState(null);

    const handleRegister = async () => {
        if (!nome || !email || !senha) {
            Alert.alert('Campos Obrigatórios', 'Preencha todos os campos para se cadastrar.');
            return;
        }

        try {
            // >>>>>>> LINHA RESTAURADA PARA O CADASTRO REAL <<<<<<<
            await api.post('/cadastro', { nome, email, senha });
            
            Alert.alert('Sucesso', 'Cadastro realizado com sucesso! Faça login.');
            navigation.navigate('Login'); 
        } catch (e) {
            console.error('Erro no cadastro:', e.response ? e.response.data : e.message);
            Alert.alert('Erro', e.response?.data?.message || 'Erro ao cadastrar.');
        }
    };

    const goToLogin = () => {
        navigation.navigate('Login'); 
    };

    const handleInputFocus = (inputName) => {
        setFocusedInput(inputName);
    };

    const handleInputBlur = () => {
        setFocusedInput(null);
    };

    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView 
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
                keyboardShouldPersistTaps="handled"
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Criar conta</Text>
                    <Text style={styles.subtitle}>Preencha seus dados para começar</Text>
                </View>

                {/* Formulário */}
                <View style={styles.form}>
                    {/* Input Nome */}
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

                    {/* Input Email */}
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

                    {/* Input Senha */}
                    <View style={styles.inputContainer}>
                        <Text style={styles.label}>Senha</Text>
                        <TextInput
                            style={[
                                styles.input,
                                focusedInput === 'senha' && styles.inputFocused
                            ]}
                            placeholder="Crie uma senha segura"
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

                    {/* Botão Cadastrar */}
                    <TouchableOpacity 
                        style={styles.registerButton}
                        onPress={handleRegister}
                        activeOpacity={0.9}
                    >
                        <Text style={styles.registerButtonText}>Criar conta</Text>
                    </TouchableOpacity>
                </View>

                {/* Divisor */}
                <View style={styles.dividerContainer}>
                    <View style={styles.divider} />
                    <Text style={styles.dividerText}>ou</Text>
                    <View style={styles.divider} />
                </View>

                {/* Login */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>Já tem uma conta?</Text>
                    <TouchableOpacity 
                        onPress={goToLogin}
                        activeOpacity={0.7}
                    >
                        <Text style={styles.loginLink}>Fazer Login</Text>
                    </TouchableOpacity>
                </View>
                
               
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
        justifyContent: 'center',
        paddingHorizontal: '8%',
        paddingVertical: 40,
    },
    header: {
        alignItems: 'center',
        marginBottom: 48,
    },
    title: {
        // MAIOR QUE 18 (32)
        fontSize: 32,
        fontWeight: '600',
        color: COLORS.textPrimary,
        letterSpacing: 0,
        marginBottom: 8,
    },
    subtitle: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textSecondary,
        fontWeight: '300',
        textAlign: 'center',
    },
    form: {
        marginBottom: 32,
    },
    inputContainer: {
        marginBottom: 20,
    },
    label: {
        // MINIMO 18
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: 8,
        letterSpacing: 0,
    },
    input: {
        height: 55,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        paddingHorizontal: 16,
        paddingVertical: 16,
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textPrimary,
        backgroundColor: COLORS.surface,
        fontWeight: '400',
        elevation: 0,
    },
    inputFocused: {
        borderColor: COLORS.accent, // Preto
        backgroundColor: COLORS.background, // Branco
        borderWidth: 1.5,
        elevation: 0,
    },
    passwordHint: {
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textSecondary,
        marginTop: 8,
        marginLeft: 4,
        fontWeight: '300',
    },
    registerButton: {
        backgroundColor: COLORS.primary, // Preto
        borderRadius: 8,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 20,
        elevation: 0,
    },
    registerButtonText: {
        // MINIMO 18
        fontSize: 18, 
        fontWeight: '600',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 32,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.border,
    },
    dividerText: {
        paddingHorizontal: 16,
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textTertiary,
        fontWeight: '400',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 24,
    },
    footerText: {
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textSecondary,
        marginRight: 8,
        fontWeight: '300',
    },
    loginLink: {
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.link, // Preto
        fontWeight: '500',
        textDecorationLine: 'underline',
    },
    termsContainer: {
        alignItems: 'center',
        marginTop: 20,
    },
    termsText: {
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textSecondary,
        textAlign: 'center',
        lineHeight: 25,
        paddingHorizontal: 16,
        fontWeight: '300',
    },
    termsLink: {
        color: COLORS.link,
        fontWeight: '500',
        textDecorationLine: 'underline',
    },
});