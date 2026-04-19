import { StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    hero: { height: 360 },
    heroOverlay: {
        flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center', alignItems: 'center', paddingHorizontal: SPACING.xxl,
    },
    heroTitle: { color: COLORS.white, fontSize: 32, fontWeight: FONTS.bold, textAlign: 'center', marginBottom: SPACING.md },
    heroSubtitle: { color: COLORS.white, fontSize: 16, textAlign: 'center', marginBottom: SPACING.xxl, opacity: 0.9 },
    heroButtons: { flexDirection: 'row', gap: SPACING.md },
    heroButtonPrimary: {
        backgroundColor: COLORS.primary, paddingVertical: SPACING.md, paddingHorizontal: SPACING.xxl,
        borderRadius: RADIUS.md,
    },
    heroButtonPrimaryText: { color: COLORS.white, fontWeight: FONTS.semibold, fontSize: 15 },
    heroButtonOutline: {
        borderWidth: 1, borderColor: COLORS.white, paddingVertical: SPACING.md, paddingHorizontal: SPACING.xxl,
        borderRadius: RADIUS.md, backgroundColor: 'rgba(255,255,255,0.1)',
    },
    heroButtonOutlineText: { color: COLORS.white, fontWeight: FONTS.semibold, fontSize: 15 },

    statsContainer: {
        flexDirection: 'row', backgroundColor: COLORS.primaryBg,
        paddingVertical: SPACING.xxl, paddingHorizontal: SPACING.lg,
    },
    statItem: { flex: 1, alignItems: 'center' },
    statNumber: { fontSize: 28, fontWeight: FONTS.bold, color: COLORS.primary },
    statLabel: { fontSize: 12, color: COLORS.textMuted, marginTop: SPACING.xs },

    section: { paddingHorizontal: SPACING.lg, paddingVertical: SPACING.xxl },
    sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SPACING.lg },
    sectionTitle: { fontSize: 22, fontWeight: FONTS.bold, color: COLORS.text },
    sectionSubtitle: { fontSize: 13, color: COLORS.textMuted, marginTop: 2 },
    seeAll: { color: COLORS.primary, fontWeight: FONTS.semibold, fontSize: 14 },

    trailCard: {
        backgroundColor: COLORS.white, borderRadius: RADIUS.lg, overflow: 'hidden',
        marginBottom: SPACING.lg, borderWidth: 1, borderColor: COLORS.border,
        elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.08, shadowRadius: 4,
    },
    trailImage: { width: '100%', height: 160 },
    trailCardContent: { padding: SPACING.lg },
    trailCardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: SPACING.xs },
    trailName: { fontSize: 17, fontWeight: FONTS.semibold, color: COLORS.text, flex: 1, marginRight: SPACING.sm },
    parkName: { fontSize: 13, color: COLORS.textMuted, marginBottom: SPACING.sm },
    trailMeta: { fontSize: 13, color: COLORS.textMuted, marginBottom: SPACING.md },
    trailCardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
    ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    ratingText: { fontWeight: FONTS.semibold, fontSize: 14, color: COLORS.text },
    reviewCount: { fontSize: 13, color: COLORS.textMuted },
    detailLink: { color: COLORS.primary, fontWeight: FONTS.semibold, fontSize: 13 },

    badge: {
        paddingHorizontal: SPACING.sm, paddingVertical: 3, borderRadius: RADIUS.sm,
        backgroundColor: COLORS.primaryBg,
    },
    badgeText: { fontSize: 11, fontWeight: FONTS.semibold, color: COLORS.primary, textTransform: 'capitalize' },

    eventCard: {
        flexDirection: 'row', backgroundColor: COLORS.white, padding: SPACING.lg,
        borderRadius: RADIUS.lg, marginBottom: SPACING.md,
        borderWidth: 1, borderColor: COLORS.border,
    },
    eventTitle: { fontSize: 15, fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: 2 },
    eventTrail: { fontSize: 13, color: COLORS.textMuted, marginBottom: SPACING.xs },
    eventDesc: { fontSize: 13, color: COLORS.textSecondary, marginBottom: SPACING.sm },
    eventDate: { fontSize: 12, color: COLORS.textMuted },

    ctaSection: {
        backgroundColor: COLORS.primary, paddingVertical: SPACING.xxxl * 1.5,
        paddingHorizontal: SPACING.xxl, alignItems: 'center',
    },
    ctaTitle: { color: COLORS.white, fontSize: 24, fontWeight: FONTS.bold, marginTop: SPACING.lg, marginBottom: SPACING.md, textAlign: 'center' },
    ctaSubtitle: { color: COLORS.white, fontSize: 15, textAlign: 'center', opacity: 0.9, marginBottom: SPACING.xxl, maxWidth: 320 },
    ctaButton: {
        backgroundColor: COLORS.white, paddingVertical: SPACING.md, paddingHorizontal: SPACING.xxxl,
        borderRadius: RADIUS.md,
    },
    ctaButtonText: { color: COLORS.primary, fontWeight: FONTS.semibold, fontSize: 15 },
});
