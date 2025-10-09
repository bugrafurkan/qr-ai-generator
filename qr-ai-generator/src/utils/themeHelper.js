import { themes } from '../data/themes';

/**
 * TEMA SEÇİM MANTIĞI
 * Kullanıcının seçimine göre doğru prompt'u döndürür
 */

// src/utils/themeHelper.js

export const getSelectedPrompt = (selectedTheme, customPrompt) => {
    // 1. Custom Prompt
    if (customPrompt && customPrompt.trim().length > 0) {
      return {
        type: 'custom',
        prompt: customPrompt.trim(), // ← "prompt" key'i olmalı
        hasPrompt: true,
      };
    }
    
    // 2. Tema
    if (selectedTheme) {
      const theme = themes.find(t => t.id === selectedTheme);
      if (theme && theme.prompt) {
        return {
          type: 'theme',
          prompt: theme.prompt, // ← "prompt" key'i olmalı
          themeName: theme.name,
          hasPrompt: true,
        };
      }
    }
    
    // 3. Standart
    return {
      type: 'standard',
      prompt: null,
      hasPrompt: false,
    };
  };


/**
 * URL'Yİ OTOMATİK DÜZELT
 * Kullanıcı "example.com" yazsa bile "https://example.com" yap
 */

export const normalizeURL = (url) => {
    if (!url) return '';
    
    const trimmed = url.trim();
    
    // Zaten protokol varsa olduğu gibi dön
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      return trimmed;
    }
    
    // www. ile başlıyorsa https ekle
    if (trimmed.startsWith('www.')) {
      return `https://${trimmed}`;
    }
    
    // Hiçbiri yoksa https ekle
    return `https://${trimmed}`;
  };
  
  /**
   * URL VALİDASYONU 
   * URL'nin geçerli olup olmadığını kontrol eder ve düzeltir
   */
  
  export const validateURL = (url) => {
    // Boş kontrol
    if (!url || url.trim().length === 0) {
      return {
        isValid: false,
        error: 'Please enter a URL',
        url: null,
      };
    }
    
    // URL formatı kontrol
    try {
      // Önce normalize et
      const normalized = normalizeURL(url);
      
      // URL objesi oluştur (geçersizse hata fırlatır)
      const urlObj = new URL(normalized);
      
      // Hostname kontrolü (en az bir nokta olmalı)
      if (!urlObj.hostname.includes('.')) {
        throw new Error('Invalid hostname');
      }
      
      return {
        isValid: true,
        url: normalized, // Düzeltilmiş URL'yi dön
        error: null,
      };
    } catch (error) {
      return {
        isValid: false,
        error: 'Please enter a valid URL (e.g., example.com)',
        url: null,
      };
    }
  };
/**
 * GENERATE BUTONU AKTİF Mİ?
 * Butonun aktif olması için gerekli koşulları kontrol eder
 */

export const canGenerate = (url, selectedTheme, customPrompt) => {
  // URL mutlaka olmalı
  const urlValidation = validateURL(url);
  if (!urlValidation.isValid) {
    return {
      canGenerate: false,
      reason: urlValidation.error,
    };
  }
  
  // URL varsa yeterli (tema/prompt opsiyonel)
  // Standart QR de üretebiliriz
  return {
    canGenerate: true,
    reason: null,
  };
};

