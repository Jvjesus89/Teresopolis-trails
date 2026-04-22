import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/ParksScreenStyles';

type Props = { onNavigate: (screen: string, params?: any) => void };

const API_URL = 'https://teresopolis-trails-1.onrender.com';

export default function ParksScreen({ onNavigate }: Props) {
    const [parks, setParks] = useState<any[]>([]);
    const [trails, setTrails] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [ps, ts] = await Promise.all([
                    fetch(`${API_URL}/parks`).then(r => r.json()),
                    fetch(`${API_URL}/trails`).then(r => r.json())
                ]);
                setParks(Array.isArray(ps) ? ps : []);
                setTrails(Array.isArray(ts) ? ts : []);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <Text style={styles.title}>Parques Naturais</Text>
                <Text style={styles.subtitle}>Descubra os parques e áreas de preservação da região</Text>
            </View>

            {loading ? <ActivityIndicator size="large" color={COLORS.primary} style={{ marginTop: 40 }} /> :
                parks.map(park => {
                    const parkTrails = trails.filter(t => t.parkId === park.id);
                    return (
                        <TouchableOpacity
                            key={park.id} style={styles.card} activeOpacity={0.7}
                            onPress={() => onNavigate('ParkDetail', { parkId: park.id })}
                        >
                            <Image source={{ uri: park.image || 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800' }} style={styles.cardImage} />
                            <View style={styles.cardContent}>
                                <Text style={styles.parkName}>{park.name}</Text>
                                <View style={styles.locationRow}>
                                    <Ionicons name="location" size={14} color={COLORS.textMuted} />
                                    <Text style={styles.locationText}>{park.location || 'Teresópolis, RJ'}</Text>
                                </View>
                                <Text style={styles.desc} numberOfLines={3}>{park.description}</Text>
                                <View style={styles.infoRow}>
                                    <Text style={styles.infoLabel}>Horário:</Text>
                                    <Text style={styles.infoValue}>{park.openingHours || '8h as 17h'}</Text>
                                </View>
                                {park.contactPhone && (
                                    <View style={styles.contactRow}>
                                        <Ionicons name="call" size={14} color={COLORS.textMuted} />
                                        <Text style={styles.contactText}>{park.contactPhone}</Text>
                                    </View>
                                )}
                                <Text style={styles.trailCount}>
                                    <Text style={{ fontWeight: FONTS.semibold }}>{parkTrails.length}</Text>
                                    {' '}trilha{parkTrails.length !== 1 ? 's' : ''} disponíve{parkTrails.length !== 1 ? 'is' : 'l'}
                                </Text>
                                <View style={styles.detailBtn}>
                                    <Text style={styles.detailBtnText}>Ver Detalhes</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                    );
                })}
            <View style={{ height: 100 }} />
        </ScrollView>
    );
}
