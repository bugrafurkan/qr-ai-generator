// src/components/Hero.jsx
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, StyleSheet, Platform } from 'react-native';
import { colors } from '../constants/colors';
import { validateURL } from '../utils/themeHelper';

/**
 * HERO COMPONENT (GÜNCELLENMİŞ - VALİDASYON İLE)
 */

export default function Hero({ url, setUrl }) {
  const [urlError, setUrlError] = useState(null);
  const [isTouched, setIsTouched] = useState(false);
  
  // URL değişince validate et
  useEffect(() => {
    // Input'a henüz dokunulmadıysa hata gösterme
    if (!isTouched) return;
    
    // Boşsa hata gösterme (henüz yazmaya başlamamış)
    if (!url || url.trim().length === 0) {
      setUrlError(null);
      return;
    }
    
    // Validate et (debounce ile - 500ms bekle)
    const timer = setTimeout(() => {
      const validation = validateURL(url);
      setUrlError(validation.isValid ? null : validation.error);
    }, 500);
    
    // Cleanup: kullanıcı hala yazıyorsa önceki timer'ı iptal et
    return () => clearTimeout(timer);
  }, [url, isTouched]);
  
  // Input'a focus olunca touched yap
  const handleFocus = () => {
    setIsTouched(true);
  };
  
  // Input'tan çıkınca final validation
  const handleBlur = () => {
    if (url && url.trim().length > 0) {
      const validation = validateURL(url);
      setUrlError(validation.isValid ? null : validation.error);
    }
  };
  
  return (
    <View style={styles.hero}>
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
        <View style={styles.inputWrapper}>
          <View style={styles.inputContainer}>
            <View style={styles.inputIcon}>
              <Text style={styles.iconText}>🔗</Text>
            </View>
            
            <TextInput
              style={[
                styles.input,
                urlError && styles.inputError,
                !urlError && url.length > 0 && isTouched && styles.inputSuccess
              ]}
              placeholder="Enter your URL here... (example.com or https://example.com)"
              placeholderTextColor={colors.textMuted}
              value={url}
              onChangeText={setUrl}
              onFocus={handleFocus}
              onBlur={handleBlur}
              keyboardType="url"
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="url"
            />
            
            {/* VALİDASYON BADGE */}
            {isTouched && url.length > 0 && (
              <View style={styles.validationBadge}>
                {urlError ? (
                  <Text style={styles.validationIcon}>❌</Text>
                ) : (
                  <Text style={styles.validationIcon}>✅</Text>
                )}
              </View>
            )}
          </View>
          
          {/* HATA MESAJI */}
          {urlError && isTouched && (
            <View style={styles.errorContainer}>
              <Text style={styles.errorIcon}>⚠️</Text>
              <Text style={styles.errorText}>{urlError}</Text>
            </View>
          )}
          
          {/* BAŞARI MESAJI */}
          {!urlError && url.length > 0 && isTouched && (
            <View style={styles.successContainer}>
              <Text style={styles.successIcon}>✓</Text>
              <Text style={styles.successText}>Valid URL ready to generate!</Text>
            </View>
          )}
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
    paddingVertical: 60,
    paddingHorizontal: 24,
  },
  
  content: {
    maxWidth: 1024,
    alignSelf: 'center',
    width: '100%',
  },
  
  heading: {
    fontSize: 48,
    fontWeight: '800',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 56,
  },
  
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
  
  inputWrapper: {
    maxWidth: 640,
    alignSelf: 'center',
    width: '100%',
    marginBottom: 24,
  },
  
  inputContainer: {
    position: 'relative',
  },
  
  inputIcon: {
    position: 'absolute',
    left: 20,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    zIndex: 1,
  },
  
  iconText: {
    fontSize: 20,
  },
  
  input: {
    backgroundColor: colors.bgSecondary,
    borderWidth: 2,
    borderColor: `${colors.primary}50`,
    borderRadius: 20,
    paddingLeft: 56,
    paddingRight: 56,
    paddingVertical: 18,
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: '500',
    ...Platform.select({
      web: {
        boxShadow: `0px 0px 8px ${colors.primary}33`,
        transition: 'all 0.2s ease',
      },
      default: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
      },
    }),
  },
  
  inputError: {
    borderColor: colors.error,
    backgroundColor: `${colors.error}10`,
  },
  
  inputSuccess: {
    borderColor: colors.success,
    backgroundColor: `${colors.success}05`,
  },
  
  validationBadge: {
    position: 'absolute',
    right: 20,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  },
  
  validationIcon: {
    fontSize: 20,
  },
  
  errorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: `${colors.error}15`,
    borderLeftWidth: 3,
    borderLeftColor: colors.error,
    borderRadius: 8,
  },
  
  errorIcon: {
    fontSize: 16,
  },
  
  errorText: {
    fontSize: 14,
    color: colors.error,
    fontWeight: '600',
    flex: 1,
  },
  
  successContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: `${colors.success}15`,
    borderLeftWidth: 3,
    borderLeftColor: colors.success,
    borderRadius: 8,
  },
  
  successIcon: {
    fontSize: 16,
    color: colors.success,
    fontWeight: '700',
  },
  
  successText: {
    fontSize: 14,
    color: colors.success,
    fontWeight: '600',
    flex: 1,
  },
  
  stats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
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

