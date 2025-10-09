// src/screens/HomeScreen.jsx
import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { getSelectedPrompt, canGenerate, validateURL } from '../utils/themeHelper';
import { generateStandardQR } from '../utils/qrGenerator';
import { themes } from '../data/themes'; // ← EKLE
import Header from '../components/Header';
import Hero from '../components/Hero';
import ThemeGrid from '../components/ThemeGrid';
import CustomThemeInput from '../components/CustomThemeInput';
import GenerateButton from '../components/GenerateButton';
import SimpleQRPreview from '../components/SimpleQRPreview';

export default function HomeScreen() {
  const [url, setUrl] = useState('');
  const [selectedTheme, setSelectedTheme] = useState(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [qrGenerated, setQrGenerated] = useState(false);
  
  const promptInfo = getSelectedPrompt(selectedTheme, customPrompt);
  const generateCheck = canGenerate(url, selectedTheme, customPrompt);
  
  // AI Prompt'u al
  const getAIPrompt = () => {
    if (customPrompt && customPrompt.trim().length > 0) {
      return customPrompt.trim();
    }
    if (selectedTheme) {
      const theme = themes.find(t => t.id === selectedTheme);
      return theme?.prompt || null;
    }
    return null;
  };
  
  const handleGenerate = async () => {
    console.log('🚀 QR Generation başladı...');
    
    const validation = validateURL(url);
    if (!validation.isValid) {
      alert(validation.error);
      return;
    }
    
    // Debug
    const aiPrompt = getAIPrompt();
    console.log('🔍 AI Prompt:', aiPrompt);
    
    setIsLoading(true);
    
    try {
      await generateStandardQR(validation.url, 400);
      
      console.log('✅ QR hazır');
      
      if (aiPrompt) {
        console.log('🎨 AI QR başlatılacak:', aiPrompt);
      }
      
      setQrGenerated(true);
      
      setTimeout(() => {
        const preview = document.getElementById('qr-preview');
        if (preview) {
          preview.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 200);
      
    } catch (error) {
      console.error('❌ Hata:', error);
      alert('QR Code generation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleReset = () => {
    setQrGenerated(false);
    setUrl('');
    setSelectedTheme(null);
    setCustomPrompt('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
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
      
      <GenerateButton
        onPress={handleGenerate}
        disabled={!generateCheck.canGenerate}
        loading={isLoading}
        qrType={promptInfo.type}
      />
      
      {qrGenerated && (
        <div id="qr-preview">
          <SimpleQRPreview
            url={url}
            qrType={promptInfo.type}
            aiPrompt={getAIPrompt()} 
            onReset={handleReset}
          />
        </div>
      )}
      
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary,
  },
});