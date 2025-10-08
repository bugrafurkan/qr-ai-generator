// src/screens/HomeScreen.jsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ThemeGrid from '../components/ThemeGrid';

export default function HomeScreen() {
  const [url, setUrl] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(null);
  
  // selectedTheme: null veya tema ID'si (1-12)
  
  return (
    <ScrollView style={styles.container}>
      <Header />
      <Hero url={url} setUrl={setUrl} />
      <ThemeGrid 
        selectedTheme={selectedTheme} 
        onSelectTheme={setSelectedTheme} 
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
});