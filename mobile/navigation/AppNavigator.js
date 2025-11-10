// navigation/AppNavigator.js
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { StyleSheet, Animated, View, Text, Dimensions } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Telas
import HomeScreen from '../screens/main/Home';
import MapScreen from '../screens/main/MapScreen';
import ProfileScreen from '../screens/main/Profile';
import PlaceDetailsScreen from '../screens/main/PlaceDetails';

const Tab = createBottomTabNavigator();
const MapStack = createStackNavigator();
const HomeStack = createStackNavigator();
const ProfileStack = createStackNavigator();

// Cores da paleta minimalista
const COLORS = {
    primary: '#000000',
    secondary: '#666666',
    tertiary: '#999999',
    background: '#FFFFFF',
    surface: '#F8F8F8',
    border: '#E5E5E5',
    accent: '#1A1A1A',
};

// Stack para a tela de Home
function HomeStackScreen() {
    return (
        <HomeStack.Navigator>
            <HomeStack.Screen 
                name="HomePrincipal" 
                component={HomeScreen}
                options={{
                    title: 'Depósito de Resíduos',
                    headerStyle: styles.header,
                    headerTitleStyle: styles.headerTitle,
                    headerTintColor: COLORS.primary,
                    headerTitleAlign: 'center',
                    headerShadowVisible: false,
                }}
            />
        </HomeStack.Navigator>
    );
}

// Stack para a tela de Mapa
function MapStackScreen() {
    return (
        <MapStack.Navigator>
            <MapStack.Screen 
                name="MapaPrincipal" 
                component={MapScreen}
                options={{
                    title: 'Mapa de Resíduos',
                    headerStyle: styles.header,
                    headerTitleStyle: styles.headerTitle,
                    headerTintColor: COLORS.primary,
                    headerTitleAlign: 'center',
                    headerShadowVisible: false,
                }}
            />
            <MapStack.Screen 
                name="DetalhesLocal" 
                component={PlaceDetailsScreen}
                options={{
                    title: 'Detalhes do Local',
                    headerStyle: styles.header,
                    headerTitleStyle: styles.headerTitle,
                    headerTintColor: COLORS.primary,
                    headerTitleAlign: 'center',
                    headerShadowVisible: false,
                }}
            />
        </MapStack.Navigator>
    );
}

// Stack para a tela de Perfil
function ProfileStackScreen() {
    return (
        <ProfileStack.Navigator>
            <ProfileStack.Screen 
                name="ProfilePrincipal" 
                component={ProfileScreen}
                options={{
                    title: 'Meu Perfil',
                    headerStyle: styles.header,
                    headerTitleStyle: styles.headerTitle,
                    headerTintColor: COLORS.primary,
                    headerTitleAlign: 'center',
                    headerShadowVisible: false,
                }}
            />
        </ProfileStack.Navigator>
    );
}

// Componente de ícone animado minimalista
const AnimatedIcon = ({ focused, name, color, size, label }) => {
    const scaleAnim = React.useRef(new Animated.Value(1)).current;
    const opacityAnim = React.useRef(new Animated.Value(0.5)).current;
    const bgAnim = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        if (focused) {
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1.15,
                    friction: 8,
                    tension: 160,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(bgAnim, {
                    toValue: 1,
                    duration: 250,
                    useNativeDriver: false,
                })
            ]).start();
        } else {
            Animated.parallel([
                Animated.spring(scaleAnim, {
                    toValue: 1,
                    friction: 8,
                    tension: 160,
                    useNativeDriver: true,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0.5,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(bgAnim, {
                    toValue: 0,
                    duration: 200,
                    useNativeDriver: false,
                })
            ]).start();
        }
    }, [focused]);

    const backgroundColor = bgAnim.interpolate({
        inputRange: [0, 1],
        outputRange: ['transparent', COLORS.surface]
    });

    return (
        <View style={styles.tabItem}>
            <Animated.View style={[
                styles.iconContainer,
                {
                    transform: [{ scale: scaleAnim }],
                    opacity: opacityAnim,
                    backgroundColor: backgroundColor,
                }
            ]}>
                <MaterialCommunityIcons 
                    name={name} 
                    size={size} 
                    color={color} 
                />
            </Animated.View>
            <Animated.Text style={[
                styles.tabLabel,
                {
                    color: color,
                    opacity: opacityAnim,
                }
            ]}>
                {label}
            </Animated.Text>
        </View>
    );
};

// Indicador ativo minimalista
const ActiveIndicator = ({ focused }) => {
    const widthAnim = React.useRef(new Animated.Value(0)).current;
    const opacityAnim = React.useRef(new Animated.Value(0)).current;

    React.useEffect(() => {
        if (focused) {
            Animated.parallel([
                Animated.spring(widthAnim, {
                    toValue: 24,
                    friction: 8,
                    tension: 160,
                    useNativeDriver: false,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                })
            ]).start();
        } else {
            Animated.parallel([
                Animated.spring(widthAnim, {
                    toValue: 0,
                    friction: 8,
                    tension: 160,
                    useNativeDriver: false,
                }),
                Animated.timing(opacityAnim, {
                    toValue: 0,
                    duration: 150,
                    useNativeDriver: true,
                })
            ]).start();
        }
    }, [focused]);

    return (
        <Animated.View 
            style={[
                styles.activeIndicator,
                {
                    width: widthAnim,
                    opacity: opacityAnim,
                }
            ]} 
        />
    );
};

// Navegador principal com abas minimalistas
export default function AppNavigator() {
    return (
        <Tab.Navigator
            initialRouteName="Início"
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: false,
                tabBarStyle: styles.tabBar,
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;
                    let label;

                    if (route.name === 'Início') {
                        iconName = focused ? 'home' : 'home-outline';
                        label = 'Início';
                    } else if (route.name === 'Mapa') {
                        iconName = focused ? 'map' : 'map-outline';
                        label = 'Mapa';
                    } else if (route.name === 'Perfil') {
                        iconName = focused ? 'account' : 'account-outline';
                        label = 'Perfil';
                    }

                    return (
                        <View style={styles.tabWrapper}>
                            <ActiveIndicator focused={focused} />
                            <AnimatedIcon
                                focused={focused}
                                name={iconName}
                                color={color}
                                size={22}
                                label={label}
                            />
                        </View>
                    );
                },
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.tertiary,
            })}
        >
            <Tab.Screen 
                name="Início" 
                component={HomeStackScreen}
            />
            <Tab.Screen 
                name="Mapa" 
                component={MapStackScreen}
            />
            <Tab.Screen 
                name="Perfil" 
                component={ProfileStackScreen}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: COLORS.background,
        elevation: 0,
        shadowOpacity: 0,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        height: 96,
    },
    headerTitle: {
        fontWeight: '400',
        fontSize: 20,
        color: COLORS.primary,
        letterSpacing: 0.2,
        fontFamily: 'System',
    },
    tabBar: {
        backgroundColor: COLORS.background,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        height: 80,
        paddingBottom: 18,
        paddingTop: 23,
        position: 'relative',
        elevation: 0,
        shadowOpacity: 0,
    },
    tabWrapper: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        paddingHorizontal: 8,
    },
    tabItem: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 4,
        width: 50,
        height: 40,
        borderRadius: 20,
        borderWidth: 0.5,
        borderColor: 'transparent',
    },
    tabLabel: {
        fontSize: 10,
        fontWeight: '400',
        letterSpacing: 0.3,
        marginTop: 2,
        fontFamily: 'System',
        textTransform: 'uppercase',
    },
    activeIndicator: {
        position: 'absolute',
        top: -1,
        height: 2,
        backgroundColor: COLORS.primary,
        borderRadius: 1,
    },
});