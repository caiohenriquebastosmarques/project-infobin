// screens/auth/Login.js
import React, { useState, useContext } from 'react';
import { 
    View, 
    Text, 
    TextInput, 
    StyleSheet, 
    TouchableOpacity, 
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    Dimensions
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';

const { height } = Dimensions.get('window');

// Verifica se estamos no ambiente Web
const isWeb = Platform.OS === 'web';

// Cores da paleta minimalista (Preto e Branco/Cinza)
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
    link: '#1A1A1A', // Usando preto primário para links
};

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [focusedInput, setFocusedInput] = useState(null); 
    const { login } = useContext(AuthContext);

    const handleLogin = async () => {
        if (!email || !senha) {
            Alert.alert('Campos Obrigatórios', 'Por favor, preencha todos os campos.');
            return;
        }

        try {
            // A função login real deve ser implementada no AuthContext
            await login(email, senha);
        } catch (error) {
            // Usando erro genérico, pois a lógica de erro é definida no AuthContext
            Alert.alert('Erro no Login', error.message || 'Erro ao fazer login');
        }
    };

    const handleInputFocus = (inputName) => {
        setFocusedInput(inputName);
    };

    const handleInputBlur = () => {
        setFocusedInput(null);
    };

    // Estrutura de Conteúdo principal
    const Content = (
        <ScrollView 
            // Estilo otimizado para que a rolagem funcione no web e mobile
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled" 
        >
            {/* Header Básico */}
            <View style={styles.header}>
                <Text style={styles.title}>Login</Text>
                <Text style={styles.subtitle}>Acesse sua conta</Text>
            </View>

            {/* Formulário */}
            <View style={styles.form}>
                
                {/* Input Email */}
                <View style={styles.inputContainer}>
                    <Text style={styles.label}>Email</Text>
                    <TextInput
                        style={[
                            styles.input,
                            focusedInput === 'email' && styles.inputFocused 
                        ]}
                        placeholder="seu@email.com"
                        placeholderTextColor={COLORS.textTertiary} // Cor da paleta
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
                        placeholder="Sua senha"
                        placeholderTextColor={COLORS.textTertiary} // Cor da paleta
                        secureTextEntry
                        value={senha}
                        onChangeText={setSenha}
                        onFocus={() => handleInputFocus('senha')}
                        onBlur={handleInputBlur}
                    />
                </View>

                {/* Botão Entrar Básico */}
                <TouchableOpacity 
                    style={styles.loginButton}
                    onPress={handleLogin}
                    activeOpacity={0.8}
                >
                    <Text style={styles.loginButtonText}>Entrar</Text>
                </TouchableOpacity>
            </View>

            {/* Divisor Básico */}
            <View style={styles.dividerContainer}>
                <View style={styles.divider} />
                <Text style={styles.dividerText}>ou</Text>
                <View style={styles.divider} />
            </View>

            {/* Cadastro Básico */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>Não tem uma conta?</Text>
                <TouchableOpacity 
                    onPress={() => navigation.navigate('Register')}
                    activeOpacity={0.7}
                >
                    <Text style={styles.registerLink}>Cadastre-se</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );

    // Renderização Condicional
    if (isWeb) {
        // No Web, usamos apenas um View com a estilização de altura forçada
        return <View style={styles.containerWeb}>{Content}</View>;
    }

    // No Mobile (iOS/Android), usamos KeyboardAvoidingView
    return (
        <KeyboardAvoidingView 
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20} 
        >
            {Content}
        </KeyboardAvoidingView>
    );
}

// --- ESTILOS MINIMALISTAS COM FONTES MÍNIMAS DE 18PX ---
const styles = StyleSheet.create({
    // Estilo padrão para mobile (flex: 1)
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    // Estilo para Web (força altura total da viewport)
    containerWeb: {
        height: '100vh', 
        backgroundColor: COLORS.background,
    },
    // ESSENCIAL: flexGrow: 1 para o conteúdo poder se expandir e rolar
    scrollContent: {
        flexGrow: 1, 
        justifyContent: 'center', 
        paddingHorizontal: '8%',
        paddingVertical: 40,
        // Garante que o ScrollView tenha pelo menos o tamanho da tela
        minHeight: isWeb ? '100vh' : height, 
    },
    header: {
        alignItems: 'center',
        marginBottom: 40,
    },
    title: {
        // MAIOR QUE 18 (32)
        fontSize: 32, 
        fontWeight: '600',
        color: COLORS.textPrimary,
        marginBottom: 8, // Ajustado
    },
    subtitle: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textSecondary,
        fontWeight: '300',
    },
    form: {
        marginBottom: 30,
    },
    inputContainer: {
        marginBottom: 20, // Ajustado
    },
    label: {
        // MINIMO 18
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.textPrimary,
        marginBottom: 8, // Ajustado
    },
    input: {
        height: 55, // Aumentado
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 8,
        paddingHorizontal: 16, // Ajustado
        // MINIMO 18
        fontSize: 18, 
        color: COLORS.textPrimary,
        backgroundColor: COLORS.surface,
    },
    inputFocused: {
        borderColor: COLORS.accent, 
        backgroundColor: COLORS.background,
        borderWidth: 1.5,
    },
    loginButton: {
        backgroundColor: COLORS.primary, // Preto
        borderRadius: 8,
        paddingVertical: 16, // Ajustado
        alignItems: 'center',
        marginTop: 20, // Ajustado
    },
    loginButtonText: {
        // MINIMO 18
        fontSize: 18,
        fontWeight: '600',
        color: '#FFFFFF',
        letterSpacing: 0.5,
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.border, // Cinza claro
    },
    dividerText: {
        paddingHorizontal: 10,
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textTertiary,
        fontWeight: '300',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    footerText: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textSecondary,
        marginRight: 8, // Ajustado
        fontWeight: '300',
    },
    registerLink: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.link, 
        fontWeight: '500',
        textDecorationLine: 'underline',
    },
});