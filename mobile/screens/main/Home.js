import React, { useContext, useState } from 'react'; 
import { 
    View, 
    Text, 
    StyleSheet, 
    ScrollView, 
    TouchableOpacity,
    Platform, 
    Dimensions, 
    LayoutAnimation, 
    UIManager, 
} from 'react-native';
import { AuthContext } from '../../context/AuthContext';
import { MaterialCommunityIcons } from '@expo/vector-icons';

// Habilita LayoutAnimation no Android
if (
    Platform.OS === 'android' &&
    UIManager.setLayoutAnimationEnabledExperimental
) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const { height } = Dimensions.get('window'); 
const isWeb = Platform.OS === 'web';

// --- Cores da Nova Paleta (Branco, Cinza, Preto e Laranja Aprimorada) ---
const COLORS = {
    // Cores Primárias
    primary: '#121212',      // Preto (Títulos, Textos fortes)
    background: '#FFFFFF',   // Branco (Fundo Principal)
    accent: '#121212',       // Laranja (Acentuação, Destaque, Interação)
    
    // Cores de Superfície e Texto
    surface: '#F8F8F8',      // Cinza Claríssimo (Fundo de Cartões de Info)
    lightGray: '#EAEAEA',    // Cinza Claro (Para separação visual em expansão)
    border: '#E0E0E0',       // Cinza para Bordas
    textPrimary: '#121212',  // Preto (Títulos)
    textSecondary: '#4A4A4A',// Cinza Escuro (Textos de Conteúdo Principal)
    textTertiary: '#888888', // Cinza Médio (Subtítulos/Descrições)
};

// --- Dados de Conteúdo de Reciclagem (Conteúdo e Ícones mantidos) ---
const recyclingTypes = [
    {
        id: '1',
        name: 'Plástico',
        icon: 'format-wrap-tight', 
        description: 'O plástico é um derivado do petróleo e sua reciclagem é crucial. Garrafas, potes e embalagens flexíveis, quando reciclados, economizam recursos naturais e reduzem o volume em aterros, onde levariam centenas de anos para se degradar.',
        details: 'Dicas: Lave ou limpe para remover resíduos orgânicos e odores. Separe tampas, rótulos e anéis plásticos, se possível. Não recicle adesivos grandes ou plásticos que contenham produtos tóxicos, como embalagens de agrotóxicos.',
    },
    {
        id: '2',
        name: 'Papel',
        icon: 'package-variant', 
        description: 'Reciclar papel salva milhões de árvores, além de diminuir drasticamente o consumo de água e energia na produção. Inclui jornais, revistas, caixas de papelão, envelopes e papéis de escritório.',
        details: 'Dicas: Mantenha o papel seco. Papel sujo (gordura, restos de comida) ou papel higiênico/toalha *não* são recicláveis. Retire grampos, clipes e fitas adesivas para facilitar o processamento. Amasse caixas para economizar espaço.',
    },
    {
        id: '3',
        name: 'Vidro',
        icon: 'bottle-soda-outline', 
        description: 'O vidro é infinitamente reciclável, mantendo 100% de sua qualidade, o que gera uma enorme economia de matéria-prima (areia) e energia. Recicle garrafas, potes de alimentos e frascos.',
        details: 'Dicas: Lave os recipientes para tirar resíduos. **Atenção à segurança!** Vidros quebrados devem ser envolvidos em jornal grosso ou colocados em caixas para proteger os coletores. Não recicle espelhos, cerâmicas, lâmpadas ou vidros temperados (janelas, box).',
    },
    {
        id: '4',
        name: 'Metal',
        icon: 'food-can-outline', 
        description: 'A reciclagem de metais (alumínio e aço) é uma das mais eficientes em termos de economia de energia, consumindo até 95% menos do que a produção primária. Inclui latas, ferragens e arames.',
        details: 'Dicas: Lave as latas (como de molho ou atum) para remover restos de alimentos. Amasse latinhas de alumínio (refrigerante, cerveja) para reduzir o volume. Não inclua aerossóis pressurizados ou latas contendo tinta, solventes ou produtos químicos perigosos.',
    },
];

// --- Sub-Componente: Cartão Expansível de Tipo de Reciclagem ---
const RecycleTypeCard = ({ type }) => {
    const [isExpanded, setIsExpanded] = useState(false);

    const toggleExpand = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setIsExpanded(!isExpanded);
    };

    return (
        <TouchableOpacity 
            style={styles.recycleCard} 
            onPress={toggleExpand}
            activeOpacity={0.8}
        >
            {/* Cabeçalho do Cartão */}
            <View style={styles.recycleHeader}>
                <View style={[styles.recycleIconContainer, { borderColor: isExpanded ? COLORS.accent : COLORS.border }]}>
                    <MaterialCommunityIcons 
                        name={type.icon} 
                        size={28} 
                        color={COLORS.textPrimary} 
                    />
                </View>
                <Text style={styles.recycleTitle}>{type.name}</Text>
                <MaterialCommunityIcons 
                    name={isExpanded ? 'chevron-up' : 'chevron-down'} 
                    size={22} 
                    color={COLORS.accent} // Chevron Laranja para destaque
                />
            </View>

            {/* Conteúdo Expansível - Novo Bloco Cinza */}
            {isExpanded && (
                <View style={styles.recycleContent}>
                    <Text style={styles.recycleDescription}>{type.description}</Text>
                    <View style={styles.detailsSection}>
                        <Text style={styles.recycleDetailsTitle}>Detalhes e Dicas de Descarte:</Text>
                        <Text style={styles.recycleDetails}>{type.details}</Text>
                    </View>
                </View>
            )}
        </TouchableOpacity>
    );
};

// --- Sub-Componente: Seção de Reciclagem ---
const RecyclingSection = () => (
    <View style={styles.recyclingSection}>
        <Text style={styles.sectionTitle}>Guia de Sustentabilidade</Text>

        {/* Importância da Reciclagem */}
        <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>O Poder da Reciclagem</Text>
            <Text style={styles.infoText}>
                Reciclar é um ato que economiza matérias-primas virgens, 
                protege ecossistemas e reduz drasticamente a poluição. 
                Cada material que retorna ao ciclo produtivo diminui a pressão sobre os recursos naturais 
                e a necessidade de novos aterros sanitários.
            </Text>
        </View>

        {/* Tipos de Reciclagem Expansíveis */}
        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Materiais Recicláveis Comuns</Text>
        {recyclingTypes.map(type => (
            <RecycleTypeCard key={type.id} type={type} />
        ))}
        
        {/* NOVO CONTEÚDO: Compostagem */}
        <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Outras Ações Verdes</Text>
        <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Compostagem: Lixo Orgânico Zero</Text>
            <Text style={styles.infoText}>
                O lixo orgânico (restos de comida, cascas, podas) representa mais de 50% do total.
                A compostagem desvia esse material dos aterros, transformando-o em adubo de alta 
                qualidade. É uma prática simples que contribui diretamente para a saúde do solo e a redução 
                de gases do efeito estufa (metano).
            </Text>
        </View>

        {/* NOVO CONTEÚDO: O que não é reciclável */}
        <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>Atenção: Não-Recicláveis Comuns</Text>
            <Text style={[styles.infoText, { marginBottom: 0 }]}>
                Muitos itens contaminam a coleta seletiva. Exemplos:
                {'\n'}• Papel carbono e fotografias.
                {'\n'}• Cerâmicas, louças, lâmpadas e espelhos.
                {'\n'}• Resíduos eletrônicos, pilhas e baterias (descarte especial).
                {'\n'}• Isopor (poliestireno) e embalagens metalizadas (salgadinhos).
            </Text>
        </View>
    </View>
);

// --- Componente Principal: HomeScreen ---
export default function HomeScreen({ navigation }) {
    const { userName } = useContext(AuthContext); 

    const Content = (
        <ScrollView 
            style={styles.scrollView} 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
        >
            {/* Header com saudação */}
            <View style={styles.header}>
                <View style={styles.greetingContainer}>
                    <Text style={styles.greeting}>Pronto(a) para a sua Rota Ecológica!</Text>
                    <Text style={styles.welcome}>Bem-vindo ao infobin</Text>
                </View>
                <View style={styles.avatar}>
                    <MaterialCommunityIcons name="account" size={24} color={COLORS.accent} />
                </View>
            </View>

            {/* Seção de ações rápidas */}
            <View style={styles.actionsSection}>
                <Text style={styles.sectionTitle}>Ações Rápidas</Text>
                
                {/* Cartão 1: Mapa (Destaque Laranja e Sombra Forte) */}
                <TouchableOpacity 
                    style={styles.actionCard}
                    onPress={() => navigation.navigate('Mapa')}
                    activeOpacity={0.9}
                >
                    <View style={styles.actionIconContainer}>
                        <MaterialCommunityIcons name="map-marker-radius-outline" size={24} color={COLORS.accent} />
                    </View>
                    <View style={styles.actionContent}>
                        <Text style={styles.actionTitle}>Pontos de Coleta Próximos</Text>
                        <Text style={styles.actionDescription}>
                            Encontre locais de descarte no mapa
                        </Text>
                    </View>
                    <MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.textTertiary} />
                </TouchableOpacity>

                {/* Cartão 2: Perfil (Destaque Laranja e Sombra Forte) */}
                <TouchableOpacity 
                    style={styles.actionCard}
                    onPress={() => navigation.navigate('Perfil')}
                    activeOpacity={0.9}
                >
                    <View style={styles.actionIconContainer}>
                        <MaterialCommunityIcons name="account-circle-outline" size={24} color={COLORS.accent} />
                    </View>
                    <View style={styles.actionContent}>
                        <Text style={styles.actionTitle}>Gerenciar Perfil</Text>
                        <Text style={styles.actionDescription}>
                            Atualize suas informações e preferências
                        </Text>
                    </View>
                    <MaterialCommunityIcons name="chevron-right" size={22} color={COLORS.textTertiary} />
                </TouchableOpacity>
            </View>

            {/* CONTEÚDO DE RECICLAGEM */}
            <RecyclingSection />

            {/* Espaçador final */}
            <View style={styles.spacer} />
        </ScrollView>
    );

    // Renderização Condicional
    if (isWeb) {
        return <View style={styles.containerWeb}>{Content}</View>;
    }

    return <View style={styles.container}>{Content}</View>;
}

// --- ESTILOS MINIMALISTAS APRIMORADOS ---
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background, // Branco
    },
    containerWeb: {
        flex: 1,
        height: '100vh',
        backgroundColor: COLORS.background, // Branco
        // Centralização do conteúdo para web
        alignItems: 'center',
    },
    scrollView: {
        flex: 1,
        // Limita a largura na web para melhor leitura
        maxWidth: isWeb ? 700 : '100%', 
        width: '100%',
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 20,
        paddingTop: 30, 
        paddingBottom: 60,
    },
    spacer: {
        height: 40,
    },
    
    // Header
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32, 
    },
    greetingContainer: {
        flex: 1,
    },
    greeting: {
        fontSize: 26, // Mantido forte
        fontWeight: '600',
        color: COLORS.textPrimary, // Preto
        marginBottom: 4, 
    },
    welcome: {
        fontSize: 18,
        color: COLORS.textTertiary, // Cinza Médio
        fontWeight: '400',
    },
    avatar: {
        width: 50, // Maior
        height: 50, 
        borderRadius: 25,
        backgroundColor: COLORS.surface, // Cinza Claríssimo
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2, 
        borderColor: COLORS.accent, // Laranja de destaque
    },

    // Seções
    sectionTitle: {
        fontSize: 24,
        fontWeight: '600',
        color: COLORS.textPrimary, // Preto
        marginBottom: 20, 
        borderLeftWidth: 4, // Linha de destaque lateral
        borderLeftColor: COLORS.accent,
        paddingLeft: 10,
    },
    actionsSection: {
        marginBottom: 35, 
    },

    // Cartões de Ação (Com Sombra e Mais Arredondados)
    actionCard: {
        backgroundColor: COLORS.background, // Branco
        borderRadius: 15, // Mais arredondado
        padding: 20, 
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16, 
        borderWidth: 1,
        borderColor: COLORS.border, 
        // Sombra suave e moderna
        shadowColor: COLORS.primary, 
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 5,
    },
    actionIconContainer: {
        width: 50, 
        height: 50, 
        borderRadius: 25,
        backgroundColor: COLORS.surface, 
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 18, 
        borderWidth: 2, 
        borderColor: COLORS.accent, // Borda Laranja
    },
    actionContent: {
        flex: 1,
    },
    actionTitle: {
        fontSize: 18,
        fontWeight: '600', // Mais forte
        color: COLORS.textPrimary, 
        marginBottom: 2, 
    },
    actionDescription: {
        fontSize: 18,
        color: COLORS.textTertiary, 
        fontWeight: '400',
        lineHeight: 24, 
    },

    // Seção de Reciclagem (Cartões de Conteúdo)
    recyclingSection: {
        marginBottom: 40, 
    },
    infoCard: {
        backgroundColor: COLORS.surface, // Cinza Claríssimo
        borderRadius: 15, // Mais arredondado
        padding: 20, 
        marginBottom: 16, 
        borderWidth: 1,
        borderColor: COLORS.border, 
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary, 
        marginBottom: 10, 
    },
    infoText: {
        fontSize: 18,
        color: COLORS.textSecondary, 
        lineHeight: 26, // Mais espaçamento entre linhas
        fontWeight: '400',
    },

    // Cartões de Reciclagem (Expansíveis com Laranja no Toggle)
    recycleCard: {
        backgroundColor: COLORS.background, 
        borderRadius: 15, // Mais arredondado
        padding: 18, 
        marginBottom: 12, 
        borderWidth: 1,
        borderColor: COLORS.border, 
        shadowColor: COLORS.primary, 
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 3,
    },
    recycleHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    recycleIconContainer: {
        width: 48, 
        height: 48, 
        borderRadius: 24,
        backgroundColor: COLORS.surface, 
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16, 
        borderWidth: 2, // A borda muda de cor ao expandir
        borderColor: COLORS.border,
    },
    recycleTitle: {
        flex: 1,
        fontSize: 18,
        fontWeight: '500',
        color: COLORS.textPrimary, 
    },
    // Conteúdo Expansível: Novo Bloco Cinza
    recycleContent: {
        backgroundColor: COLORS.surface, // Bloco de fundo para separar o conteúdo
        borderRadius: 10,
        padding: 16,
        marginTop: 16,
        paddingBottom: 0,
    },
    recycleDescription: {
        fontSize: 18,
        color: COLORS.textSecondary, 
        marginBottom: 14, 
        lineHeight: 26, 
        fontWeight: '400',
    },
    // Seção de Detalhes: Caixa de Aviso com Linha Laranja
    detailsSection: {
        backgroundColor: COLORS.lightGray, 
        borderRadius: 8, 
        padding: 14, 
        marginTop: 10,
        marginBottom: 16,
        borderLeftWidth: 4, 
        borderLeftColor: COLORS.accent, // Destaque Laranja
    },
    recycleDetailsTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: COLORS.textPrimary, 
        marginBottom: 6, 
    },
    recycleDetails: {
        fontSize: 18,
        color: COLORS.textSecondary, 
        lineHeight: 24, 
        fontWeight: '400',
    },
});
