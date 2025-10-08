import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

export default function ThemeCard({theme, isSelected, onPress  }) {
    return (
        <TouchableOpacity 
        style={[styles.card, isSelected && styles.selected]} 
        onPress={onPress}
        activeOpacity={0.8}
        >
            {isSelected && (
                <View style={styles.selectedBadge}>
                    <View style={styles.checkmark} />
                </View>
            )}
            {/* GRADIENT BACKGROUND EFFECT */}
            <View style={[
                styles.gradientBackground,
                { backgroundColor: theme.colors[0] }
            ]}>
                {/* İleride LinearGradient ekleyeceğiz */}
            </View>
            
            {/* CONTENT */}
            <View style={styles.content}>
                <Text style={styles.icon}>{theme.icon}</Text>
                <Text style={styles.name}>{theme.name}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
      height: 180,
      borderRadius: 16,
      overflow: 'hidden',
      position: 'relative',
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 6,
    },
    

    
    cardSelected: {
      borderWidth: 4,
      borderColor: colors.white,
      transform: [{ scale: 1.05 }],
    },
    

    
    gradientBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
    },
    

    
    content: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: 12,
    },
    
    icon: {
      fontSize: 64,
      textShadowColor: colors.black,
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    

    name: {
      fontSize: 20,
      fontWeight: '700',
      color: colors.white,
      textAlign: 'center',
      textShadowColor: colors.black,
      textShadowOffset: { width: 0, height: 2 },
      textShadowRadius: 4,
    },
    
    selectedBadge: {
      position: 'absolute',
      top: 12,
      right: 12,
      width: 28,
      height: 28,
      borderRadius: 14,
      backgroundColor: colors.white,
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 10,
      shadowColor: colors.black,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 4,
      elevation: 4,
    },
    
    // zIndex: 10 → En üstte görünsün
    
    checkmark: {
      width: 12,
      height: 12,
      borderRadius: 6,
      backgroundColor: colors.success,
    },
  });
  