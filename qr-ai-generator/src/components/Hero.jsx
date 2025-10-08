import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { commonStyles } from '../styles/commonStyles';

/**
 * HERO COMPONENT
 * Ana sayfa hero section'ı
 * - Büyük başlık
 * - Alt başlık
 * - URL input alanı
 */

export default function Hero({ url, setUrl }) {
  return (
    <View style={styles.hero}>
      
      {/* ANIMATED BACKGROUND (şimdilik yok, ileride ekleriz) */}
      <View style={styles.backgroundEffect}>
        {/* Gradient circles will be here */}
      </View>
      
      <View style={styles.content}>
        
        {/* BAŞLIK */}
        <Text style={styles.heading}>
          <Text style={styles.gradientText}>AI-Powered QR Codes</Text>
        </Text>
        
        {/* ALT BAŞLIK */}
        <Text style={styles.subheading}>
          Transform your links into stunning, artistic QR codes with AI magic ✨
        </Text>
        
        {/* URL INPUT */}
        <View style={styles.inputContainer}>
          <View style={styles.inputIcon}>
            <Text style={styles.iconText}>🔗</Text>
          </View>
          
          <TextInput
            style={styles.input}
            placeholder="Enter your URL here... (https://example.com)"
            placeholderTextColor={colors.textMuted}
            value={url}
            onChangeText={setUrl}
            keyboardType="url"           // Mobilde URL klavyesi açar
            autoCapitalize="none"        // Otomatik büyük harf yapma
            autoCorrect={false}          // Otomatik düzeltme kapalı
            returnKeyType="done"         // Klavyede "Done" butonu
          />
        </View>
        
        {/* QUICK STATS */}
        <View style={styles.stats}>
          <Text style={styles.stat}>⚡ Lightning Fast</Text>
          <Text style={styles.stat}>🎨 12+ Themes</Text>
          <Text style={styles.stat}>✨ AI Powered</Text>
          <Text style={styles.stat}>📥 Free Download</Text>
        </View>
        
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    position: 'relative',
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  
  backgroundEffect: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.1,
    // İleride animated gradient circles ekleriz
  },
  
  content: {
    maxWidth: 1024,           // Desktop'ta çok geniş olmasın
    alignSelf: 'center',      // Ortala
    width: '100%',
  },
  
  heading: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 56,           // Satır yüksekliği
  },
  
  // NOT: React Native'de gradient text için
  // MaskedView veya react-native-linear-gradient gerekir
  // Şimdilik solid color
  
  gradientText: {
    color: colors.primary,
  },
  
  subheading: {
    fontSize: 20,
    fontWeight: '400',
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: 32,
    lineHeight: 30,
    paddingHorizontal: 20,
  },
  
  inputContainer: {
    position: 'relative',
    maxWidth: 640,            // Input çok geniş olmasın
    alignSelf: 'center',
    width: '100%',
    marginBottom: 24,
  },
  
  inputIcon: {
    position: 'absolute',
    left: 20,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    zIndex: 1,                // Input'un üstünde görünsün
  },
  
  iconText: {
    fontSize: 20,
  },
  
  input: {
    backgroundColor: colors.bgSecondary,
    borderWidth: 2,
    borderColor: `${colors.primary}50`,
    borderRadius: 20,
    paddingLeft: 56,          // Icon için yer bırak
    paddingRight: 20,
    paddingVertical: 18,
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: '500',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  
  // NEDEN paddingLeft: 56?
  // → Icon (20px width) + spacing (20px) + extra (16px) = 56px
  
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',         // Mobilde alt satıra geçsin
    justifyContent: 'center',
    alignItems: 'center',
    gap: 24,
  },
  
  stat: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.textMuted,
  },
});

/**
 * PROPS AÇIKLAMASI:
 * 
 * @param {string} url - Kullanıcının girdiği URL
 * @param {function} setUrl - URL'yi güncelleyen fonksiyon
 * 
 * Parent component'te state olacak:
 * const [url, setUrl] = useState('');
 * <Hero url={url} setUrl={setUrl} />
 */

/**
 * TEXTİNPUT PROPS:
 * 
 * - keyboardType="url" → Mobilde URL girişine özel klavye
 * - autoCapitalize="none" → URL'de büyük harf istemeyiz
 * - autoCorrect={false} → Otomatik düzeltme URL'yi bozar
 * - returnKeyType="done" → Klavyede "Done" butonu göster
 * 
 * WEB'DE:
 * → HTML input type="url" gibi davranır
 * → Tarayıcı otomatik tamamlama çalışır
 */