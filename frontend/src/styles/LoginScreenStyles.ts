import { StyleSheet } from 'react-native';
import { COLORS, SPACING, RADIUS, FONTS } from '../theme';

export const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: COLORS.white },
    scrollContent: { paddingHorizontal: SPACING.lg },
    headerSection: { alignItems: 'center', paddingTop: SPACING.xxxl, marginBottom: SPACING.xxl },
    iconCircle: {
        width: 80, height: 80, borderRadius: 40, backgroundColor: COLORS.primaryBg,
        justifyContent: 'center', alignItems: 'center', marginBottom: SPACING.lg,
    },
    welcomeTitle: { fontSize: 24, fontWeight: FONTS.bold, color: COLORS.text, textAlign: 'center', marginBottom: SPACING.sm },
    welcomeSubtitle: { fontSize: 14, color: COLORS.textMuted, textAlign: 'center' },

    tabRow: {
        flexDirection: 'row', backgroundColor: COLORS.borderLight, borderRadius: RADIUS.md,
        padding: 3, marginBottom: SPACING.xxl,
    },
    tab: { flex: 1, paddingVertical: SPACING.md, borderRadius: RADIUS.sm, alignItems: 'center' },
    tabActive: { backgroundColor: COLORS.white, elevation: 1, shadowColor: '#000', shadowOpacity: 0.08, shadowRadius: 2, shadowOffset: { width: 0, height: 1 } },
    tabText: { fontSize: 14, color: COLORS.textMuted, fontWeight: FONTS.medium },
    tabTextActive: { color: COLORS.text, fontWeight: FONTS.semibold },

    card: {
        backgroundColor: COLORS.white, borderRadius: RADIUS.lg, padding: SPACING.lg,
        borderWidth: 1, borderColor: COLORS.border, marginBottom: SPACING.lg,
    },
    cardTitle: { fontSize: 18, fontWeight: FONTS.semibold, color: COLORS.text, marginBottom: SPACING.xs },
    cardDesc: { fontSize: 13, color: COLORS.textMuted, marginBottom: SPACING.xxl },

    label: { fontSize: 13, fontWeight: FONTS.medium, color: COLORS.text, marginBottom: SPACING.sm },
    input: {
        borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md,
        paddingHorizontal: SPACING.md, paddingVertical: SPACING.md, fontSize: 15,
        color: COLORS.text, marginBottom: SPACING.lg,
    },

    primaryBtn: {
        backgroundColor: COLORS.primary, paddingVertical: SPACING.md, borderRadius: RADIUS.md,
        alignItems: 'center',
    },
    primaryBtnText: { color: COLORS.white, fontWeight: FONTS.semibold, fontSize: 15 },

    testBox: {
        marginTop: SPACING.xxl, backgroundColor: COLORS.blueBg, borderWidth: 1, borderColor: '#BFDBFE',
        borderRadius: RADIUS.md, padding: SPACING.lg,
    },
    testTitle: { fontWeight: FONTS.semibold, fontSize: 13, color: '#1E40AF', marginBottom: SPACING.sm },
    testText: { fontSize: 13, color: '#1D4ED8', marginBottom: 2 },
    testBtn: {
        marginTop: SPACING.md, borderWidth: 1, borderColor: COLORS.border, borderRadius: RADIUS.md,
        paddingVertical: SPACING.sm, alignItems: 'center', backgroundColor: COLORS.white,
    },
    testBtnText: { fontSize: 13, color: COLORS.text, fontWeight: FONTS.medium },

    terms: { textAlign: 'center', fontSize: 12, color: COLORS.textMuted, marginTop: SPACING.lg, lineHeight: 18 },
});
