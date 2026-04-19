import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';
import { styles } from '../styles/ParksScreenStyles';
import { parks, trails } from '../data/mockData';

type Props = { onNavigate: (screen: string, params?: any) => void };

export default function ParksScreen({ onNavigate }: Props) {
    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <Text style={styles.title}>Parques Naturais</Text>
                <Text style={styles.subtitle}>Descubra os parques e áreas de preservação da região</Text>
            </View>

            {parks.map(park => {
                const parkTrails = trails.filter(t => t.parkId === park.id);
                return (
                    <TouchableOpacity
                        key={park.id} style={styles.card} activeOpacity={0.7}
                        onPress={() => onNavigate('ParkDetail', { parkId: park.id })}
                    >
                        <Image source={{ uri: park.image }} style={styles.cardImage} />
                        <View style={styles.cardContent}>
                            <Text style={styles.parkName}>{park.name}</Text>
                            <View style={styles.locationRow}>
                                <Ionicons name="location" size={14} color={COLORS.textMuted} />
                                <Text style={styles.locationText}>{park.location}</Text>
                            </View>
                            <Text style={styles.desc} numberOfLines={3}>{park.description}</Text>
                            <View style={styles.infoRow}>
                                <Text style={styles.infoLabel}>Horário:</Text>
                                <Text style={styles.infoValue}>{park.openingHours}</Text>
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

