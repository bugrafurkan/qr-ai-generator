// src/screens/HomeScreen.jsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ThemeGrid from '../components/ThemeGrid';
import CustomThemeInput from '../components/CustomThemeInput';

export default function HomeScreen() {
  const [url, setUrl] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [customPrompt, setCustomPrompt] = useState('');
  
  // State'leri burada tutuyoruz çünkü:
  // - Birden fazla component kullanacak
  // - İleride Generate butonunda hepsine ihtiyacımız olacak
  
  return (
    <ScrollView style={styles.container}>
      <Header />
      <Hero url={url} setUrl={setUrl} />
      <ThemeGrid 
        selectedTheme={selectedTheme} 
        onSelectTheme={setSelectedTheme} 
      />
      <CustomThemeInput 
        customPrompt={customPrompt} 
        setCustomPrompt={setCustomPrompt} 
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