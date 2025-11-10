// screens/main/PlaceDetails.js
import React, { useState, useEffect, useContext } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    ScrollView, 
    ActivityIndicator, 
    Alert, 
    TextInput, 
    TouchableOpacity, // Alterado: Usar TouchableOpacity para botão personalizado
    Linking, 
    Platform,
    Dimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; // Ícones
import api from '../../config/api';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';

// Cores da paleta minimalista (do arquivo anterior)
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
    success: '#4CAF50', // Novo: Cor de sucesso para o botão
};

// --- Sub-Componente: Botão Primário Personalizado ---
const PrimaryButton = ({ title, onPress, iconName }) => (
    <TouchableOpacity 
        style={styles.primaryButton} 
        onPress={onPress}
        activeOpacity={0.8}
    >
        {iconName && (
            <MaterialCommunityIcons 
                name={iconName} 
                size={20} 
                color={COLORS.background} 
                style={{ marginRight: 8 }}
            />
        )}
        <Text style={styles.primaryButtonText}>{title}</Text>
    </TouchableOpacity>
);

// --- Sub-Componente: Renderização de Estrelas da Avaliação ---
const StarRating = ({ rating }) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
    
    return (
        <View style={styles.starContainer}>
            {[...Array(fullStars)].map((_, i) => (
                <MaterialCommunityIcons key={`full-${i}`} name="star" size={20} color="#FFC107" />
            ))}
            {hasHalfStar && (
                <MaterialCommunityIcons name="star-half-full" size={20} color="#FFC107" />
            )}
            {[...Array(emptyStars)].map((_, i) => (
                <MaterialCommunityIcons key={`empty-${i}`} name="star-outline" size={20} color="#E0E0E0" />
            ))}
        </View>
    );
};


export default function PlaceDetailsScreen({ route }) {
    const { id } = route.params;
    const [local, setLocal] = useState(null);
    const [avaliacoes, setAvaliacoes] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Estado para a nova avaliação
    const [newNota, setNewNota] = useState('');
    const [newComentario, setNewComentario] = useState('');

    const fetchDetails = async () => {
        try {
            const [localRes, avaliacoesRes] = await Promise.all([
                api.get(`/locais/${id}`),
                api.get(`/locais/${id}/avaliacoes`),
            ]);

            // Calcula a média das notas para exibir
            const totalNotas = avaliacoesRes.data.reduce((sum, av) => sum + av.nota, 0);
            const mediaAvaliacao = avaliacoesRes.data.length > 0 
                ? (totalNotas / avaliacoesRes.data.length)
                : 0;

            setLocal({...localRes.data, mediaAvaliacao: mediaAvaliacao.toFixed(1) });
            setAvaliacoes(avaliacoesRes.data);
            setLoading(false);
        } catch (e) {
            console.error("Erro ao buscar detalhes:", e);
            setLoading(false);
            Alert.alert('Erro', 'Local não encontrado ou erro de conexão.');
        }
    };

    useEffect(() => {
        fetchDetails();
    }, [id]);

    const handleSubmitReview = async () => {
        // AQUI ESTÁ O AJUSTE MÍNIMO DE TIPAGEM:
        // Garante que 'nota' seja um número inteiro, ou NaN se a string estiver vazia/inválida.
        const nota = parseInt(newNota, 10); 

        // Validação (mantida a lógica original)
        if (isNaN(nota) || nota < 1 || nota > 5) {
            Alert.alert('Erro', 'A nota deve ser um número inteiro entre 1 e 5.');
            return;
        }
        
        try {
            await api.post('/avaliacoes', { 
                id_local: id, 
                nota: nota, // Usando a variável 'nota' numérica
                comentario: newComentario 
            });

            Alert.alert('Sucesso', 'Sua avaliação foi enviada!');
            setNewNota('');
            setNewComentario('');
            fetchDetails(); // Recarrega os dados
        } catch (e) {
            Alert.alert('Erro', e.response?.data?.message || 'Erro ao enviar avaliação. Você já avaliou este local?');
        }
    };
    
    const openGoogleMaps = () => {
        if (local && local.latitude && local.longitude) {
            const destination = `${local.latitude},${local.longitude}`;
            let url;

            if (Platform.OS === 'web') {
                // Corrigindo a URL para web:
                url = `https://www.google.com/maps/dir/?api=1&destination=${destination}`;
            } else if (Platform.OS === 'ios') {
                url = `maps://app?daddr=${destination}`; 
            } else {
                url = `google.navigation:q=${destination}`; 
            }
            
            Linking.openURL(url).catch(err => {
                console.error('Falha ao abrir o Google Maps/Navegador:', err);
                Alert.alert("Erro", "Não foi possível abrir o aplicativo de mapas.");
            });
        }
    };

    if (loading) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.loadingText}>Carregando detalhes...</Text>
            </View>
        );
    }
    
    if (!local) {
        return <View style={styles.container}><Text style={styles.errorText}>Local não disponível.</Text></View>;
    }

    return (
        <ScrollView 
            style={styles.container} 
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
        >
            {/* Header / Título */}
            <View style={styles.header}>
                <Text style={styles.name}>{local.nome}</Text>
                
                {/* Média de Avaliação */}
                {local.mediaAvaliacao > 0 && (
                    <View style={styles.ratingInfo}>
                        <StarRating rating={parseFloat(local.mediaAvaliacao)} />
                        <Text style={styles.ratingText}>{local.mediaAvaliacao} ({avaliacoes.length})</Text>
                    </View>
                )}
            </View>

            {/* Informações Básicas */}
            <View style={styles.infoCard}>
                <Text style={styles.sectionTitle}>Informações Gerais</Text>
                
                <Text style={styles.infoLine}>
                    <MaterialCommunityIcons name="map-marker-outline" size={18} color={COLORS.textSecondary} /> 
                    <Text style={styles.infoText}> {local.rua}, {local.numero} - {local.bairro}</Text>
                </Text>

                <Text style={styles.infoLine}>
                    <MaterialCommunityIcons name="clock-outline" size={18} color={COLORS.textSecondary} /> 
                    <Text style={styles.infoText}> Horário: {local.funcionamento || 'Não Informado'}</Text>
                </Text>
                
                <Text style={styles.infoLine}>
                    <MaterialCommunityIcons name="phone-outline" size={18} color={COLORS.textSecondary} /> 
                    <Text style={styles.infoText}> Telefone: {local.telefone || 'Não Informado'}</Text>
                </Text>

                <Text style={[styles.infoText, styles.descriptionText]}>{local.descricao || 'Nenhuma descrição fornecida.'}</Text>
                
                {/* Botão de Rotas */}
                <View style={styles.mapButtonContainer}>
                    <PrimaryButton 
                        title="Ver Rotas no Mapa" 
                        onPress={openGoogleMaps}
                        iconName="directions"
                    />
                </View>
            </View>

            {/* Endereço Detalhado */}
            <View style={styles.detailCard}>
                <Text style={styles.sectionTitle}>Endereço Completo</Text>
                <Text style={styles.detailText}>CEP: {local.cep}</Text>
                <Text style={styles.detailText}>Cidade: {local.cidade}/{local.estado}</Text>
                <Text style={styles.detailText}>Complemento: {local.complemento || 'Nenhum'}</Text>
            </View>

            {/* Seção de Nova Avaliação */}
            <View style={styles.detailCard}>
                <Text style={styles.sectionTitle}>Adicionar Sua Avaliação</Text>
                <TextInput
                    style={styles.input}
                    placeholder="Nota (1 a 5)"
                    placeholderTextColor={COLORS.textTertiary}
                    keyboardType="numeric"
                    maxLength={1}
                    value={newNota}
                    onChangeText={setNewNota}
                />
                <TextInput
                    style={[styles.input, styles.multilineInput]}
                    placeholder="Comentário (opcional)"
                    placeholderTextColor={COLORS.textTertiary}
                    multiline
                    value={newComentario}
                    onChangeText={setNewComentario}
                />
                <PrimaryButton 
                    title="Enviar Avaliação" 
                    onPress={handleSubmitReview}
                    iconName="send"
                />
            </View>

            {/* Seção de Comentários */}
            <View style={[styles.detailCard, { borderBottomWidth: 0, paddingBottom: 0 }]}>
                <Text style={styles.sectionTitle}>Comentários ({avaliacoes.length})</Text>
                {avaliacoes.length === 0 ? (
                    <Text style={styles.noReviewText}>Seja o primeiro a avaliar este local!</Text>
                ) : (
                    avaliacoes.map((av) => (
                        <View key={av.id_avaliacao} style={styles.reviewCard}>
                            <View style={styles.reviewHeader}>
                                <Text style={styles.reviewUser}>{av.usuario_nome}</Text>
                                <StarRating rating={av.nota} />
                            </View>
                            <Text style={styles.reviewComment}>{av.comentario || 'Sem comentário.'}</Text>
                            <Text style={styles.reviewDate}>
                                Avaliado em: {new Date(av.data_avaliacao).toLocaleDateString()}
                            </Text>
                        </View>
                    ))
                )}
            </View>

            {/* Espaçador final */}
            <View style={{ height: 40 }} />
        </ScrollView>
    );
}

// --- ESTILOS PROFISSIONAIS E MINIMALISTAS (FONT MINIMA 18PX) ---
const styles = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 30,
        paddingBottom: 20,
        minWidth: isWeb ? 400 : width, // Limita largura em web se for muito ampla
        maxWidth: isWeb ? 800 : '100%',
        alignSelf: isWeb ? 'center' : 'auto',
    },
    
    // Header e Avaliação
    header: {
        marginBottom: 24,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        paddingBottom: 16,
    },
    name: { 
        // MAIOR QUE 18
        fontSize: 26, 
        fontWeight: '500', 
        color: COLORS.textPrimary,
        marginBottom: 8,
    },
    ratingInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        // MINIMO 18
        fontSize: 18,
        fontWeight: '400',
        color: COLORS.textSecondary,
        marginLeft: 8,
    },
    starContainer: {
        flexDirection: 'row',
    },
    
    // Cartões de Informação
    infoCard: {
        backgroundColor: COLORS.surface,
        borderRadius: 10,
        padding: 20,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    detailCard: {
        paddingVertical: 15,
        marginBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    sectionTitle: { 
        // MAIOR QUE 18
        fontSize: 22, 
        fontWeight: '500', 
        color: COLORS.textPrimary, 
        marginBottom: 12,
    },
    
    // Linhas de Informação
    infoLine: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 8,
    },
    infoText: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textSecondary,
        fontWeight: '300',
        lineHeight: 24,
    },
    descriptionText: {
        marginTop: 10,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        paddingTop: 10,
    },
    detailText: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textSecondary,
        marginBottom: 4,
        fontWeight: '300',
    },

    // Botão de Rotas
    mapButtonContainer: {
        marginTop: 20,
    },
    primaryButton: {
        backgroundColor: COLORS.accent, // Usar Accent (Preto) como cor primária
        padding: 14,
        borderRadius: 8,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryButtonText: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.background,
        fontWeight: '600',
    },

    // Inputs
    input: { 
        // MINIMO 18
        fontSize: 18,
        backgroundColor: COLORS.background,
        borderWidth: 1, 
        borderColor: COLORS.border, 
        padding: 12, 
        marginBottom: 10, 
        borderRadius: 8,
        color: COLORS.textPrimary,
    },
    multilineInput: {
        height: 100,
        textAlignVertical: 'top',
    },
    
    // Avaliações
    reviewCard: { 
        backgroundColor: COLORS.surface,
        borderRadius: 10,
        padding: 15, 
        marginBottom: 15, 
        borderWidth: 1,
        borderColor: COLORS.border,
    },
    reviewHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
        paddingBottom: 5,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    reviewUser: {
        // MINIMO 18
        fontSize: 18, 
        fontWeight: '500', 
        color: COLORS.textPrimary,
    },
    reviewComment: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textSecondary,
        marginBottom: 8,
        fontWeight: '300',
        lineHeight: 24,
    },
    reviewDate: { 
        // MINIMO 18 (pode ser ligeiramente menor para detalhes, mas mantido em 18)
        fontSize: 18, 
        color: COLORS.textTertiary,
        fontWeight: '300',
    },

    // Estados
    loadingContainer: { 
        flex: 1, 
        justifyContent: 'center', 
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    loadingText: {
        // MINIMO 18
        fontSize: 18,
        marginTop: 10,
        color: COLORS.textSecondary,
    },
    errorText: {
        // MINIMO 18
        fontSize: 18,
        color: 'red',
        textAlign: 'center',
        marginTop: 50,
    },
    noReviewText: {
        // MINIMO 18
        fontSize: 18,
        color: COLORS.textTertiary,
        fontStyle: 'italic',
        marginBottom: 15,
    }
});