import { StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    header: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg, marginBottom: SPACING.md },
    title: { fontSize: 28, fontWeight: FONTS.bold, color: COLORS.text },
    subtitle: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },

    filterRow: {
        flexDirection: 'row', paddingHorizontal: SPACING.lg, marginBottom: SPACING.lg, gap: SPACING.sm,
    },
    filterChip: {
        paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: RADIUS.full,
        borderWidth: 1, borderColor: COLORS.border, backgroundColor: COLORS.white,
    },
    filterChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    filterChipText: { fontSize: 13, color: COLORS.textSecondary, textTransform: 'capitalize' },
    filterChipTextActive: { color: COLORS.white, fontWeight: FONTS.semibold },

    resultCount: { paddingHorizontal: SPACING.lg, marginBottom: SPACING.lg, fontSize: 13, color: COLORS.textMuted },

    card: {
        marginHorizontal: SPACING.lg, marginBottom: SPACING.lg,
        borderRadius: RADIUS.lg, overflow: 'hidden',
        backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border,
        elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4,
    },
    cardImage: { width: '100%', height: 160 },
    cardContent: { padding: SPACING.lg },
    cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SPACING.xs },
    cardTitle: { fontSize: 17, fontWeight: FONTS.semibold, color: COLORS.text, flex: 1, marginRight: SPACING.sm },
    cardPark: { fontSize: 13, color: COLORS.textMuted, marginBottom: SPACING.xs },
    cardDesc: { fontSize: 13, color: COLORS.textSecondary, marginBottom: SPACING.sm, lineHeight: 18 },
    cardMeta: { fontSize: 12, color: COLORS.textMuted, marginBottom: SPACING.md },
    cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    ratingText: { fontWeight: FONTS.semibold, fontSize: 14, color: COLORS.text },
    reviewCount: { fontSize: 13, color: COLORS.textMuted },
    detailBtn: { backgroundColor: COLORS.primary, paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: RADIUS.md },
    detailBtnText: { color: COLORS.white, fontWeight: FONTS.semibold, fontSize: 13 },

    badge: { paddingHorizontal: SPACING.sm, paddingVertical: 3, borderRadius: RADIUS.sm },
    badgeText: { fontSize: 11, fontWeight: FONTS.semibold, textTransform: 'capitalize' },

    emptyState: { paddingVertical: SPACING.xxxl * 2, alignItems: 'center' },
    emptyText: { color: COLORS.textMuted, fontSize: 15 },
});
