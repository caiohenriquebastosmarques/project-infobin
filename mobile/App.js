// App.js
import 'react-native-gesture-handler';
import React, { useState, useEffect, useContext } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { 
    View, 
    Text, 
    StyleSheet, 
    Image, // Componente Image nativo do React Native
    Animated,
    Dimensions,
    Easing
} from 'react-native';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Telas
import LoginScreen from './screens/auth/Login';
import RegisterScreen from './screens/auth/Register';
import AppNavigator from './navigation/AppNavigator';

const Stack = createStackNavigator();
const { width, height } = Dimensions.get('window');

// URL da nova imagem (Ícone de 'Bin' - Lixeira)
const LOGO_URL = 'https://cdn-icons-png.flaticon.com/128/5253/5253221.png';

// Splash Screen Ultra Minimalista
function SplashScreen() {
    const [fadeAnim] = useState(new Animated.Value(0));
    const [scaleAnim] = useState(new Animated.Value(0.9));
    const [progressAnim] = useState(new Animated.Value(0));

    useEffect(() => {
        // Animação suave e única
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1200,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            }),
            Animated.timing(scaleAnim, {
                toValue: 1,
                duration: 1000,
                easing: Easing.out(Easing.cubic),
                useNativeDriver: true,
            })
        ]).start();

        // Progresso contínuo e suave
        Animated.timing(progressAnim, {
            toValue: 1,
            duration: 2800,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
        }).start();
    }, []);

    const progressWidth = progressAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <View style={styles.container}>
            {/* Conteúdo Centralizado */}
            <View style={styles.content}>
                
                {/* Logo com animação sutil - AGORA USANDO URL EXTERNA */}
                <Animated.View 
                    style={[
                        styles.logoContainer,
                        { 
                            opacity: fadeAnim,
                            transform: [{ scale: scaleAnim }] 
                        }
                    ]}
                >
                    <Image 
                        // MUDANÇA AQUI: Usando { uri: URL } em vez de require('./assets/logo.png')
                        source={{ uri: LOGO_URL }} 
                        style={styles.logo}
                        resizeMode="contain"
                    />
                </Animated.View>

                {/* Texto principal */}
                <Animated.View 
                    style={[
                        styles.textContainer,
                        { opacity: fadeAnim }
                    ]}
                >
                    <Text style={styles.appName}>infobin</Text>
                    <Text style={styles.appSubtitle}>Sustentabilidade</Text>
                </Animated.View>

                {/* Barra de progresso minimalista */}
                <View style={styles.progressContainer}>
                    <Animated.View 
                        style={[
                            styles.progressBar,
                            { width: progressWidth }
                        ]} 
                    />
                </View>
            </View>

            {/* Footer discreto */}
            <View style={styles.footer}>
                <Text style={styles.footerText}>© 2025 Infobin</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    logoContainer: {
        marginBottom: 32,
        alignItems: 'center',
    },
    // O estilo 'logo' é mantido para controlar as dimensões da imagem remota
    logo: {
        // Reduzido para melhor se adequar a um ícone 128x128
        width: width * 0.30, 
        height: width * 0.30,
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: 48,
    },
    appName: {
        fontSize: 45,
        fontWeight: '300',
        color: '#1a1a1a',
        letterSpacing: 1,
        marginBottom: 4,
    },
    appSubtitle: {
        fontSize: 14,
        color: '#666',
        fontWeight: '300',
        letterSpacing: 2,
        textTransform: 'uppercase',
    },
    progressContainer: {
        width: '100%',
        maxWidth: 200,
        height: 1,
        backgroundColor: 'rgba(0,0,0,0.08)',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#1a1a1a',
    },
    footer: {
        position: 'absolute',
        bottom: 32,
        left: 0,
        right: 0,
        alignItems: 'center',
    },
    footerText: {
        fontSize: 12,
        color: '#999',
        fontWeight: '300',
    },
});

// Lógica de Navegação Clean
const RootNavigator = () => {
    const { userToken, isLoading } = useContext(AuthContext);
    const [showSplash, setShowSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setShowSplash(false);
        }, 6000);

        return () => clearTimeout(timer);
    }, []);

    if (isLoading || showSplash) {
        return <SplashScreen />;
    }

    return (
        <Stack.Navigator 
            screenOptions={{ 
                headerShown: false,
                cardStyle: { backgroundColor: '#FFFFFF' }
            }}
        >
            {userToken ? (
                <Stack.Screen name="Main" component={AppNavigator} />
            ) : (
                <>
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Register" component={RegisterScreen} />
                </>
            )}
        </Stack.Navigator>
    );
};

// App Principal
export default function App() {
    return (
        <AuthProvider>
            <NavigationContainer>
                <RootNavigator />
            </NavigationContainer>
        </AuthProvider>
    );
}