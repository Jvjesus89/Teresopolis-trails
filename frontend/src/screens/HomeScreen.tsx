import React, { useState, useEffect } from 'react';
import {
    View, Text, ScrollView, ImageBackground, TouchableOpacity,
    Image, Dimensions, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/HomeScreenStyles';

const { width } = Dimensions.get('window');

type Props = {
    onNavigate: (screen: string, params?: any) => void;
};

const API_URL = 'https://teresopolis-trails-1.onrender.com';

export default function HomeScreen({ onNavigate }: Props) {
    const [trails, setTrails] = useState<any[]>([]);
    const [parks, setParks] = useState<any[]>([]);
    const [events, setEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [ts, ps, es] = await Promise.all([
                    fetch(`${API_URL}/trails`).then(r => r.json()),
                    fetch(`${API_URL}/parks`).then(r => r.json()),
                    fetch(`${API_URL}/events`).then(r => r.json())
                ]);
                setTrails(Array.isArray(ts) ? ts : []);
                setParks(Array.isArray(ps) ? ps : []);
                setEvents(Array.isArray(es) ? es : []);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const featuredTrails = trails.slice(0, 3);
    const upcomingEvents = events.slice(0, 3);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Hero Section */}
            <ImageBackground
                source={{ uri: 'https://images.unsplash.com/photo-1603475429038-44361bcde123?w=800' }}
                style={styles.hero}
            >
                <View style={styles.heroOverlay}>
                    <Text style={styles.heroTitle}>Descubra Trilhas{'\n'}Incríveis</Text>
                    <Text style={styles.heroSubtitle}>
                        Explore parques naturais, avalie trilhas e participe de eventos ao ar livre
                    </Text>
                    <View style={styles.heroButtons}>
                        <TouchableOpacity
                            style={styles.heroButtonPrimary}
                            onPress={() => onNavigate('Trilhas')}
                        >
                            <Text style={styles.heroButtonPrimaryText}>Explorar Trilhas</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.heroButtonOutline}
                            onPress={() => onNavigate('Eventos')}
                        >
                            <Text style={styles.heroButtonOutlineText}>Ver Eventos</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ImageBackground>

            {loading ? <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} /> :
                <>
                    {/* Stats Section */}
                    <View style={styles.statsContainer}>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{trails.length}</Text>
                            <Text style={styles.statLabel}>Trilhas Catalogadas</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{parks.length}</Text>
                            <Text style={styles.statLabel}>Parques Naturais</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statNumber}>{events.length}</Text>
                            <Text style={styles.statLabel}>Eventos Programados</Text>
                        </View>
                    </View>

                    {/* Featured Trails */}
                    <View style={styles.section}>
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={styles.sectionTitle}>Trilhas em Destaque</Text>
                                <Text style={styles.sectionSubtitle}>As trilhas mais populares e bem avaliadas</Text>
                            </View>
                            <TouchableOpacity onPress={() => onNavigate('Trilhas')}>
                                <Text style={styles.seeAll}>Ver Todas</Text>
                            </TouchableOpacity>
                        </View>

                        {featuredTrails.map((trail) => {
                            const park = parks.find(p => p.id === trail.parkId);
                            return (
                                <TouchableOpacity
                                    key={trail.id}
                                    style={styles.trailCard}
                                    activeOpacity={0.7}
                                    onPress={() => onNavigate('TrailDetail', { trailId: trail.id })}
                                >
                                    <Image source={{ uri: trail.image || 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800' }} style={styles.trailImage} />
                                    <View style={styles.trailCardContent}>
                                        <View style={styles.trailCardHeader}>
                                            <Text style={styles.trailName} numberOfLines={1}>{trail.name}</Text>
                                            <View style={[styles.badge, getDifficultyStyle(trail.difficulty)]}>
                                                <Text style={[styles.badgeText, getDifficultyTextStyle(trail.difficulty)]}>
                                                    {trail.difficulty || 'fácil'}
                                                </Text>
                                            </View>
                                        </View>
                                        <Text style={styles.parkName}>{park?.name || 'Parque Desconhecido'}</Text>
                                        <Text style={styles.trailMeta}>
                                            {trail.distance} km • {Math.floor((trail.duration || 0) / 60)}h {(trail.duration || 0) % 60}min
                                        </Text>
                                        <View style={styles.trailCardFooter}>
                                            <View style={styles.ratingRow}>
                                                <Ionicons name="star" size={14} color={COLORS.yellow} />
                                                <Text style={styles.ratingText}>{(trail.rating || 5).toFixed(1)}</Text>
                                                <Text style={styles.reviewCount}>({trail.reviewCount || 0})</Text>
                                            </View>
                                            <Text style={styles.detailLink}>Ver Detalhes</Text>
                                        </View>
                                    </View>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    {/* Upcoming Events */}
                    <View style={[styles.section, { backgroundColor: COLORS.borderLight, marginHorizontal: 0, paddingHorizontal: SPACING.lg }]}>
                        <View style={styles.sectionHeader}>
                            <View>
                                <Text style={styles.sectionTitle}>Próximos Eventos</Text>
                                <Text style={styles.sectionSubtitle}>Participe de eventos e grupos de caminhada</Text>
                            </View>
                            <TouchableOpacity onPress={() => onNavigate('Eventos')}>
                                <Text style={styles.seeAll}>Ver Todos</Text>
                            </TouchableOpacity>
                        </View>

                        {upcomingEvents.map((event) => {
                            const trail = trails.find(t => t.id === event.trailId);
                            return (
                                <View key={event.id} style={styles.eventCard}>
                                    <Ionicons name="calendar" size={20} color={COLORS.primary} style={{ marginTop: 2 }} />
                                    <View style={{ flex: 1, marginLeft: SPACING.md }}>
                                        <View style={[styles.badge, { alignSelf: 'flex-start', marginBottom: SPACING.xs }]}>
                                            <Text style={styles.badgeText}>{event.type || 'geral'}</Text>
                                        </View>
                                        <Text style={styles.eventTitle}>{event.title}</Text>
                                        <Text style={styles.eventTrail}>{trail?.name}</Text>
                                        <Text style={styles.eventDesc}>{event.description}</Text>
                                        <Text style={styles.eventDate}>
                                            {new Date(event.eventDate).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
                                        </Text>
                                    </View>
                                </View>
                            );
                        })}
                    </View>
                </>}

            {/* CTA Section */}
            <View style={styles.ctaSection}>
                <Ionicons name="trail-sign" size={48} color={COLORS.white} />
                <Text style={styles.ctaTitle}>Pronto para Aventurar-se?</Text>
                <Text style={styles.ctaSubtitle}>
                    Crie sua conta para favoritar trilhas, avaliar caminhos e receber notificações de eventos
                </Text>
                <TouchableOpacity
                    style={styles.ctaButton}
                    onPress={() => onNavigate('Perfil')}
                >
                    <Text style={styles.ctaButtonText}>Criar Conta Grátis</Text>
                </TouchableOpacity>
            </View>

            <View style={{ height: 100 }} />
        </ScrollView>
    );
}

function getDifficultyStyle(d: string) {
    if (d === 'fácil') return { backgroundColor: COLORS.primaryBg };
    if (d === 'moderada') return { backgroundColor: COLORS.borderLight };
    return { backgroundColor: COLORS.redBg };
}

function getDifficultyTextStyle(d: string) {
    if (d === 'fácil') return { color: COLORS.primary };
    if (d === 'moderada') return { color: COLORS.textSecondary };
    return { color: COLORS.red };
}
