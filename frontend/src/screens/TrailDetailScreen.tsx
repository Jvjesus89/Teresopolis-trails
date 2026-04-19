import React from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, ImageBackground, Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/TrailDetailScreenStyles';
import { trails, parks, reviews, events } from '../data/mockData';

type Props = {
    trailId: string;
    onBack: () => void;
    onNavigate: (screen: string, params?: any) => void;
};

export default function TrailDetailScreen({ trailId, onBack, onNavigate }: Props) {
    const trail = trails.find(t => t.id === trailId);
    const park = trail ? parks.find(p => p.id === trail.parkId) : null;
    const trailReviews = reviews.filter(r => r.trailId === trailId);
    const trailEvents = events.filter(e => e.trailId === trailId);

    if (!trail || !park) {
        return (
            <View style={styles.centered}>
                <Text style={styles.errorText}>Trilha não encontrada</Text>
                <TouchableOpacity style={styles.backBtn} onPress={onBack}>
                    <Text style={styles.backBtnText}>Voltar para Trilhas</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const getDiffBadge = () => {
        if (trail.difficulty === 'fácil') return { bg: COLORS.primaryBg, text: COLORS.primary };
        if (trail.difficulty === 'moderada') return { bg: COLORS.borderLight, text: COLORS.textSecondary };
        return { bg: COLORS.redBg, text: COLORS.red };
    };
    const diffStyle = getDiffBadge();

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Hero */}
            <ImageBackground source={{ uri: trail.image }} style={styles.hero}>
                <View style={styles.heroGradient} />
                <TouchableOpacity style={styles.heroBackBtn} onPress={onBack}>
                    <Ionicons name="chevron-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
            </ImageBackground>

            {/* Info Card overlapping hero */}
            <View style={styles.infoCard}>
                <View style={styles.infoCardHeader}>
                    <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.xs }}>
                            <Text style={styles.trailName}>{trail.name}</Text>
                            <View style={[styles.badge, { backgroundColor: diffStyle.bg }]}>
                                <Text style={[styles.badgeText, { color: diffStyle.text }]}>{trail.difficulty}</Text>
                            </View>
                        </View>
                        <TouchableOpacity
                            style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: SPACING.sm }}
                            onPress={() => onNavigate('ParkDetail', { parkId: park.id })}
                        >
                            <Ionicons name="location" size={14} color={COLORS.textMuted} />
                            <Text style={styles.parkLink}>{park.name}</Text>
                        </TouchableOpacity>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <Ionicons name="star" size={16} color={COLORS.yellow} />
                            <Text style={styles.ratingBig}>{trail.rating}</Text>
                            <Text style={styles.reviewCountSmall}>({trail.reviewCount} avaliações)</Text>
                        </View>
                    </View>
                </View>
            </View>

            <View style={styles.content}>
                {/* Stats Grid */}
                <View style={styles.statsCard}>
                    <Text style={styles.cardTitle}>Informações da Trilha</Text>
                    <View style={styles.statsGrid}>
                        <View style={styles.statItem}>
                            <Ionicons name="location-outline" size={22} color={COLORS.primary} />
                            <Text style={styles.statValue}>{trail.distance}</Text>
                            <Text style={styles.statLabel}>km</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Ionicons name="time-outline" size={22} color={COLORS.primary} />
                            <Text style={styles.statValue}>{Math.floor(trail.duration / 60)}h {trail.duration % 60}m</Text>
                            <Text style={styles.statLabel}>duração</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Ionicons name="trending-up" size={22} color={COLORS.primary} />
                            <Text style={styles.statValue}>{trail.elevation}</Text>
                            <Text style={styles.statLabel}>m elevação</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Ionicons name="alert-circle-outline" size={22} color={COLORS.primary} />
                            <Text style={[styles.statValue, { fontSize: 16, textTransform: 'capitalize' }]}>{trail.difficulty}</Text>
                            <Text style={styles.statLabel}>nível</Text>
                        </View>
                    </View>
                    <Text style={styles.descTitle}>Descrição</Text>
                    <Text style={styles.descText}>{trail.description}</Text>
                </View>

                {/* Events */}
                {trailEvents.length > 0 && (
                    <View style={styles.sectionCard}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.lg }}>
                            <Ionicons name="calendar" size={18} color={COLORS.text} />
                            <Text style={styles.cardTitle}>Eventos e Avisos</Text>
                        </View>
                        {trailEvents.map(event => (
                            <View key={event.id} style={styles.eventItem}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs }}>
                                    <View style={[styles.badge, { alignSelf: 'flex-start' }]}>
                                        <Text style={styles.badgeText}>{event.type}</Text>
                                    </View>
                                    <Text style={{ fontSize: 12, color: COLORS.textMuted }}>
                                        {new Date(event.date).toLocaleDateString('pt-BR')}
                                    </Text>
                                </View>
                                <Text style={{ fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: 4 }}>{event.title}</Text>
                                <Text style={{ fontSize: 13, color: COLORS.textSecondary }}>{event.description}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Reviews */}
                <View style={styles.sectionCard}>
                    <Text style={styles.cardTitle}>Avaliações</Text>
                    {trailReviews.length > 0 ? trailReviews.map(review => (
                        <View key={review.id} style={styles.reviewItem}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs }}>
                                <Text style={{ fontWeight: FONTS.semibold, color: COLORS.text }}>{review.userName}</Text>
                                <Text style={{ fontSize: 12, color: COLORS.textMuted }}>
                                    {new Date(review.date).toLocaleDateString('pt-BR')}
                                </Text>
                            </View>
                            <View style={{ flexDirection: 'row', gap: 2, marginBottom: SPACING.sm }}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <Ionicons
                                        key={i}
                                        name={i <= review.rating ? 'star' : 'star-outline'}
                                        size={14}
                                        color={i <= review.rating ? COLORS.yellow : COLORS.textLight}
                                    />
                                ))}
                            </View>
                            <Text style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 20 }}>{review.comment}</Text>
                        </View>
                    )) : (
                        <Text style={{ color: COLORS.textMuted, textAlign: 'center', paddingVertical: SPACING.xxl }}>
                            Nenhuma avaliação ainda. Seja o primeiro!
                        </Text>
                    )}
                </View>

                {/* Dicas */}
                <View style={styles.sectionCard}>
                    <Text style={styles.cardTitle}>Dicas Importantes</Text>
                    {['Leve água suficiente (mínimo 1L por pessoa)',
                        'Use protetor solar e repelente',
                        'Informe alguém sobre seu roteiro',
                        'Respeite a natureza e não deixe lixo'].map((tip, i) => (
                            <View key={i} style={{ flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.md }}>
                                <Ionicons name="alert-circle" size={18} color={COLORS.orange} />
                                <Text style={{ fontSize: 13, color: COLORS.textSecondary, flex: 1 }}>{tip}</Text>
                            </View>
                        ))}
                </View>
            </View>

            <View style={{ height: 100 }} />
        </ScrollView>
    );
}

