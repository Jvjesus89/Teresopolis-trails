import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, ImageBackground, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/ParkDetailScreenStyles';
import { parks, trails } from '../data/mockData';

type Props = { parkId: string; onBack: () => void; onNavigate: (screen: string, params?: any) => void };

export default function ParkDetailScreen({ parkId, onBack, onNavigate }: Props) {
    const park = parks.find(p => p.id === parkId);
    const parkTrails = trails.filter(t => t.parkId === parkId);

    if (!park) {
        return (
            <View style={styles.centered}>
                <Text style={{ fontSize: 18, marginBottom: SPACING.lg }}>Parque não encontrado</Text>
                <TouchableOpacity style={styles.primaryBtn} onPress={onBack}>
                    <Text style={styles.primaryBtnText}>Voltar para Parques</Text>
                </TouchableOpacity>
            </View>
        );
    }

    const avgRating = parkTrails.length > 0
        ? (parkTrails.reduce((s, t) => s + t.rating, 0) / parkTrails.length).toFixed(1)
        : '0';
    const totalReviews = parkTrails.reduce((s, t) => s + t.reviewCount, 0);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Hero */}
            <ImageBackground source={{ uri: park.image }} style={styles.hero}>
                <View style={styles.heroGradient} />
                <TouchableOpacity style={styles.heroBackBtn} onPress={onBack}>
                    <Ionicons name="chevron-back" size={24} color={COLORS.white} />
                </TouchableOpacity>
                <View style={styles.heroContent}>
                    <Text style={styles.heroTitle}>{park.name}</Text>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                        <Ionicons name="location" size={16} color="rgba(255,255,255,0.9)" />
                        <Text style={styles.heroLocation}>{park.location}</Text>
                    </View>
                </View>
            </ImageBackground>

            <View style={styles.content}>
                {/* About */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Sobre o Parque</Text>
                    <Text style={styles.descText}>{park.description}</Text>
                </View>

                {/* Trails */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Trilhas Disponíveis ({parkTrails.length})</Text>
                    {parkTrails.map(trail => (
                        <TouchableOpacity
                            key={trail.id} style={styles.trailItem} activeOpacity={0.7}
                            onPress={() => onNavigate('TrailDetail', { trailId: trail.id })}
                        >
                            <Image source={{ uri: trail.image }} style={styles.trailThumb} />
                            <View style={{ flex: 1 }}>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 }}>
                                    <Text style={styles.trailName} numberOfLines={1}>{trail.name}</Text>
                                    <View style={[styles.badge, getDiffStyle(trail.difficulty)]}>
                                        <Text style={[styles.badgeText, getDiffTextStyle(trail.difficulty)]}>{trail.difficulty}</Text>
                                    </View>
                                </View>
                                <Text style={styles.trailDesc} numberOfLines={2}>{trail.description}</Text>
                                <Text style={styles.trailMeta}>
                                    {trail.distance} km • {Math.floor(trail.duration / 60)}h {trail.duration % 60}min • ↑ {trail.elevation}m
                                </Text>
                                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                                        <Ionicons name="star" size={14} color={COLORS.yellow} />
                                        <Text style={{ fontWeight: FONTS.semibold, fontSize: 13 }}>{trail.rating}</Text>
                                        <Text style={{ fontSize: 12, color: COLORS.textMuted }}>({trail.reviewCount})</Text>
                                    </View>
                                    <Text style={{ color: COLORS.primary, fontWeight: FONTS.semibold, fontSize: 13 }}>Ver Trilha</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Info Sidebar */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Informações</Text>
                    <View style={styles.infoItem}>
                        <Ionicons name="time" size={18} color={COLORS.primary} />
                        <View style={{ marginLeft: SPACING.md }}>
                            <Text style={styles.infoLabel}>Horário de Funcionamento</Text>
                            <Text style={styles.infoValue}>{park.openingHours}</Text>
                        </View>
                    </View>
                    <View style={styles.infoItem}>
                        <Ionicons name="location" size={18} color={COLORS.primary} />
                        <View style={{ marginLeft: SPACING.md }}>
                            <Text style={styles.infoLabel}>Localização</Text>
                            <Text style={styles.infoValue}>{park.location}</Text>
                        </View>
                    </View>
                    {park.contactPhone && (
                        <View style={styles.infoItem}>
                            <Ionicons name="call" size={18} color={COLORS.primary} />
                            <View style={{ marginLeft: SPACING.md }}>
                                <Text style={styles.infoLabel}>Telefone</Text>
                                <Text style={styles.infoValue}>{park.contactPhone}</Text>
                            </View>
                        </View>
                    )}
                    {park.contactEmail && (
                        <View style={styles.infoItem}>
                            <Ionicons name="mail" size={18} color={COLORS.primary} />
                            <View style={{ marginLeft: SPACING.md }}>
                                <Text style={styles.infoLabel}>Email</Text>
                                <Text style={styles.infoValue}>{park.contactEmail}</Text>
                            </View>
                        </View>
                    )}
                </View>

                {/* Stats */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Estatísticas</Text>
                    <View style={styles.statsRow}><Text style={styles.statsLabel}>Trilhas disponíveis</Text><Text style={styles.statsValue}>{parkTrails.length}</Text></View>
                    <View style={styles.statsRow}><Text style={styles.statsLabel}>Avaliações totais</Text><Text style={styles.statsValue}>{totalReviews}</Text></View>
                    <View style={styles.statsRow}>
                        <Text style={styles.statsLabel}>Avaliação média</Text>
                        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <Text style={styles.statsValue}>{avgRating}</Text>
                            <Ionicons name="star" size={16} color={COLORS.yellow} />
                        </View>
                    </View>
                </View>

                {/* Tips */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Dicas para Visitantes</Text>
                    {['Chegue cedo para aproveitar melhor o dia', 'Traga água e lanches',
                        'Use roupas e calçados adequados', 'Respeite as regras do parque',
                        'Não deixe lixo na natureza', 'Mantenha-se nas trilhas sinalizadas'].map((tip, i) => (
                            <Text key={i} style={styles.tipText}>• {tip}</Text>
                        ))}
                </View>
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

