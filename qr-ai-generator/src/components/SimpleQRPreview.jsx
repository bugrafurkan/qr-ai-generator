// src/components/SimpleQRPreview.jsx
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { colors } from '../constants/colors';
import { generateAIQR, blobToBase64 } from '../utils/aiService';

export default function SimpleQRPreview({ 
  url, 
  qrType, 
  aiPrompt = null,
  onReset 
}) {
  const canvasRef = useRef(null);
  const [qrDataURL, setQrDataURL] = useState(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [aiQRDataURL, setAiQRDataURL] = useState(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);
  const [aiError, setAiError] = useState(null);
  
  // ========================================
  // useEffect 1: STANDART QR ÇİZ
  // ========================================
  useEffect(() => {
    console.log('🔍 [useEffect-1] Standart QR çizim kontrolü');
    console.log('  - Platform:', Platform.OS);
    console.log('  - Canvas ref:', canvasRef.current ? 'VAR' : 'YOK');
    console.log('  - URL:', url);
    
    if (Platform.OS === 'web' && canvasRef.current && url) {
      console.log('✅ Koşullar sağlandı, QR çiziliyor...');
      drawQRCode();
    } else {
      console.log('❌ Koşullar sağlanmadı:');
      if (Platform.OS !== 'web') console.log('  - Platform web değil:', Platform.OS);
      if (!canvasRef.current) console.log('  - Canvas ref yok');
      if (!url) console.log('  - URL yok');
    }
  }, [url]); // Sadece url değişince çalışır
  
  // ========================================
  // useEffect 2: AI QR OLUŞTUR
  // ========================================
  useEffect(() => {
    console.log('🔍 [useEffect-2] AI QR oluşturma kontrolü');
    console.log('  - qrDataURL:', qrDataURL ? 'VAR (' + qrDataURL.substring(0, 50) + '...)' : 'YOK');
    console.log('  - aiPrompt:', aiPrompt ? 'VAR (' + aiPrompt.substring(0, 50) + '...)' : 'YOK');
    console.log('  - qrType:', qrType);
    
    if (qrDataURL && aiPrompt && qrType !== 'standard') {
      console.log('✅ Koşullar sağlandı, AI QR başlatılıyor...');
      generateAIVersion();
    } else {
      console.log('❌ AI QR başlatılmadı çünkü:');
      if (!qrDataURL) console.log('  - qrDataURL yok (henüz standart QR çizilmedi)');
      if (!aiPrompt) console.log('  - aiPrompt yok (tema veya custom prompt seçilmedi)');
      if (qrType === 'standard') console.log('  - qrType "standard" (AI gerekmez)');
    }
  }, [qrDataURL, aiPrompt, qrType]); // Bu üç değer değişince çalışır
  
  // ========================================
  // STANDART QR ÇİZİM FONKSİYONU
  // ========================================
  const drawQRCode = async () => {
    console.log('🎨 drawQRCode başladı');
    setIsDrawing(true);
    const canvas = canvasRef.current;
    
    if (!canvas) {
      console.error('❌ Canvas ref null!');
      setIsDrawing(false);
      return;
    }
    
    try {
      console.log('📦 qrcode kütüphanesi import ediliyor...');
      const QRCode = await import('qrcode');
      console.log('✅ qrcode kütüphanesi yüklendi');
      
      console.log('🖌️ Canvas\'a QR çiziliyor...');
      await QRCode.default.toCanvas(canvas, url, {
        width: 400,
        margin: 2,
        color: {
          dark: '#000000',
          light: '#FFFFFF',
        },
        errorCorrectionLevel: 'H',
      });
      
      console.log('📸 Canvas\'tan data URL alınıyor...');
      const dataURL = canvas.toDataURL('image/png');
      console.log('✅ Data URL oluşturuldu:', dataURL.substring(0, 50) + '...');
      
      setQrDataURL(dataURL);
      setIsDrawing(false);
      
      console.log('✅✅✅ Standart QR çizildi ve state\'e kaydedildi');
      
    } catch (error) {
      console.error('❌ QR çizim hatası:', error);
      setIsDrawing(false);
    }
  };
  
  // ========================================
  // AI QR OLUŞTURMA FONKSİYONU
  // ========================================
  const generateAIVersion = async () => {
    console.log('🎨 generateAIVersion başladı');
    console.log('  - qrDataURL uzunluk:', qrDataURL?.length || 0);
    console.log('  - aiPrompt:', aiPrompt);
    
    setIsGeneratingAI(true);
    setAiError(null);
    
    try {
      // ========================================
      // GERÇEK AI API ÇAĞRISI
      // ========================================
      console.log('🌐 HuggingFace API çağrısı yapılıyor...');
      
      const aiBlob = await generateAIQR(qrDataURL, aiPrompt, {
        steps: 30,
        guidance: 7.5,
        qrStrength: 1.5,
      });
      
      console.log('✅ AI Blob alındı, boyut:', aiBlob.size, 'bytes');
      
      console.log('🔄 Blob → Base64 dönüşümü...');
      const aiDataURL = await blobToBase64(aiBlob);
      console.log('✅ AI Data URL oluşturuldu');
      
      setAiQRDataURL(aiDataURL);
      console.log('✅✅✅ AI QR hazır');
      
    } catch (error) {
      console.error('❌❌❌ AI QR hatası:', error);
      console.error('Hata detayı:', error.message);
      console.error('Stack:', error.stack);
      setAiError(error.message);
    } finally {
      setIsGeneratingAI(false);
      console.log('🏁 generateAIVersion tamamlandı');
    }
  };
  
  // ... geri kalan kod aynı (download fonksiyonları, render, vs)
  
  const handleDownloadStandard = () => {
    if (!qrDataURL) return;
    
    const link = document.createElement('a');
    link.href = qrDataURL;
    link.download = `qr-code-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('📥 Standart QR indirildi');
  };
  
  const handleDownloadAI = () => {
    if (!aiQRDataURL) return;
    
    const link = document.createElement('a');
    link.href = aiQRDataURL;
    link.download = `ai-qr-code-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    console.log('📥 AI QR indirildi');
  };
  
  return (
    <View style={styles.container}>
      
      {/* BAŞLIK */}
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeIcon}>✅</Text>
        </View>
        <Text style={styles.title}>Your QR Code is Ready!</Text>
        <Text style={styles.subtitle}>
          Scan it with your phone camera to test
        </Text>
      </View>
      
      {/* QR CARDS */}
      <View style={styles.cardsContainer}>
        
        {/* STANDART QR */}
        <View style={styles.qrCard}>
          <Text style={styles.cardTitle}>
            {qrType === 'standard' ? '📱 Your QR Code' : '📱 Standard Version'}
          </Text>
          
          <View style={styles.qrWrapper}>
            {Platform.OS === 'web' ? (
              <>
                <canvas
                  ref={canvasRef}
                  style={{
                    maxWidth: '100%',
                    height: 'auto',
                    borderRadius: 8,
                  }}
                />
                {isDrawing && (
                  <View style={styles.loadingOverlay}>
                    <Text style={styles.loadingText}>Drawing QR...</Text>
                  </View>
                )}
              </>
            ) : (
              <View style={styles.mobilePlaceholder}>
                <Text style={styles.placeholderIcon}>📱</Text>
                <Text style={styles.placeholderText}>Mobile View</Text>
              </View>
            )}
          </View>
          
          <TouchableOpacity
            style={[
              styles.downloadButton,
              !qrDataURL && styles.downloadButtonDisabled
            ]}
            onPress={handleDownloadStandard}
            disabled={!qrDataURL}
          >
            <Text style={styles.buttonIcon}>📥</Text>
            <Text style={styles.buttonText}>Download PNG</Text>
          </TouchableOpacity>
        </View>
        
        {/* AI QR */}
        {qrType !== 'standard' && (
          <View style={styles.qrCard}>
            <Text style={styles.cardTitle}>
              {qrType === 'custom' && '🎨 Custom AI QR'}
              {qrType === 'theme' && '🎭 Themed AI QR'}
            </Text>
            
            <View style={styles.qrWrapper}>
              {isGeneratingAI ? (
                <View style={styles.aiLoading}>
                  <Text style={styles.loadingSpinner}>⏳</Text>
                  <Text style={styles.loadingText}>Creating AI magic...</Text>
                  <Text style={styles.loadingSubtext}>Please wait (test: 3 seconds)</Text>
                </View>
              ) : aiError ? (
                <View style={styles.aiError}>
                  <Text style={styles.errorIcon}>⚠️</Text>
                  <Text style={styles.errorText}>{aiError}</Text>
                  <TouchableOpacity
                    style={styles.retryButton}
                    onPress={generateAIVersion}
                  >
                    <Text style={styles.retryText}>Retry</Text>
                  </TouchableOpacity>
                </View>
              ) : aiQRDataURL ? (
                <img
                  src={aiQRDataURL}
                  alt="AI QR Code"
                  style={{
                    maxWidth: '100%',
                    height: 'auto',
                    borderRadius: 8,
                  }}
                />
              ) : (
                <View style={styles.aiPlaceholder}>
                  <Text style={styles.placeholderIcon}>🎨</Text>
                  <Text style={styles.placeholderText}>Waiting for standard QR...</Text>
                </View>
              )}
            </View>
            
            {aiQRDataURL && (
              <TouchableOpacity
                style={styles.downloadButton}
                onPress={handleDownloadAI}
              >
                <Text style={styles.buttonIcon}>📥</Text>
                <Text style={styles.buttonText}>Download AI QR</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
        
      </View>
      
      {/* Geri kalan componentler aynı... */}
      
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 60,
    paddingHorizontal: 24,
    backgroundColor: `${colors.bgSecondary}50`,
  },
  
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  
  badge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: `${colors.success}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  
  badgeIcon: {
    fontSize: 32,
  },
  
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.textPrimary,
    marginBottom: 8,
    textAlign: 'center',
  },
  
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 32,
  },
  
  qrCard: {
    backgroundColor: colors.bgCard,
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: colors.border,
    minWidth: 320,
    flex: 1,
    maxWidth: 450,
    ...Platform.select({
      web: {
        boxShadow: '0px 8px 16px rgba(0, 0, 0, 0.3)',
      },
      default: {
        shadowColor: colors.black,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
        elevation: 8,
      },
    }),
  },
  
  cardTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
  },
  
  qrWrapper: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    minHeight: 400,
    position: 'relative',
  },
  
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: `${colors.white}CC`,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  
  loadingText: {
    fontSize: 16,
    color: colors.textMuted,
    fontWeight: '600',
  },
  
  mobilePlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  placeholderIcon: {
    fontSize: 64,
    marginBottom: 12,
  },
  
  placeholderText: {
    fontSize: 16,
    color: colors.textMuted,
    fontWeight: '600',
  },
  
  aiLoading: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  
  loadingSpinner: {
    fontSize: 48,
    marginBottom: 16,
  },
  
  loadingSubtext: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 8,
  },
  
  aiError: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  
  errorText: {
    fontSize: 14,
    color: colors.error,
    textAlign: 'center',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  
  retryButton: {
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  
  retryText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  
  aiPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  
  downloadButton: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  
  downloadButtonDisabled: {
    backgroundColor: colors.textDisabled,
    opacity: 0.5,
  },
  
  buttonIcon: {
    fontSize: 20,
  },
  
  buttonText: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
  },
  
  urlInfo: {
    backgroundColor: colors.bgCard,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    gap: 8,
    maxWidth: 800,
    alignSelf: 'center',
    width: '100%',
    marginBottom: 32,
  },
  
  urlLabel: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.textMuted,
  },
  
  urlText: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
    fontFamily: Platform.OS === 'web' ? 'monospace' : 'Courier',
  },
  
  actions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 32,
    flexWrap: 'wrap',
  },
  
  actionButton: {
    backgroundColor: colors.bgCard,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  
  actionIcon: {
    fontSize: 18,
  },
  
  actionText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.textPrimary,
  },
  
  stats: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 24,
    marginBottom: 32,
    flexWrap: 'wrap',
  },
  
  statBox: {
    alignItems: 'center',
  },
  
  statLabel: {
    fontSize: 14,
    color: colors.textMuted,
    marginBottom: 4,
  },
  
  statValue: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  
  aiNotice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: `${colors.info}15`,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: colors.info,
    maxWidth: 800,
    alignSelf: 'center',
  },
  
  aiNoticeIcon: {
    fontSize: 24,
  },
  
  aiNoticeText: {
    fontSize: 14,
    color: colors.textSecondary,
    flex: 1,
    lineHeight: 20,
  },
});