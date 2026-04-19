import { StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    header: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg, marginBottom: SPACING.md },
    title: { fontSize: 28, fontWeight: FONTS.bold, color: COLORS.text },
    subtitle: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
    filterRow: { paddingHorizontal: SPACING.lg, marginBottom: SPACING.lg, gap: SPACING.sm },
    filterChip: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.sm, borderRadius: RADIUS.full, borderWidth: 1, borderColor: COLORS.border },
    filterChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
    filterChipText: { fontSize: 12, color: COLORS.textSecondary, textTransform: 'capitalize' },
    filterChipTextActive: { color: COLORS.white, fontWeight: FONTS.semibold },
    resultCount: { paddingHorizontal: SPACING.lg, marginBottom: SPACING.lg, fontSize: 13, color: COLORS.textMuted },
    eventCard: {
        flexDirection: 'row', gap: SPACING.lg, marginHorizontal: SPACING.lg, marginBottom: SPACING.md,
        padding: SPACING.lg, backgroundColor: COLORS.white, borderRadius: RADIUS.lg,
        borderWidth: 1, borderColor: COLORS.border,
    },
    dateBadge: {
        width: 64, backgroundColor: COLORS.primaryBg, borderRadius: RADIUS.md,
        paddingVertical: SPACING.md, alignItems: 'center',
    },
    dateDay: { fontSize: 24, fontWeight: FONTS.bold, color: COLORS.primary },
    dateMonth: { fontSize: 11, color: COLORS.textMuted, textTransform: 'uppercase' },
    dateYear: { fontSize: 11, color: COLORS.textMuted },
    typeBadge: { paddingHorizontal: SPACING.sm, paddingVertical: 3, borderRadius: RADIUS.sm, borderWidth: 1 },
    typeBadgeText: { fontSize: 11, fontWeight: FONTS.semibold, textTransform: 'capitalize' },
    eventTitle: { fontSize: 17, fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: SPACING.xs },
    trailLink: { fontSize: 13, color: COLORS.primary },
    eventDesc: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18 },
    eventDateText: { fontSize: 12, color: COLORS.textMuted },
    emptyState: { paddingVertical: SPACING.xxxl * 2, alignItems: 'center', gap: SPACING.lg },
    emptyText: { color: COLORS.textMuted, fontSize: 15 },
});
