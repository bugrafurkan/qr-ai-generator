import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function Header() {
    return (
        <View style={styles.header}>
            <View style={styles.logoContainer}>
                {/*LOGO*/}
                <View style={styles.logo}>
                <Text style={styles.logoIcon}>✨</Text>
                </View>
                {/* BAŞLIK VE ALT BAŞLIK */}
                <View>
                <Text style={styles.title}>AI QR Generator</Text>
                <Text style={styles.subtitle}>Powered by AI</Text>
                </View>
            
            </View>    
        </View>
    );
}

const styles = StyleSheet.create({
    header: {
        backgroundColor: `${colors.bgPrimary}CC`,  // CC = %80 opacity
        borderBottomWidth: 1,
        borderBottomColor: `${colors.bgCard}80`,   // 80 = %50 opacity
        paddingHorizontal: 24,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    logoContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
    },
    logo: {
        width: 40,
        height: 40,
        borderRadius: 8,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoIcon: {
        fontSize: 24,
    },
    title: {
        fontSize: 20,
        fontWeight: '700',
        color: colors.textPrimary,
        letterSpacing: 0.3,
    },
    subtitle: {
        fontSize: 12,
        fontWeight: '400',
        color: colors.textMuted,
    },
});