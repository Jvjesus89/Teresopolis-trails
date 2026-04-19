import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/ProfileScreenStyles';
import { trails, parks, reviews, events } from '../data/mockData';

type Props = {
    onNavigate: (screen: string, params?: any) => void;
    user: any;
    onLogout?: () => void;
};

export default function ProfileScreen({ onNavigate, user, onLogout }: Props) {
    const [activeTab, setActiveTab] = useState<'favorites' | 'reviews' | 'notifications'>('favorites');

    // Currently mocked favorite trails since db doesn't persist favorites yet for user, 
    // but we dynamically use name and email from the actual user!
    const mockFavorites = ['t1', 't2'];
    const favoriteTrails = trails.filter(t => mockFavorites.includes(t.id));
    const userReviews = reviews.filter(r => r.userId === user.id); // works dynamically if we have user IDs matched!

    // Generate notifications from favorite trails events
    const notifications = mockFavorites.flatMap(trailId => {
        return events.filter(e => e.trailId === trailId).map(event => ({
            id: `n${event.id}`,
            message: `Novo evento na trilha favoritada: ${event.title}`,
            eventId: event.id,
            trailId: event.trailId,
            date: event.date,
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
                {activeTab === 'favorites' && (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>Trilhas Favoritas</Text>
                        {favoriteTrails.length > 0 ? favoriteTrails.map(trail => {
                            const park = parks.find(p => p.id === trail.parkId);
                            return (
                                <TouchableOpacity
                                    key={trail.id} style={styles.trailItem} activeOpacity={0.7}
                                    onPress={() => onNavigate('TrailDetail', { trailId: trail.id })}
                                >
                                    <Image source={{ uri: trail.image }} style={styles.trailThumb} />
                                    <View style={{ flex: 1 }}>
                                        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                                            <Text style={styles.trailName} numberOfLines={1}>{trail.name}</Text>
                                            <View style={[styles.badge, getDiffStyle(trail.difficulty)]}>
                                                <Text style={[styles.badgeText, getDiffTextStyle(trail.difficulty)]}>{trail.difficulty}</Text>
                                            </View>
                                        </View>
                                        <Text style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: 4 }}>{park?.name}</Text>
                                        <Text style={{ fontSize: 11, color: COLORS.textMuted, marginBottom: SPACING.sm }}>
                                            {trail.distance} km • {Math.floor(trail.duration / 60)}h {trail.duration % 60}min
                                        </Text>
                                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                            <Ionicons name="star" size={12} color={COLORS.yellow} />
                                            <Text style={{ fontWeight: FONTS.semibold, fontSize: 12 }}>{trail.rating}</Text>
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
                            const trail = trails.find(t => t.id === review.trailId);
                            const park = trail ? parks.find(p => p.id === trail.parkId) : null;
                            return (
                                <View key={review.id} style={styles.reviewItem}>
                                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 }}>
                                        <Text style={{ fontWeight: FONTS.semibold, color: COLORS.primary }}>{trail?.name}</Text>
                                        <View style={{ flexDirection: 'row', gap: 2 }}>
                                            {[1, 2, 3, 4, 5].map(i => (
                                                <Ionicons key={i} name={i <= review.rating ? 'star' : 'star-outline'} size={12} color={i <= review.rating ? COLORS.yellow : COLORS.textLight} />
                                            ))}
                                        </View>
                                    </View>
                                    <Text style={{ fontSize: 12, color: COLORS.textMuted, marginBottom: SPACING.sm }}>{park?.name}</Text>
                                    <Text style={{ fontSize: 13, color: COLORS.textSecondary, lineHeight: 18, marginBottom: SPACING.sm }}>{review.comment}</Text>
                                    <Text style={{ fontSize: 11, color: COLORS.textMuted }}>{new Date(review.date).toLocaleDateString('pt-BR')}</Text>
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
                            const event = events.find(e => e.id === notif.eventId);
                            const trail = event ? trails.find(t => t.id === event.trailId) : null;
                            return (
                                <View key={notif.id} style={[styles.notifItem, { backgroundColor: COLORS.blueBg, borderColor: '#BFDBFE' }]}>
                                    <Ionicons name="notifications" size={18} color={COLORS.blue} style={{ marginTop: 2 }} />
                                    <View style={{ flex: 1, marginLeft: SPACING.md }}>
                                        <Text style={{ fontWeight: FONTS.medium, color: COLORS.text, marginBottom: 4 }}>{notif.message}</Text>
                                        {trail && (
                                            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: 4 }}>
                                                <Ionicons name="location" size={12} color={COLORS.textMuted} />
                                                <Text style={{ fontSize: 12, color: COLORS.textMuted }}>{trail.name}</Text>
                                            </View>
                                        )}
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
                                    Favorite trilhas para receber notificações sobre eventos
                                </Text>
                            </View>
                        )}
                    </View>
                )}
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

