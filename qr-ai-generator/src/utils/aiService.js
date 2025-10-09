// src/utils/aiService.js
import axios from 'axios';

const HF_API_KEY = process.env.EXPO_PUBLIC_HF_API_KEY;

// Hugging Face Inference API endpoint
const INFERENCE_API_URL = 'https://api-inference.huggingface.co/models/monster-labs/control_v1p_sd15_qrcode_monster';

console.log('🔑 API Key kontrol:', HF_API_KEY ? `VAR (${HF_API_KEY.substring(0, 10)}...)` : 'YOK');

/**
 * AI QR KOD OLUŞTURMA
 * Monster Labs ControlNet QR Model
 */
export const generateAIQR = async (qrImageBase64, prompt, options = {}) => {
  console.log('🎨 AI QR generation başladı...');
  console.log('📝 Prompt:', prompt);
  console.log('🔑 API Key:', HF_API_KEY ? 'Var' : 'Yok');
  
  if (!HF_API_KEY) {
    throw new Error('HuggingFace API key bulunamadı. .env dosyasını kontrol edin.');
  }
  
  try {
    // Base64'ten data URL prefix'ini temizle
    const base64Data = qrImageBase64.replace(/^data:image\/\w+;base64,/, '');
    
    console.log('📤 API Request hazırlanıyor...');
    console.log('🖼️ QR Image base64 uzunluk:', base64Data.length);
    
    // API payload (Colab notebook'tan)
    const payload = {
      inputs: prompt,
      parameters: {
        num_inference_steps: options.steps || 40,
        guidance_scale: options.guidance || 7.5,
        controlnet_conditioning_scale: options.qrStrength || 2.0,
        negative_prompt: options.negative_prompt || 
          'ugly, disfigured, low quality, blurry, nsfw',
      },
      // QR image'ı condition image olarak gönder
      image: base64Data,
    };
    
    console.log('📤 Request gönderiliyor...');
    
    const response = await axios({
      method: 'POST',
      url: INFERENCE_API_URL,
      headers: {
        'Authorization': `Bearer ${HF_API_KEY}`,
        'Content-Type': 'application/json',
      },
      data: payload,
      responseType: 'blob',
      timeout: 180000, // 3 dakika
    });
    
    console.log('✅ Response alındı!');
    console.log('✅ Status:', response.status);
    console.log('✅ Content-Type:', response.headers['content-type']);
    console.log('✅ Blob size:', response.data.size, 'bytes');
    
    return response.data;
    
  } catch (error) {
    console.error('❌ AI QR hatası:', error);
    
    if (error.response) {
      console.error('❌ Status:', error.response.status);
      console.error('❌ Headers:', error.response.headers);
      
      // Response body'yi oku (blob olabilir)
      if (error.response.data instanceof Blob) {
        const text = await error.response.data.text();
        console.error('❌ Response Body:', text);
      } else {
        console.error('❌ Response Data:', error.response.data);
      }
      
      if (error.response.status === 503) {
        throw new Error('⏳ Model yükleniyor. Lütfen 20-30 saniye bekleyip tekrar deneyin.');
      } else if (error.response.status === 401 || error.response.status === 403) {
        throw new Error('🔑 API key sorunu. Token izinlerini kontrol edin (Write + Inference API).');
      } else if (error.response.status === 404) {
        throw new Error('❌ Model bulunamadı. Model adı doğru mu?');
      } else {
        throw new Error(`❌ API hatası (${error.response.status}). Console\'u kontrol edin.`);
      }
    } else if (error.request) {
      throw new Error('🌐 Network hatası. İnternet bağlantınızı kontrol edin.');
    } else {
      throw new Error(`❌ Hata: ${error.message}`);
    }
  }
};

/**
 * BLOB'U BASE64'E ÇEVİR
 */
export const blobToBase64 = (blob) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};