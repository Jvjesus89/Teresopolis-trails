import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/EventsScreenStyles';

type Props = { onNavigate: (screen: string, params?: any) => void };

const API_URL = 'https://teresopolis-trails-1.onrender.com';
const eventTypes = ['all', 'manutenção', 'evento especial', 'alerta', 'grupo de caminhada'] as const;

function getEventColor(type: string) {
    switch (type) {
        case 'manutenção': return { bg: COLORS.orangeBg, text: '#9A3412', border: '#FDBA74' };
        case 'evento especial': return { bg: COLORS.purpleBg, text: '#6B21A8', border: '#D8B4FE' };
        case 'alerta': return { bg: COLORS.redBg, text: '#991B1B', border: '#FCA5A5' };
        case 'grupo de caminhada': return { bg: COLORS.blueBg, text: '#1E40AF', border: '#93C5FD' };
        default: return { bg: COLORS.borderLight, text: COLORS.textSecondary, border: COLORS.border };
    }
}

export default function EventsScreen({ onNavigate }: Props) {
    const [typeFilter, setTypeFilter] = useState('all');
    const [events, setEvents] = useState<any[]>([]);
    const [trails, setTrails] = useState<any[]>([]);
    const [parks, setParks] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [es, ts, ps] = await Promise.all([
                    fetch(`${API_URL}/events`).then(r => r.json()),
                    fetch(`${API_URL}/trails`).then(r => r.json()),
                    fetch(`${API_URL}/parks`).then(r => r.json())
                ]);
                setEvents(Array.isArray(es) ? es : []);
                setTrails(Array.isArray(ts) ? ts : []);
                setParks(Array.isArray(ps) ? ps : []);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    let filtered = [...events];
    if (typeFilter !== 'all') filtered = filtered.filter(e => e.type === typeFilter);
    filtered.sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <Text style={styles.title}>Eventos</Text>
                <Text style={styles.subtitle}>Fique por dentro dos eventos, avisos e atividades nas trilhas</Text>
            </View>

            {/* Filter chips */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
                {eventTypes.map(t => (
                    <TouchableOpacity
                        key={t}
                        style={[styles.filterChip, typeFilter === t && styles.filterChipActive]}
                        onPress={() => setTypeFilter(t)}
                    >
                        <Text style={[styles.filterChipText, typeFilter === t && styles.filterChipTextActive]}>
                            {t === 'all' ? 'Todos' : t}
                        </Text>
                    </TouchableOpacity>
                ))}
            </ScrollView>

            {loading ? <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} /> :
                <>
                    <Text style={styles.resultCount}>
                        Mostrando {filtered.length} {filtered.length === 1 ? 'evento' : 'eventos'}
                    </Text>

                    {filtered.map(event => {
                        const trail = trails.find(t => String(t.id) === String(event.trailId));
                        const park = trail ? parks.find(p => String(p.id) === String(trail.parkId)) : null;
                        const eventDate = new Date(event.eventDate);
                        const isPast = eventDate < new Date();
                        const evColor = getEventColor(event.type);

                        return (
                            <View key={event.id} style={[styles.eventCard, isPast && { opacity: 0.6 }]}>
                                {/* Date Badge */}
                                <View style={styles.dateBadge}>
                                    <Text style={styles.dateDay}>{eventDate.getDate()}</Text>
                                    <Text style={styles.dateMonth}>
                                        {eventDate.toLocaleDateString('pt-BR', { month: 'short' }).toUpperCase()}
                                    </Text>
                                    <Text style={styles.dateYear}>{eventDate.getFullYear()}</Text>
                                </View>

                                {/* Content */}
                                <View style={{ flex: 1 }}>
                                    <View style={{ flexDirection: 'row', gap: SPACING.sm, marginBottom: SPACING.sm, flexWrap: 'wrap' }}>
                                        <View style={[styles.typeBadge, { backgroundColor: evColor.bg, borderColor: evColor.border }]}>
                                            <Text style={[styles.typeBadgeText, { color: evColor.text }]}>{event.type}</Text>
                                        </View>
                                        {isPast && (
                                            <View style={[styles.typeBadge, { backgroundColor: COLORS.borderLight, borderColor: COLORS.border }]}>
                                                <Text style={[styles.typeBadgeText, { color: COLORS.textMuted }]}>Evento passado</Text>
                                            </View>
                                        )}
                                    </View>

                                    <Text style={styles.eventTitle}>{event.title}</Text>

                                    {trail && (
                                        <TouchableOpacity
                                            style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: SPACING.sm }}
                                            onPress={() => onNavigate('TrailDetail', { trailId: trail.id })}
                                        >
                                            <Ionicons name="location" size={13} color={COLORS.primary} />
                                            <Text style={styles.trailLink}>{trail.name} - {park?.name}</Text>
                                        </TouchableOpacity>
                                    )}

                                    <Text style={styles.eventDesc}>{event.description}</Text>

                                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: SPACING.sm }}>
                                        <Ionicons name="calendar-outline" size={14} color={COLORS.textMuted} />
                                        <Text style={styles.eventDateText}>
                                            {eventDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                                        </Text>
                                    </View>
                                </View>
                            </View>
                        );
                    })}

                    {filtered.length === 0 && (
                        <View style={styles.emptyState}>
                            <Ionicons name="calendar-outline" size={48} color={COLORS.textLight} />
                            <Text style={styles.emptyText}>Nenhum evento encontrado com os filtros selecionados.</Text>
                        </View>
                    )}
                </>}
            <View style={{ height: 100 }} />
        </ScrollView>
    );
}
