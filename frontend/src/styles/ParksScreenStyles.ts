import { StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    header: { paddingHorizontal: SPACING.lg, paddingTop: SPACING.lg, marginBottom: SPACING.lg },
    title: { fontSize: 28, fontWeight: FONTS.bold, color: COLORS.text },
    subtitle: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
    card: {
        marginHorizontal: SPACING.lg, marginBottom: SPACING.lg, borderRadius: RADIUS.lg, overflow: 'hidden',
        backgroundColor: COLORS.white, borderWidth: 1, borderColor: COLORS.border,
        elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4,
    },
    cardImage: { width: '100%', height: 180 },
    cardContent: { padding: SPACING.lg },
    parkName: { fontSize: 18, fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: SPACING.xs },
    locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginBottom: SPACING.sm },
    locationText: { fontSize: 13, color: COLORS.textMuted },
    desc: { fontSize: 13, color: COLORS.textSecondary, lineHeight: 18, marginBottom: SPACING.md },
    infoRow: { marginBottom: SPACING.sm },
    infoLabel: { fontWeight: FONTS.semibold, fontSize: 13, color: COLORS.text },
    infoValue: { fontSize: 13, color: COLORS.textMuted },
    contactRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: SPACING.sm },
    contactText: { fontSize: 13, color: COLORS.textMuted },
    trailCount: { fontSize: 13, color: COLORS.textMuted, marginBottom: SPACING.lg },
    detailBtn: {
        backgroundColor: COLORS.primary, paddingVertical: SPACING.md, borderRadius: RADIUS.md, alignItems: 'center',
    },
    detailBtnText: { color: COLORS.white, fontWeight: FONTS.semibold, fontSize: 14 },
});
