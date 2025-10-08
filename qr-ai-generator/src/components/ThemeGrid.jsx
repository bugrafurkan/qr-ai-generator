import React from 'react';
import { View, Text, StyleSheet, useWindowDimensions } from 'react-native';
import { colors } from '../constants/colors';
import { themes } from '../data/themes';
import ThemeCard from './ThemeCard';

/**
 * THEME GRID COMPONENT
 * 12 tema kartını grid layoutta gösterir
 * 
 * Props:
 * - selectedTheme: Seçili tema ID'si
 * - onSelectTheme: Tema seçme fonksiyonu
 */

export default function ThemeGrid({ selectedTheme, onSelectTheme }) {
  // Ekran boyutunu al (responsive için)
  const { width } = useWindowDimensions();
  
  // Ekran genişliğine göre kolon sayısı belirle
  const getColumns = () => {
    if (width < 640) return 2;      // Mobile: 2 kolon
    if (width < 1024) return 3;     // Tablet: 3 kolon
    return 4;                       // Desktop: 4 kolon
  };
  
  const columns = getColumns();
  
  return (
    <View style={styles.section}>
      
      {/* BAŞLIK */}
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Style</Text>
        <Text style={styles.subtitle}>
          Select a theme or create your own custom design
        </Text>
      </View>
      
      {/* TEMA GRID */}
      <View style={[
        styles.grid,
        { gap: 16 }
      ]}>
        {themes.map((theme) => (
          <View
            key={theme.id}
            style={{
              width: `${100 / columns - 2}%`,
              marginBottom: 16,
            }}
          >
            <ThemeCard
              theme={theme}
              isSelected={selectedTheme === theme.id}
              onPress={() => onSelectTheme(theme.id)}
            />
          </View>
        ))}
      </View>
      
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 60,
    paddingHorizontal: 24,
    backgroundColor: `${colors.bgSecondary}50`,
  },
  
  header: {
    marginBottom: 40,
    alignItems: 'center',
  },
  
  title: {
    fontSize: 36,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 12,
  },
  
  subtitle: {
    fontSize: 16,
    fontWeight: '400',
    color: colors.textMuted,
    textAlign: 'center',
  },
  
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    maxWidth: 1200,
    alignSelf: 'center',
    width: '100%',
  },
  

});

