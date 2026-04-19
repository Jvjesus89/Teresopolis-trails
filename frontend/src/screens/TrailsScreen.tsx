import React, { useState } from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, Image
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/TrailsScreenStyles';
import { trails, parks } from '../data/mockData';

type Props = {
    onNavigate: (screen: string, params?: any) => void;
};

const difficulties = ['all', 'fácil', 'moderada', 'difícil'] as const;

export default function TrailsScreen({ onNavigate }: Props) {
    const [difficultyFilter, setDifficultyFilter] = useState('all');

    let filtered = [...trails];
    if (difficultyFilter !== 'all') {
        filtered = filtered.filter(t => t.difficulty === difficultyFilter);
    }
    filtered.sort((a, b) => b.rating - a.rating);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <Text style={styles.title}>Trilhas</Text>
                <Text style={styles.subtitle}>Explore nossa coleção completa de trilhas</Text>
            </View>

            {/* Filters */}
            <View style={styles.filterRow}>
                {difficulties.map(d => (
                    <TouchableOpacity
                        key={d}
                        style={[styles.filterChip, difficultyFilter === d && styles.filterChipActive]}
                        onPress={() => setDifficultyFilter(d)}
                    >
                        <Text style={[styles.filterChipText, difficultyFilter === d && styles.filterChipTextActive]}>
                            {d === 'all' ? 'Todas' : d}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.resultCount}>
                Mostrando {filtered.length} {filtered.length === 1 ? 'trilha' : 'trilhas'}
            </Text>

            {filtered.map(trail => {
                const park = parks.find(p => p.id === trail.parkId);
                return (
                    <TouchableOpacity
                        key={trail.id}
                        style={styles.card}
                        activeOpacity={0.7}
                        onPress={() => onNavigate('TrailDetail', { trailId: trail.id })}
                    >
                        <Image source={{ uri: trail.image }} style={styles.cardImage} />
                        <View style={styles.cardContent}>
                            <View style={styles.cardHeader}>
                                <Text style={styles.cardTitle} numberOfLines={1}>{trail.name}</Text>
                                <View style={[styles.badge, getDiffStyle(trail.difficulty)]}>
                                    <Text style={[styles.badgeText, getDiffTextStyle(trail.difficulty)]}>{trail.difficulty}</Text>
                                </View>
                            </View>
                            <Text style={styles.cardPark}>{park?.name}</Text>
                            <Text style={styles.cardDesc} numberOfLines={2}>{trail.description}</Text>
                            <Text style={styles.cardMeta}>
                                {trail.distance} km • {Math.floor(trail.duration / 60)}h {trail.duration % 60}min • ↑ {trail.elevation}m
                            </Text>
                            <View style={styles.cardFooter}>
                                <View style={styles.ratingRow}>
                                    <Ionicons name="star" size={14} color={COLORS.yellow} />
                                    <Text style={styles.ratingText}>{trail.rating}</Text>
                                    <Text style={styles.reviewCount}>({trail.reviewCount})</Text>
                                </View>
                                <View style={styles.detailBtn}>
                                    <Text style={styles.detailBtnText}>Ver Detalhes</Text>
                                </View>
                            </View>
                        </View>
                    </TouchableOpacity>
                );
            })}

            {filtered.length === 0 && (
                <View style={styles.emptyState}>
                    <Text style={styles.emptyText}>Nenhuma trilha encontrada com os filtros selecionados.</Text>
                </View>
            )}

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

