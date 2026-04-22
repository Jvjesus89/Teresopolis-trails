import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/ProfileScreenStyles';

type Props = {
    onNavigate: (screen: string, params?: any) => void;
    user: any;
    onLogout?: () => void;
};

const API_URL = 'https://teresopolis-trails-1.onrender.com';

export default function ProfileScreen({ onNavigate, user, onLogout }: Props) {
    const [activeTab, setActiveTab] = useState<'favorites' | 'reviews' | 'notifications'>('favorites');
    const [favoriteTrails, setFavoriteTrails] = useState<any[]>([]);
    const [userReviews, setUserReviews] = useState<any[]>([]);
    const [allEvents, setAllEvents] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            try {
                // Fetch favoritos reais
                const favRes = await fetch(`${API_URL}/users/${user.id}/favorites`);
                if (favRes.ok) {
                    const favs = await favRes.json();
                    setFavoriteTrails(Array.isArray(favs) ? favs : []);
                }

                // Fetch reviews reais
                const revRes = await fetch(`${API_URL}/users/${user.id}/feedbacks`);
                if (revRes.ok) {
                    const revs = await revRes.json();
                    setUserReviews(Array.isArray(revs) ? revs : []);
                }

                // Fetch eventos para cruzar com trilhas favoritas
                const evRes = await fetch(`${API_URL}/events`);
                if (evRes.ok) {
                    const evs = await evRes.json();
                    setAllEvents(Array.isArray(evs) ? evs : []);
                }
            } catch (e) {
                console.error("Erro carregando profile data", e);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, [user.id]);

    // Cruza trilhas favoritas com os eventos na base
    const notifications = favoriteTrails.flatMap(trail => {
        return allEvents.filter(e => String(e.trailId) === String(trail.id)).map(event => ({
            id: `n${event.id}`,
            message: `Novo evento na trilha favoritada: ${event.title}`,
            eventId: event.id,
            trailId: event.trailId,
            date: event.eventDate,
            read: false,
        }));
    });

    const tabs = [
        { key: 'favorites' as const, label: 'Favoritos' },
        { key: 'reviews' as const, label: 'Avaliações' },
        { key: 'notifications' as const, label: 'Notificações' },
    ];

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Profile Header */}
            <View style={styles.profileCard}>
                <View style={styles.avatarRow}>
                    <View style={styles.avatar}>
                        <Ionicons name="person" size={32} color={COLORS.primary} />
                    </View>
                    <View style={{ flex: 1 }}>
                        <Text style={styles.userName}>{user.name}</Text>
                        <Text style={styles.userEmail}>{user.email}</Text>
                    </View>
                </View>
                <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
                    <Text style={styles.logoutBtnText}>Sair da Conta</Text>
                </TouchableOpacity>
            </View>

            {/* Stats */}
            <View style={styles.statsRow}>
                <View style={styles.statCard}>
                    <Ionicons name="heart" size={24} color={COLORS.red} />
                    <Text style={styles.statNumber}>{favoriteTrails.length}</Text>
                    <Text style={styles.statLabel}>Trilhas Favoritas</Text>
                </View>
                <View style={styles.statCard}>
                    <Ionicons name="star" size={24} color={COLORS.yellow} />
                    <Text style={styles.statNumber}>{userReviews.length}</Text>
                    <Text style={styles.statLabel}>Avaliações Feitas</Text>
                </View>
                <View style={styles.statCard}>
                    <Ionicons name="notifications" size={24} color={COLORS.blue} />
                    <Text style={styles.statNumber}>{notifications.length}</Text>
                    <Text style={styles.statLabel}>Notificações</Text>
                </View>
            </View>

            {/* Tab Switcher */}
            <View style={styles.tabRow}>
                {tabs.map(tab => (
                    <TouchableOpacity
                        key={tab.key}
                        style={[styles.tab, activeTab === tab.key && styles.tabActive]}
                        onPress={() => setActiveTab(tab.key)}
                    >
                        <Text style={[styles.tabText, activeTab === tab.key && styles.tabTextActive]}>{tab.label}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Tab Content */}
            <View style={styles.content}>
                {loading ? <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 20 }} /> : (
                    <>
                        {activeTab === 'favorites' && (
                            <View style={styles.card}>
                                <Text style={styles.cardTitle}>Trilhas Favoritas</Text>
                                {favoriteTrails.length > 0 ? favoriteTrails.map(trail => {
                                    return (
                                        <TouchableOpacity
                                            key={trail.id} style={styles.trailItem} activeOpacity={0.7}
                                            onPress={() => onNavigate('TrailDetail', { trailId: trail.id })}
                                        >
                                            <Image source={{ uri: trail.image || 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800' }} style={styles.trailThumb} />
                                            <View style={{ flex: 1 }}>
                                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                                                    <Text style={styles.trailName} numberOfLines={1}>{trail.name}</Text>
                                                    <View style={[styles.badge, getDiffStyle(trail.difficulty)]}>
                                                        <Text style={[styles.badgeText, getDiffTextStyle(trail.difficulty)]}>{trail.difficulty || 'moderada'}</Text>
                                                    </View>
                                                </View>
                                                <Text style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 4 }}>{trail.park?.name}</Text>
                                                <Text style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: SPACING.sm }}>
                                                    {trail.distance} km • {Math.floor((trail.duration || 0) / 60)}h {(trail.duration || 0) % 60}min
                                                </Text>
                                                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                                    <Ionicons name="star" size={12} color={COLORS.yellow} />
                                                    <Text style={{ fontWeight: FONTS.semibold, fontSize: 12 }}>{(trail.rating || 5).toFixed(1)}</Text>
                                                </View>
                                            </View>
                                        </TouchableOpacity>
                                    );
                                }) : (
                                    <View style={styles.emptyState}>
                                        <Ionicons name="heart-outline" size={48} color={COLORS.textLight} />
                                        <Text style={styles.emptyText}>Você ainda não favoritou nenhuma trilha</Text>
                                        <TouchableOpacity style={styles.emptyBtn} onPress={() => onNavigate('Trilhas')}>
                                            <Text style={styles.emptyBtnText}>Explorar Trilhas</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        )}

                        {activeTab === 'reviews' && (
                            <View style={styles.card}>
                                <Text style={styles.cardTitle}>Minhas Avaliações</Text>
                                {userReviews.length > 0 ? userReviews.map(review => {
                                    const trailName = review.trail?.name || 'Trilha Sem Nome';
                                    return (
                                        <View key={review.id} style={styles.reviewItem}>
                                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                                                <Text style={{ fontWeight: FONTS.semibold, color: COLORS.primary }}>{trailName}</Text>
                                                <View style={{ flexDirection: 'row', gap: 2 }}>
                                                    {[1, 2, 3, 4, 5].map(i => (
                                                        <Ionicons key={i} name={i <= review.rating ? 'star' : 'star-outline'} size={12} color={i <= review.rating ? COLORS.yellow : COLORS.textLight} />
                                                    ))}
                                                </View>
                                            </View>
                                            <Text style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 18, marginBottom: SPACING.sm }}>{review.comments}</Text>
                                            <Text style={{ fontSize: 11, color: COLORS.textMuted }}>{new Date(review.createdAt).toLocaleDateString('pt-BR')}</Text>
                                        </View>
                                    );
                                }) : (
                                    <View style={styles.emptyState}>
                                        <Ionicons name="star-outline" size={48} color={COLORS.textLight} />
                                        <Text style={styles.emptyText}>Você ainda não fez nenhuma avaliação</Text>
                                        <TouchableOpacity style={styles.emptyBtn} onPress={() => onNavigate('Trilhas')}>
                                            <Text style={styles.emptyBtnText}>Explorar Trilhas</Text>
                                        </TouchableOpacity>
                                    </View>
                                )}
                            </View>
                        )}

                        {activeTab === 'notifications' && (
                            <View style={styles.card}>
                                <Text style={styles.cardTitle}>Notificações</Text>
                                {notifications.length > 0 ? notifications.map(notif => {
                                    return (
                                        <View key={notif.id} style={[styles.notifItem, { backgroundColor: COLORS.blueBg, borderColor: '#BFDBFE' }]}>
                                            <Ionicons name="notifications" size={18} color={COLORS.blue} style={{ marginTop: 2 }} />
                                            <View style={{ flex: 1, marginLeft: SPACING.md }}>
                                                <Text style={{ fontWeight: FONTS.medium, color: COLORS.text, marginBottom: 4 }}>{notif.message}</Text>
                                                <Text style={{ fontSize: 11, color: COLORS.textMuted }}>
                                                    {new Date(notif.date).toLocaleDateString('pt-BR')}
                                                </Text>
                                            </View>
                                        </View>
                                    );
                                }) : (
                                    <View style={styles.emptyState}>
                                        <Ionicons name="notifications-outline" size={48} color={COLORS.textLight} />
                                        <Text style={styles.emptyText}>Nenhuma notificação ainda</Text>
                                        <Text style={{ fontSize: 12, color: COLORS.textMuted, textAlign: 'center' }}>
                                            Favorite trilhas no app para receber notificações
                                        </Text>
                                    </View>
                                )}
                            </View>
                        )}
                    </>)}
            </View>

            <View style={{ height: 100 }} />
        </ScrollView>
    );
}

function getDiffStyle(d: string) {
    if (d === 'fácil') return { backgroundColor: COLORS.primaryBg };
    if (d === 'moderada') return { backgroundColor: COLORS.borderLight };
    return { backgroundColor: COLORS.redBg };
}
function getDiffTextStyle(d: string) {
    if (d === 'fácil') return { color: COLORS.primary };
    if (d === 'moderada') return { color: COLORS.textSecondary };
    return { color: COLORS.red };
}
