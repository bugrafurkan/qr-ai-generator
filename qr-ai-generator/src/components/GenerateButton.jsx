// src/components/GenerateButton.jsx
import React from 'react';
import { 
  TouchableOpacity, 
  View, 
  Text, 
  StyleSheet, 
  ActivityIndicator, 
  Platform 
} from 'react-native';
import { colors } from '../constants/colors';

export default function GenerateButton(props) {
  // Props'u burada destructure et
  const { 
    onPress, 
    disabled = false, 
    loading = false, 
    qrType = 'standard' 
  } = props;
  
  const getButtonText = () => {
    if (loading) {
      return 'Generating...';
    }
    
    switch (qrType) {
      case 'custom':
        return 'Generate Custom AI QR';
      case 'theme':
        return 'Generate Themed QR';
      case 'standard':
        return 'Generate QR Code';
      default:
        return 'Generate QR Code';
    }
  };
  
  const getButtonIcon = () => {
    if (loading) return null;
    
    switch (qrType) {
      case 'custom':
        return '🎨';
      case 'theme':
        return '🎭';
      case 'standard':
        return '📱';
      default:
        return '✨';
    }
  };
  
  return (
    <View style={styles.section}>
      
      {/* ANA BUTON */}
      <TouchableOpacity
        style={[
          styles.button,
          disabled && styles.buttonDisabled,
          loading && styles.buttonLoading,
        ]}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        {loading ? (
          // Loading spinner
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="small" color={colors.white} />
            <Text style={styles.buttonText}>{getButtonText()}</Text>
          </View>
        ) : (
          // Normal içerik
          <View style={styles.buttonContent}>
            {getButtonIcon() && (
              <Text style={styles.buttonIcon}>{getButtonIcon()}</Text>
            )}
            <Text style={styles.buttonText}>{getButtonText()}</Text>
            {getButtonIcon() && (
              <Text style={styles.buttonIcon}>{getButtonIcon()}</Text>
            )}
          </View>
        )}
      </TouchableOpacity>
      
      {/* DİSABLED MESAJI */}
      {disabled && !loading && (
        <View style={styles.disabledMessage}>
          <Text style={styles.disabledIcon}>⚠️</Text>
          <Text style={styles.disabledText}>
            Please enter a valid URL to generate QR code
          </Text>
        </View>
      )}
      
      {/* QR TİPİ BİLGİSİ */}
      {!disabled && !loading && (
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            {qrType === 'custom' && '🎨 Creating AI-powered QR with your custom design'}
            {qrType === 'theme' && '🎭 Creating AI-powered QR with selected theme'}
            {qrType === 'standard' && '📱 Creating standard black & white QR code'}
          </Text>
        </View>
      )}
      
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    paddingVertical: 40,
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  
  button: {
    backgroundColor: colors.primary,
    paddingVertical: 20,
    paddingHorizontal: 48,
    borderRadius: 16,
    minWidth: 280,
    ...Platform.select({
      web: {
        boxShadow: `0px 8px 16px ${colors.primary}66`,
      },
      default: {
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
      },
    }),
  },
  
  buttonDisabled: {
    backgroundColor: colors.textDisabled,
    opacity: 0.6,
    ...Platform.select({
      web: {
        boxShadow: 'none',
      },
      default: {
        shadowOpacity: 0.1,
        elevation: 2,
      },
    }),
  },
  
  buttonLoading: {
    backgroundColor: colors.primaryDark,
  },
  
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  
  buttonIcon: {
    fontSize: 24,
  },
  
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
    textAlign: 'center',
  },
  
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  
  disabledMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: `${colors.warning}20`,
    borderLeftWidth: 4,
    borderLeftColor: colors.warning,
    borderRadius: 8,
    maxWidth: 500,
  },
  
  disabledIcon: {
    fontSize: 18,
  },
  
  disabledText: {
    fontSize: 14,
    color: colors.textSecondary,
    fontWeight: '600',
    flex: 1,
  },
  
  infoBox: {
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: `${colors.info}15`,
    borderRadius: 8,
    maxWidth: 500,
  },
  
  infoText: {
    fontSize: 14,
    color: colors.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
});