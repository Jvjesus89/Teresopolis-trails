import { StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    profileCard: {
        margin: SPACING.lg, padding: SPACING.lg, backgroundColor: COLORS.white,
        borderRadius: RADIUS.lg, borderWidth: 1, borderColor: COLORS.border,
    },
    avatarRow: { flexDirection: 'row', alignItems: 'center', gap: SPACING.lg, marginBottom: SPACING.lg },
    avatar: {
        width: 56, height: 56, borderRadius: 28, backgroundColor: COLORS.primaryBg,
        justifyContent: 'center', alignItems: 'center',
    },
    userName: { fontSize: 18, fontWeight: FONTS.semibold, color: COLORS.text },
    userEmail: { fontSize: 13, color: COLORS.textMuted },
    logoutBtn: { borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, paddingVertical: SPACING.sm, alignItems: 'center' },
    logoutBtnText: { fontSize: 13, color: COLORS.text, fontWeight: FONTS.medium },

    statsRow: { flexDirection: 'row', gap: SPACING.md, paddingHorizontal: SPACING.lg, marginBottom: SPACING.lg },
    statCard: {
        flex: 1, backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg,
        borderWidth: 1, borderColor: COLORS.border, alignItems: 'center',
    },
    statNumber: { fontSize: 24, fontWeight: FONTS.bold, color: COLORS.primary, marginTop: SPACING.sm },
    statLabel: { fontSize: 11, color: COLORS.textMuted, marginTop: 4, textAlign: 'center' },

    tabRow: {
        flexDirection: 'row', marginHorizontal: SPACING.lg, backgroundColor: COLORS.borderLight,
        borderRadius: RADIUS.md, padding: 3, marginBottom: SPACING.lg,
    },
    tab: { flex: 1, paddingVertical: SPACING.md, borderRadius: RADIUS.sm, alignItems: 'center' },
    tabActive: { backgroundColor: COLORS.white, elevation: 1, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 2, shadowOffset: { width: 0, height: 1 } },
    tabText: { fontSize: 13, color: COLORS.textMuted, fontWeight: FONTS.medium },
    tabTextActive: { color: COLORS.text, fontWeight: FONTS.semibold },

    content: { paddingHorizontal: SPACING.lg },
    card: {
        backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg,
        borderWidth: 1, borderColor: COLORS.border,
    },
    cardTitle: { fontSize: 17, fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: SPACING.lg },

    trailItem: { flexDirection: 'row', gap: SPACING.md, padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, marginBottom: SPACING.md },
    trailThumb: { width: 80, height: 80, borderRadius: RADIUS.md },
    trailName: { fontSize: 14, fontWeight: FONTS.semibold, color: COLORS.text, flex: 1, marginRight: SPACING.sm },

    badge: { paddingHorizontal: SPACING.sm, paddingVertical: 2, borderRadius: RADIUS.sm },
    badgeText: { fontSize: 10, fontWeight: FONTS.semibold, textTransform: 'capitalize' },

    reviewItem: { padding: SPACING.md, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md, marginBottom: SPACING.md },
    notifItem: { flexDirection: 'row', padding: SPACING.md, borderWidth: 1, borderRadius: RADIUS.md, marginBottom: SPACING.md },

    emptyState: { paddingVertical: SPACING.xxxl, alignItems: 'center', gap: SPACING.md },
    emptyText: { color: COLORS.textMuted, fontSize: 14 },
    emptyBtn: { backgroundColor: COLORS.primary, paddingHorizontal: SPACING.xxl, paddingVertical: SPACING.sm, borderRadius: RADIUS.md },
    emptyBtnText: { color: COLORS.white, fontWeight: FONTS.semibold, fontSize: 13 },
});
