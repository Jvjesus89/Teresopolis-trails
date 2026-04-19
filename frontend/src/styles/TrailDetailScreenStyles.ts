import { StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.background },
    centered: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: SPACING.xxl },
    errorText: { fontSize: 18, color: COLORS.text, marginBottom: SPACING.lg },
    backBtn: { backgroundColor: COLORS.primary, paddingHorizontal: SPACING.xxl, paddingVertical: SPACING.md, borderRadius: RADIUS.md },
    backBtnText: { color: COLORS.white, fontWeight: FONTS.semibold },

    hero: { height: 300 },
    heroGradient: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.3)' },
    heroBackBtn: {
        position: 'absolute', top: 48, left: SPACING.lg,
        width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center', alignItems: 'center',
    },

    infoCard: {
        marginTop: -60, marginHorizontal: SPACING.lg, backgroundColor: COLORS.white,
        borderRadius: RADIUS.lg, padding: SPACING.lg, borderWidth: 1, borderColor: COLORS.border,
        elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 6,
    },
    infoCardHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    trailName: { fontSize: 22, fontWeight: FONTS.bold, color: COLORS.text },
    parkLink: { fontSize: 13, color: COLORS.textMuted },
    ratingBig: { fontSize: 18, fontWeight: FONTS.semibold, color: COLORS.text },
    reviewCountSmall: { fontSize: 13, color: COLORS.textMuted },

    content: { padding: SPACING.lg },
    statsCard: {
        backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg,
        borderWidth: 1, borderColor: COLORS.border, marginBottom: SPACING.lg,
    },
    cardTitle: { fontSize: 17, fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: SPACING.lg },
    statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: SPACING.sm, marginBottom: SPACING.xxl },
    statItem: {
        width: '47%', backgroundColor: COLORS.background, borderRadius: RADIUS.md,
        padding: SPACING.md, alignItems: 'center',
    },
    statValue: { fontSize: 20, fontWeight: FONTS.semibold, color: COLORS.text, marginTop: SPACING.xs },
    statLabel: { fontSize: 12, color: COLORS.textMuted, marginTop: 2 },
    descTitle: { fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: SPACING.sm },
    descText: { fontSize: 14, color: COLORS.textSecondary, lineHeight: 22 },

    sectionCard: {
        backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg,
        borderWidth: 1, borderColor: COLORS.border, marginBottom: SPACING.lg,
    },
    eventItem: {
        padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border,
        borderRadius: RADIUS.md, marginBottom: SPACING.md,
    },
    reviewItem: {
        padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border,
        borderRadius: RADIUS.md, marginBottom: SPACING.md,
    },
    badge: { paddingHorizontal: SPACING.sm, paddingVertical: 3, borderRadius: RADIUS.sm, backgroundColor: COLORS.primaryBg },
    badgeText: { fontSize: 11, fontWeight: FONTS.semibold, color: COLORS.primary, textTransform: 'capitalize' },
});
