import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { colors } from '../constants/colors';



export default function CustomThemeInput({ customPrompt, setCustomPrompt }) {
  
  // ÖRNEK PROMPTLAR
  const examplePrompts = [
    'Vintage car with sunset',
    'Cute cats playing',
    'Abstract geometric art',
    'Dragon in medieval castle',
    'Tropical beach paradise',
    'Steampunk machinery',
  ];
  
  // Örnek prompt'a tıklayınca input'a yaz
  const handleExampleClick = (example) => {
    setCustomPrompt(example);
  };
  
  // Karakter sayısı
  const characterCount = customPrompt.length;
  const maxCharacters = 200;
  const isOverLimit = characterCount > maxCharacters;
  
  return (
    <View style={styles.section}>
      
      {/* BAŞLIK */}
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.icon}>✨</Text>
          <Text style={styles.title}>Or Describe Your Own Theme</Text>
        </View>
        <Text style={styles.subtitle}>
          Be creative and specific for best results!
        </Text>
      </View>
      
      {/* TEXTAREA */}
      <View style={styles.inputCard}>
        <TextInput
          style={styles.textarea}
          placeholder="Describe your dream QR code... (e.g., 'A QR code with dragons and medieval castles in purple and gold colors')"
          placeholderTextColor={colors.textMuted}
          value={customPrompt}
          onChangeText={setCustomPrompt}
          multiline={true}
          numberOfLines={4}
          maxLength={maxCharacters}
          textAlignVertical="top"
        />
        
        {/* KARAKTER SAYACI */}
        <View style={styles.footer}>
          <Text style={[
            styles.characterCount,
            isOverLimit && styles.characterCountError
          ]}>
            {characterCount}/{maxCharacters} characters
          </Text>
          
          {characterCount > 0 && (
            <TouchableOpacity 
              onPress={() => setCustomPrompt('')}
              style={styles.clearButton}
            >
              <Text style={styles.clearButtonText}>Clear</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
      
      {/* ÖRNEK PROMPTLAR */}
      <View style={styles.examples}>
        <Text style={styles.examplesLabel}>💡 Quick Examples:</Text>
        
        <View style={styles.examplesList}>
          {examplePrompts.map((example, index) => (
            <TouchableOpacity
              key={index}
              style={styles.exampleChip}
              onPress={() => handleExampleClick(example)}
              activeOpacity={0.7}
            >
              <Text style={styles.exampleText}>{example}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {/* İPUCU MESAJI */}
      {customPrompt.length > 0 && customPrompt.length < 20 && (
        <View style={styles.tipBox}>
          <Text style={styles.tipIcon}>💡</Text>
          <Text style={styles.tipText}>
            Tip: Add more details for better AI results (colors, style, mood, etc.)
          </Text>
        </View>
      )}
      
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 60,
    paddingHorizontal: 24,
    backgroundColor: colors.bgPrimary,
  },
  
  header: {
    marginBottom: 24,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    marginBottom: 8,
  },
  
  icon: {
    fontSize: 28,
  },
  
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  
  subtitle: {
    fontSize: 14,
    fontWeight: '400',
    color: colors.textMuted,
    textAlign: 'center',
  },
  
  inputCard: {
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: colors.border,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
    ...Platform.select({
      web: {
        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)',
      },
      default: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
      },
    }),
  },
  
  textarea: {
    backgroundColor: colors.bgSecondary,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: colors.textPrimary,
    minHeight: 120,
    borderWidth: 2,
    borderColor: `${colors.primary}30`,
  },
  
  
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  
  characterCount: {
    fontSize: 14,
    color: colors.textMuted,
    fontWeight: '500',
  },
  
  characterCountError: {
    color: colors.error,
    fontWeight: '700',
  },
  
  clearButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: `${colors.error}20`,
    borderRadius: 8,
  },
  
  clearButtonText: {
    fontSize: 14,
    color: colors.error,
    fontWeight: '600',
  },
  
  examples: {
    marginTop: 24,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  
  examplesLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    marginBottom: 12,
  },
  
  examplesList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  
  exampleChip: {
    backgroundColor: colors.bgCard,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
  },
  
  // Chip design → Yuvarlak, küçük, tıklanabilir
  
  exampleText: {
    fontSize: 13,
    color: colors.textSecondary,
    fontWeight: '500',
  },
  
  tipBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: `${colors.info}20`,
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
    padding: 12,
    borderRadius: 8,
    marginTop: 16,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
  },
  
  tipIcon: {
    fontSize: 20,
  },
  
  tipText: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
  },
});

