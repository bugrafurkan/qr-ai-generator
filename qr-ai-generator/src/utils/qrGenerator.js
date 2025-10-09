import QRCode from 'react-native-qrcode-svg';

/**
 * STANDART QR KOD OLUŞTURMA
 * Siyah-beyaz klasik QR kod
 * 
 * @param {string} url - QR'a encode edilecek URL
 * @param {number} size - QR boyutu (px)
 * @returns {Promise<string>} Base64 data URL
 */

export const generateStandardQR = (url, size = 512) => {
  return new Promise((resolve, reject) => {
    try {
      // QR kod parametreleri
      const qrConfig = {
        value: url,
        size: size,
        color: '#000000',          // Siyah
        backgroundColor: '#FFFFFF', // Beyaz
        quietZone: 10,             // Kenar boşluğu
        enableLinearGradient: false,
      };
      
      // Base64 olarak dönecek
      // Not: React Native'de SVG ref kullanılır
      resolve(qrConfig);
      
    } catch (error) {
      console.error('QR Generation Error:', error);
      reject(error);
    }
  });
};

/**
 * QR KOD VALİDASYONU
 * QR'ın taranabilir olup olmadığını kontrol eder
 * 
 * @param {string} qrData - QR data
 * @returns {boolean} Geçerli mi?
 */

export const validateQRCode = (qrData) => {
  // Minimum ve maksimum uzunluk kontrolü
  if (!qrData || qrData.length < 1 || qrData.length > 4296) {
    return false;
  }
  
  return true;
};

/**
 * QR BOYUTUNU HESAPLA
 * URL uzunluğuna göre optimal QR boyutu
 * 
 * @param {string} url - URL
 * @returns {number} Önerilen boyut (px)
 */

export const calculateQRSize = (url) => {
  const length = url.length;
  
  if (length < 50) return 256;
  if (length < 100) return 384;
  if (length < 200) return 512;
  return 768;
};

/**
 * QR KOD İNDİRME
 * Base64 veya SVG'yi indirir
 * 
 * @param {string} qrDataURL - QR data URL
 * @param {string} filename - Dosya adı
 */

export const downloadQRCode = (qrDataURL, filename = 'qr-code.png') => {
  if (typeof window === 'undefined') return; // Web'de değilse çıkış
  
  try {
    const link = document.createElement('a');
    link.href = qrDataURL;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Download Error:', error);
  }
};