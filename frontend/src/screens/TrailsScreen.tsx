import React, { useState, useEffect } from 'react';
import {
    View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/TrailsScreenStyles';

type Props = {
    onNavigate: (screen: string, params?: any) => void;
};

const API_URL = 'https://teresopolis-trails-1.onrender.com';
const difficulties = ['all', 'fácil', 'moderada', 'difícil'] as const;

export default function TrailsScreen({ onNavigate }: Props) {
    const [difficultyFilter, setDifficultyFilter] = useState('all');
    const [trails, setTrails] = useState<any[]>([]);
    const [parks, setParks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [ts, ps] = await Promise.all([
                    fetch(`${API_URL}/trails`).then(r => r.json()),
                    fetch(`${API_URL}/parks`).then(r => r.json())
                ]);
                setTrails(Array.isArray(ts) ? ts : []);
                setParks(Array.isArray(ps) ? ps : []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    let filtered = [...trails];
    if (difficultyFilter !== 'all') {
        filtered = filtered.filter(t => t.difficulty === difficultyFilter);
    }
    filtered.sort((a, b) => (b.rating || 5) - (a.rating || 5));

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

            {loading ? <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} /> :
                <>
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
                                <Image source={{ uri: trail.image || 'https://images.unsplash.com/photo-1604766038176-736d6d72d652?w=800' }} style={styles.cardImage} />
                                <View style={styles.cardContent}>
                                    <View style={styles.cardHeader}>
                                        <Text style={styles.cardTitle} numberOfLines={1}>{trail.name}</Text>
                                        <View style={[styles.badge, getDiffStyle(trail.difficulty)]}>
                                            <Text style={[styles.badgeText, getDiffTextStyle(trail.difficulty)]}>{trail.difficulty || 'moderada'}</Text>
                                        </View>
                                    </View>
                                    <Text style={styles.cardPark}>{park?.name || 'Parque Desconhecido'}</Text>
                                    <Text style={styles.cardDesc} numberOfLines={2}>{trail.description}</Text>
                                    <Text style={styles.cardMeta}>
                                        {trail.distance} km • {Math.floor((trail.duration || 0) / 60)}h {(trail.duration || 0) % 60}min • ↑ {trail.elevation || 0}m
                                    </Text>
                                    <View style={styles.cardFooter}>
                                        <View style={styles.ratingRow}>
                                            <Ionicons name="star" size={14} color={COLORS.yellow} />
                                            <Text style={styles.ratingText}>{(trail.rating || 5).toFixed(1)}</Text>
                                            <Text style={styles.reviewCount}>({trail.reviewCount || 0})</Text>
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
                </>}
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
