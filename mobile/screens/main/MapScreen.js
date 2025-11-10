// screens/main/MapScreen.js
import React, { useState, useEffect } from 'react';
import { 
    View, 
    Text, 
    ActivityIndicator, 
    StyleSheet, 
    Platform, 
    ScrollView,
    Alert,
    TextInput,
    TouchableOpacity,
    Dimensions
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import api from '../../config/api';

// REMOVIDA A IMPORTAÇÃO DO ARQUIVO LOCAL PARA USAR URL ONLINE NO LUGAR
// import logoMarker from '../../assets/logo.png'; 

const { height } = Dimensions.get('window');

// =======================================================
// LÓGICA DE IMPORTAÇÃO CONDICIONAL PARA LEAFLET (WEB)
// =======================================================

let MapComponent = View; 
let TileLayer = View;
let Marker = View;
let Popup = View;
let initialCenter = [-15.78, -47.93]; // Centro do Brasil (Padrão)

// Variável para o ícone customizado
let CustomIcon = null;

if (Platform.OS === 'web') {
    try {
        require('leaflet/dist/leaflet.css');
        
        const ReactLeaflet = require('react-leaflet');
        const Leaflet = require('leaflet');
        
        MapComponent = ReactLeaflet.MapContainer; 
        TileLayer = ReactLeaflet.TileLayer;
        Marker = ReactLeaflet.Marker;
        Popup = ReactLeaflet.Popup;

        // URL DE IMAGEM ONLINE PARA O MARKER (Pino preto de alta qualidade, combina com o design)
        const ONLINE_MARKER_URL = 'https://cdn-icons-png.flaticon.com/128/5253/5253221.png';
        const ONLINE_SHADOW_URL = require('leaflet/dist/images/marker-shadow.png');


        // CRIAÇÃO DO ÍCONE CUSTOMIZADO COM A URL ONLINE
        CustomIcon = new Leaflet.Icon({
            iconUrl: ONLINE_MARKER_URL, // Usando a imagem online
            iconRetinaUrl: ONLINE_MARKER_URL,
            iconSize: [30, 30], // Tamanho padrão de pino ajustado
            iconAnchor: [12, 41], // Ponto central para ancoragem
            popupAnchor: [1, -34], // Posição do popup em relação ao ícone
            shadowUrl: ONLINE_SHADOW_URL,
            shadowSize: [63, 63],
            shadowAnchor: [12, 41],
        });

        // Este bloco é comumente o causador do problema; o ícone customizado agora deve ter prioridade.
        /*
        if (Leaflet.Icon.Default.prototype._getIconUrl) {
            Leaflet.Icon.Default.mergeOptions({
                iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
                iconUrl: require('leaflet/dist/images/marker-icon.png'),
                shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
            });
        }
        */

    } catch (e) {
        console.error("Erro ao carregar react-leaflet:", e);
    }
}

// >>>>>>>>>>> PALETA MINIMALISTA PRETO/BRANCO/CINZA <<<<<<<<<<
const COLORS = {
    primary: '#000000',      // Preto
    secondary: '#666666',    // Cinza médio (Texto secundário/ícones)
    tertiary: '#999999',     // Cinza claro (Placeholder/Borda)
    background: '#FFFFFF',   // Branco (Fundo principal)
    surface: '#F8F8F8',      // Fundo leve (Inputs/Cartões)
    border: '#E5E5E5',       // Borda clara
    accent: '#1A1A1A',       // Preto escuro (Destaque/Foco)
};
// >>>>>>>>>>> FIM DA PALETA <<<<<<<<<<

// =======================================================
// COMPONENTE PRINCIPAL
// =======================================================

export default function MapScreen({ navigation }) {
    const [locais, setLocais] = useState([]);
    const [loading, setLoading] = useState(true);
    const [mapCenter, setMapCenter] = useState(initialCenter);
    const [searchText, setSearchText] = useState('');
    const [searchFocused, setSearchFocused] = useState(false);

    useEffect(() => {
        fetchLocais();
    }, []);

    const fetchLocais = async () => {
        try {
            const response = await api.get('/locais'); 
            const loadedLocais = response.data;
            setLocais(loadedLocais);

            if (loadedLocais.length > 0) {
                setMapCenter([loadedLocais[0].latitude, loadedLocais[0].longitude]);
            }

            setLoading(false);
        } catch (e) {
            console.error("Erro ao carregar locais:", e);
            Alert.alert('Erro', 'Não foi possível carregar os pontos de reciclagem. Verifique sua conexão.');
            setLoading(false);
        }
    };

    const handleMarkerClick = (local) => {
        navigation.navigate('DetalhesLocal', { id: local.id_local });
    };
    
    const handleSearch = async () => {
        if (!searchText) {
            Alert.alert("Busca", "Por favor, digite um endereço ou local para pesquisar.");
            return;
        }
        setLoading(true);

        try {
            const searchUrl = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchText)}&format=json&limit=1`;
            
            const response = await fetch(searchUrl, {
                headers: { 'User-Agent': 'infobin-mobile-app' } 
            });
            const data = await response.json();

            if (data && data.length > 0) {
                const result = data[0];
                const newLat = parseFloat(result.lat);
                const newLon = parseFloat(result.lon);
                
                setMapCenter([newLat, newLon]); 
                Alert.alert("Sucesso", `Mapa centralizado em: ${result.display_name}`);
            } else {
                Alert.alert("Busca Falhou", "Nenhum resultado encontrado para a pesquisa.");
            }

        } catch (error) {
            console.error('Erro na pesquisa de geocodificação:', error);
            Alert.alert("Erro", "Erro ao comunicar com o serviço de busca.");
        } finally {
            setLoading(false);
        }
    };

    // Função para criar botão customizado no popup do mapa (necessário para web)
    const createPopupButton = (local) => {
        return (
            <button 
                // ESTILOS INLINE DO POPUP MODIFICADOS PARA PRETO/BRANCO/PROFISSIONAL
                style={{
                    backgroundColor: COLORS.accent, // Preto Escuro
                    color: COLORS.background, // Branco
                    border: 'none',
                    padding: '10px 18px',
                    borderRadius: '8px',
                    cursor: 'pointer',
                    fontSize: '18px', // MÍNIMO 18PX
                    fontWeight: '600',
                    marginTop: '15px', // Mais espaçamento
                    width: '100%',
                    textAlign: 'center',
                    boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)',
                    transition: 'background-color 0.2s',
                }}
                // Importante: usar onClick para o ambiente web/leaflet
                onClick={() => handleMarkerClick(local)}
            >
                Detalhes do Ponto <i className="mdi mdi-arrow-right"></i>
            </button>
        );
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Carregando locais...</Text>
            </View>
        );
    }

    return (
        <View style={styles.mainContainer}>
            <ScrollView 
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent} 
                showsVerticalScrollIndicator={true}
                bounces={true}
            >
                {/* Header */}
                <View style={styles.header}>
                    <Text style={styles.title}>Mapa de Resíduos</Text>
                    <Text style={styles.subtitle}>
                        Encontre pontos de coleta e reciclagem próximos a você
                    </Text>
                </View>

                {/* Barra de Pesquisa */}
                <View style={styles.searchSection}>
                    <View style={[
                        styles.searchContainer,
                        searchFocused && styles.searchContainerFocused
                    ]}>
                        <MaterialCommunityIcons 
                            name="magnify" 
                            size={24} 
                            color={searchFocused ? COLORS.accent : COLORS.secondary} 
                            style={styles.searchIcon}
                        />
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Buscar cidade, rua ou local..."
                            placeholderTextColor={COLORS.tertiary} 
                            value={searchText}
                            onChangeText={setSearchText}
                            onSubmitEditing={handleSearch}
                            onFocus={() => setSearchFocused(true)}
                            onBlur={() => setSearchFocused(false)}
                        />
                        <TouchableOpacity 
                            style={styles.searchButton}
                            onPress={handleSearch}
                            activeOpacity={0.8}
                        >
                            <MaterialCommunityIcons name="navigation" size={20} color={COLORS.background} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Mapa */}
                <View style={styles.mapSection}>
                    <Text style={styles.sectionTitle}>Localização no Mapa</Text>
                    {Platform.OS === 'web' && MapComponent !== View ? (
                        <MapComponent 
                            key={mapCenter.toString()} 
                            center={mapCenter} 
                            zoom={10} 
                            scrollWheelZoom={true}
                            style={styles.mapWeb} 
                        >
                            <TileLayer
                                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                            />

                            {locais.map(local => (
                                <Marker 
                                    key={local.id_local} 
                                    position={[local.latitude, local.longitude]}
                                    // APLICAÇÃO DO ÍCONE CUSTOMIZADO
                                    icon={CustomIcon} 
                                >
                                    <Popup>
                                        {/* ESTILOS E ORGANIZAÇÃO DO POPUP (Web) APRIMORADOS */}
                                        <div style={{ padding: '3px', minWidth: '60', maxWidth: '140' }}>
                                            <h3 style={{ 
                                                fontWeight: '600', 
                                                fontSize: '18px', // MAIOR QUE 18PX
                                                color: COLORS.accent, 
                                                marginBottom: '6px',
                                                borderBottom: `1px solid ${COLORS.border}`,
                                                paddingBottom: '6px',
                                                marginTop: '0'
                                            }}>
                                                {local.nome}
                                            </h3>
                                            
                                            {/* Informação do Endereço */}
                                            <div style={{ 
                                                display: 'flex', 
                                                alignItems: 'flex-start', 
                                                marginBottom: '6px', 
                                                fontSize: '18px', // MÍNIMO 18PX
                                                color: COLORS.secondary 
                                            }}>
                                                <MaterialCommunityIcons name="map-marker" size={20} color={COLORS.secondary} style={{ marginRight: 6 }} />
                                                <span style={{ fontSize: '18px', lineHeight: '24px' }}>
                                                    {local.rua}, {local.numero} - {local.cidade}
                                                </span>
                                            </div>

                                            {/* Informação do Telefone */}
                                            <div style={{ 
                                                display: 'flex', 
                                                alignItems: 'center', 
                                                marginBottom: '10px', 
                                                fontSize: '18px', // MÍNIMO 18PX
                                                color: COLORS.secondary 
                                            }}>
                                                <MaterialCommunityIcons name="phone" size={20} color={COLORS.secondary} style={{ marginRight: 6 }} />
                                                <span style={{ fontSize: '18px' }}>
                                                    {local.telefone || 'Telefone N/A'}
                                                </span>
                                            </div>

                                            {createPopupButton(local)}
                                        </div>
                                    </Popup>
                                </Marker>
                            ))}
                        </MapComponent>
                    ) : (
                        <View style={styles.mapFallback}>
                            <MaterialCommunityIcons name="map" size={64} color={COLORS.primary} />
                            <Text style={styles.fallbackTitle}>
                                {Platform.OS === 'web' ? 
                                    "Mapa Interativo" : 
                                    "Visualização do Mapa"
                                }
                            </Text>
                            <Text style={styles.fallbackText}>
                                {Platform.OS === 'web' ? 
                                    "Explore os pontos de coleta no mapa interativo" : 
                                    "Funcionalidade de mapa nativo em desenvolvimento"
                                }
                            </Text>
                        </View>
                    )}
                </View>

                {/* Espaço extra para scroll */}
                <View style={styles.bottomSpacer} />
            </ScrollView>
        </View>
    );
}

// ------------------------------------------------------------------
// ESTILOS MINIMALISTAS (Preto/Branco/Cinza) e FONTES MÍNIMAS DE 18PX
// ------------------------------------------------------------------
const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: COLORS.background, // Branco
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1, 
        paddingHorizontal: 24,
        paddingTop: 24, // Ajustado
        paddingBottom: 24, // Ajustado
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background, // Branco
    },
    loadingText: {
        marginTop: 12,
        fontSize: 18, // MÍNIMO 18PX APLICADO
        color: COLORS.secondary, // Cinza médio
    },
    header: {
        marginBottom: 24, // Ajustado para bom espaçamento
    },
    title: {
        fontSize: 26, // Tamanho grande
        fontWeight: '600',
        color: COLORS.primary, // Preto
        letterSpacing: 0,
        marginBottom: 8, // Ajustado
    },
    subtitle: {
        fontSize: 18, // MÍNIMO 18PX APLICADO
        color: COLORS.secondary, // Cinza médio
        fontWeight: '400',
        lineHeight: 25, // Ajustado para fonte maior
    },
    searchSection: {
        marginBottom: 24, // Ajustado
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface, // Cinza leve
        borderRadius: 12,
        paddingHorizontal: 16,
        paddingVertical: 12, // Ajustado
        borderWidth: 1.5,
        borderColor: COLORS.border, // Cinza claro
        shadowColor: COLORS.secondary,
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.1,
        shadowRadius: 3,
        elevation: 1,
    },
    searchContainerFocused: {
        borderColor: COLORS.accent, // Preto escuro
        shadowColor: COLORS.accent, // Preto escuro
        shadowOpacity: 0.2,
        shadowRadius: 6,
        elevation: 3,
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 18, // MÍNIMO 18PX APLICADO
        color: COLORS.primary, // Preto
        fontWeight: '400',
        padding: 0,
    },
    searchButton: {
        backgroundColor: COLORS.primary, // Preto 
        width: 40, 
        height: 40, 
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginLeft: 10,
        shadowColor: COLORS.primary,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.4,
        shadowRadius: 4,
        elevation: 4,
    },
    mapSection: {
        marginBottom: 24, // Ajustado
    },
    sectionTitle: {
        fontSize: 20, // Maior que 18
        fontWeight: '600',
        color: COLORS.primary, // Preto
        marginBottom: 12, 
        letterSpacing: -0.3,
    },
    mapWeb: { 
        height: 300, // Aumentado para melhor visualização
        width: '100%', 
        borderRadius: 12,
        overflow: 'hidden',
        borderWidth: 1, 
        borderColor: COLORS.border,
    },
    mapFallback: {
        height: 350, // Aumentado para melhor visualização
        backgroundColor: COLORS.surface, // Cinza leve
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24, // Ajustado
        shadowColor: COLORS.secondary,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 6,
        elevation: 2,
    },
    fallbackTitle: {
        fontSize: 20, // MÍNIMO 18PX APLICADO
        fontWeight: '600',
        color: COLORS.primary, // Preto
        marginTop: 16, // Ajustado
        marginBottom: 8, // Ajustado
    },
    fallbackText: {
        fontSize: 18, // MÍNIMO 18PX APLICADO
        color: COLORS.secondary, // Cinza médio
        textAlign: 'center',
        lineHeight: 25, // Ajustado para fonte maior
    },
    bottomSpacer: {
        height: 20, 
    },
});