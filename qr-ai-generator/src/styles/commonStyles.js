import { StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export const commonStyles = StyleSheet.create({
    // CONTAINER - Container stil
    container: {
        flex: 1,
        backgroundColor: colors.bgPrimary,
    },

    scrollContainer: {
        flex: 1,
    },

    contentContainer: {
        paddingHorizontal: 24,
        paddingVertical: 20,
    },

    card: {
        backgroundColor: colors.bgCard,
        borderRadius: 16,
        padding: 20,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 8,
    },

    cardSmall: {
        backgroundColor: colors.bgCard,
        borderRadius: 12,
        padding: 16,
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },

    input: {
        backgroundColor: colors.bgSecondary,
        borderWidth: 2,
        borderColor: `${colors.primary}50`,
        borderRadius: 16,
        paddingHorizontal: 16,
        paddingVertical: 14,
        color: colors.textPrimary,
        fontSize: 16,
        fontWeight: '500',
        
    },

    inputFocused: {
        borderColor: colors.bgSecondary,
        borderWidth: 2,
        borderColor: `${colors.primary}50`,
        borderRadius: 20,
        paddingHorizontal: 20,
        paddingVertical:16,
        color: colors.textPrimary,
        fontSize: 16,
        fontWeight: '500',
    },

    inputLarge: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingHorizontal: 24,
        paddingVertical:16,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },
    
    button: {
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingHorizontal: 24,
        paddingVertical:16,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 6,
    },

    buttonLarge: {
        backgroundColor: colors.primary,
        borderRadius: 16,
        paddingHorizontal: 48,
        paddingVertical:20,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },

    buttonDisabled: {
        backgroundColor: colors.textDisabled,
        opacity: 0.5,
    },

    buttonText: {
        color: colors.textPrimary,
        fontSize: 16,
        fontWeight: '700',
        letterSpacing: 0.5,
    },

    buttonTextLarge: {
        color: colors.textPrimary,
        fontSize: 20,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    heading1: {
        fontSize: 48,
        fontWeight: '800',       // Extra bold
        color: colors.textPrimary,
        textAlign: 'center',
        marginBottom: 12,
    },
      
    heading2: {
        fontSize: 36,
        fontWeight: '700',
        color: colors.textPrimary,
        textAlign: 'center',
        marginBottom: 10,
    },
      
    heading3: {
        fontSize: 28,
        fontWeight: '700',
        color: colors.textPrimary,
        marginBottom: 8,
    },
      
    heading4: {
        fontSize: 20,
        fontWeight: '600',
        color: colors.textPrimary,
        marginBottom: 6,
    },

    bodyLarge: {
        fontSize: 18,
        fontWeight: '400',
        color: colors.textSecondary,
        lineHeight: 24,
    },

    bodySmall: {
        fontSize: 14,
        fontWeight: '400',
        color: colors.textMuted,
        lineHeight: 20,
    },

    caption: {
        fontSize: 12,
        fontWeight: '400',
        color: colors.textMuted,
    },
      
    // SPACING UTILITIES - Boşluk yardımcıları
    mt8: { marginTop: 8 },
    mt16: { marginTop: 16 },
    mt24: { marginTop: 24 },
    mt32: { marginTop: 32 },
    
    mb8: { marginBottom: 8 },
    mb16: { marginBottom: 16 },
    mb24: { marginBottom: 24 },
    mb32: { marginBottom: 32 },
    
    mx8: { marginHorizontal: 8 },
    mx16: { marginHorizontal: 16 },
    mx24: { marginHorizontal: 24 },
    
    my8: { marginVertical: 8 },
    my16: { marginVertical: 16 },
    my24: { marginVertical: 24 },

    flexRow: {
        flexDirection: 'row',
    },

    flexColumn: {
        flexDirection: 'column',
    },

    flexCenter: {
        alignItems: 'center',
        justifyContent: 'center',
    },

    flexBetween: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },

    fullWidth: {
        width: '100%',
    },

    fullHeight: {
        height: '100%',
    },

    centered: {
        alignItems: 'center',
        justifyContent: 'center',
    },

    shadowSmall: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 2,
    },

    shadowMedium: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },

    shadowLarge: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
    },
      
    

});