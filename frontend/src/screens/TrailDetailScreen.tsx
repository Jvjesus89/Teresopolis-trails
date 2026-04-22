import React, { useState, useEffect } from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, ImageBackground, Image, ActivityIndicator, TextInput, Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/TrailDetailScreenStyles';

type Props = {
    trailId: string | number;
    onBack: () => void;
    onNavigate: (screen: string, params?: any) => void;
};

const API_URL = 'https://teresopolis-trails-1.onrender.com';

export default function TrailDetailScreen({ trailId, onBack, onNavigate }: Props) {
    const [trail, setTrail] = useState<any>(null);
    const [park, setPark] = useState<any>(null);
    const [trailReviews, setTrailReviews] = useState<any[]>([]);
    const [trailEvents, setTrailEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const [userRating, setUserRating] = useState(0);
    const [userComment, setUserComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    // MOCK UserId for demo auth
    const userId = 2;
    const [isFavorite, setIsFavorite] = useState(false);

    useEffect(() => {
        const load = async () => {
            try {
                const [ts, ps, es, rs, favs] = await Promise.all([
                    fetch(`${API_URL}/trails`).then(r => r.json()),
                    fetch(`${API_URL}/parks`).then(r => r.json()),
                    fetch(`${API_URL}/events`).then(r => r.json()),
                    fetch(`${API_URL}/trails/${trailId}/feedbacks`).then(r => r.json()),
                    fetch(`${API_URL}/users/${userId}/favorites`).then(r => r.json()).catch(() => [])
                ]);
                const t = Array.isArray(ts) ? ts.find((x: any) => String(x.id) === String(trailId)) : null;
                setTrail(t);
                if (t && Array.isArray(ps)) {
                    setPark(ps.find((x: any) => String(x.id) === String(t.parkId)));
                }
                setTrailEvents(Array.isArray(es) ? es.filter((x: any) => String(x.trailId) === String(trailId)) : []);
                setTrailReviews(Array.isArray(rs) ? rs : []);
                setIsFavorite(Array.isArray(favs) && favs.some((f: any) => String(f.id) === String(trailId)));
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [trailId]);

    const toggleFavorite = async () => {
        try {
            const method = isFavorite ? 'DELETE' : 'POST';
            const resp = await fetch(`${API_URL}/users/${userId}/favorites/${trailId}`, { method });
            if (resp.ok) setIsFavorite(!isFavorite);
        } catch (e) {
            console.error(e);
        }
    };

    const submitReview = async () => {
        if (userRating === 0) {
            Alert.alert('Atenção', 'Selecione uma nota de 1 a 5 estrelas!');
            return;
        }
        setSubmitting(true);
        try {
            const resp = await fetch(`${API_URL}/trails/${trailId}/feedbacks`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, rating: userRating, comments: userComment })
            });
            if (resp.ok) {
                Alert.alert('Sucesso', 'Sua avaliação foi enviada!');
                setUserRating(0);
                setUserComment('');
                const newReview = await resp.json();
                setTrailReviews([newReview, ...trailReviews]);
            } else {
                Alert.alert('Erro', 'Não foi possível salvar sua avaliação.');
            }
        } catch (e) {
            console.error(e);
            Alert.alert('Falha', 'Certifique-se de estar conectado.');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <View style={styles.centered}><ActivityIndicator size="large" color={COLORS.primary} /></View>;
    }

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
            <ImageBackground source={{ uri: trail.image || 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800' }} style={styles.hero}>
                <View style={styles.heroGradient} />
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: SPACING.lg, marginTop: 40 }}>
                    <TouchableOpacity style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: 8, borderRadius: RADIUS.full }} onPress={onBack}>
                        <Ionicons name="chevron-back" size={24} color={COLORS.white} />
                    </TouchableOpacity>
                    <TouchableOpacity style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: 8, borderRadius: RADIUS.full }} onPress={toggleFavorite}>
                        <Ionicons name={isFavorite ? "heart" : "heart-outline"} size={24} color={isFavorite ? COLORS.red : COLORS.white} />
                    </TouchableOpacity>
                </View>
            </ImageBackground>

            {/* Info Card overlapping hero */}
            <View style={styles.infoCard}>
                <View style={styles.infoCardHeader}>
                    <View style={{ flex: 1 }}>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: SPACING.sm, marginBottom: SPACING.xs }}>
                            <Text style={styles.trailName}>{trail.name}</Text>
                            <View style={[styles.badge, { backgroundColor: diffStyle.bg }]}>
                                <Text style={[styles.badgeText, { color: diffStyle.text }]}>{trail.difficulty || 'moderada'}</Text>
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
                            <Text style={styles.ratingBig}>{(trail.rating || 5).toFixed(1)}</Text>
                            <Text style={styles.reviewCountSmall}>({trail.reviewCount || 0} avaliações)</Text>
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
                            <Text style={styles.statValue}>{Math.floor((trail.duration || 0) / 60)}h {(trail.duration || 0) % 60}m</Text>
                            <Text style={styles.statLabel}>duração</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Ionicons name="trending-up" size={22} color={COLORS.primary} />
                            <Text style={styles.statValue}>{trail.elevation || 0}</Text>
                            <Text style={styles.statLabel}>m elevação</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Ionicons name="alert-circle-outline" size={22} color={COLORS.primary} />
                            <Text style={[styles.statValue, { fontSize: 16, textTransform: 'capitalize' }]}>{trail.difficulty || 'Moderada'}</Text>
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
                                        {new Date(event.eventDate).toLocaleDateString('pt-BR')}
                                    </Text>
                                </View>
                                <Text style={{ fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: 4 }}>{event.title}</Text>
                                <Text style={{ fontSize: 13, color: COLORS.textSecondary }}>{event.description}</Text>
                            </View>
                        ))}
                    </View>
                )}

                {/* Submit Review */}
                <View style={styles.sectionCard}>
                    <Text style={styles.cardTitle}>Deixe sua Avaliação</Text>
                    <View style={{ flexDirection: 'row', gap: 8, marginBottom: SPACING.md }}>
                        {[1, 2, 3, 4, 5].map(i => (
                            <TouchableOpacity key={i} onPress={() => setUserRating(i)}>
                                <Ionicons name={i <= userRating ? 'star' : 'star-outline'} size={32} color={i <= userRating ? COLORS.yellow : COLORS.textLight} />
                            </TouchableOpacity>
                        ))}
                    </View>
                    <TextInput
                        style={{ borderWidth: 1, borderColor: COLORS.borderLight, borderRadius: RADIUS.md, minHeight: 80, padding: SPACING.sm, textAlignVertical: 'top', marginBottom: SPACING.md }}
                        placeholder="Escreva como foi sua experiência..."
                        multiline
                        value={userComment}
                        onChangeText={setUserComment}
                    />
                    <TouchableOpacity
                        style={{ backgroundColor: COLORS.primary, padding: SPACING.md, borderRadius: RADIUS.sm, alignItems: 'center' }}
                        onPress={submitReview}
                    >
                        {submitting ? <ActivityIndicator color={COLORS.white} /> : <Text style={{ color: COLORS.white, fontWeight: FONTS.bold }}>Enviar Avaliação</Text>}
                    </TouchableOpacity>
                </View>

                {/* Reviews */}
                <View style={styles.sectionCard}>
                    <Text style={styles.cardTitle}>Avaliações</Text>
                    {trailReviews.length > 0 ? trailReviews.map(review => {
                        const rName = review.user?.name || review.userName || 'Visitante';
                        return (
                            <View key={review.id} style={styles.reviewItem}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: SPACING.xs }}>
                                    <Text style={{ fontWeight: FONTS.semibold, color: COLORS.text }}>{rName}</Text>
                                    <Text style={{ fontSize: 12, color: COLORS.textMuted }}>
                                        {new Date(review.createdAt || review.date).toLocaleDateString('pt-BR')}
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
                                <Text style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 20 }}>{review.comments || review.comment}</Text>
                            </View>
                        )
                    }) : (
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
