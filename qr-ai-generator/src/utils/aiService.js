// src/utils/aiService.js
import axios from 'axios';

const HF_API_KEY = process.env.EXPO_PUBLIC_HF_API_KEY;
const LOCAL_CONTROLNET_URL = process.env.EXPO_PUBLIC_LOCAL_CONTROLNET_URL;

// Hugging Face Inference API endpoint
const HF_MODEL_ID = process.env.EXPO_PUBLIC_HF_MODEL_ID ||
  'monster-labs/control_v1p_sd15_qrcode_monster';
const INFERENCE_API_URL = `https://api-inference.huggingface.co/models/${HF_MODEL_ID}`;

console.log('🔑 API Key kontrol:', HF_API_KEY ? `VAR (${HF_API_KEY.substring(0, 10)}...)` : 'YOK');

/**
 * AI QR KOD OLUŞTURMA
 * Monster Labs ControlNet QR Model
 */
export const generateAIQR = async (qrImageBase64, prompt, options = {}) => {
  console.log('🎨 AI QR generation başladı...');
  console.log('📝 Prompt:', prompt);
  console.log('🔑 API Key:', HF_API_KEY ? 'Var' : 'Yok');
  console.log('🏠 Local ControlNet URL:', LOCAL_CONTROLNET_URL || 'Tanımlı değil');

  if (!LOCAL_CONTROLNET_URL && !HF_API_KEY) {
    throw new Error('HuggingFace API key bulunamadı. .env dosyasını kontrol edin.');
  }

  try {
    // Base64'ten data URL prefix'ini temizle
    const base64Data = qrImageBase64.replace(/^data:image\/\w+;base64,/, '');
    
    console.log('📤 API Request hazırlanıyor...');
    console.log('🖼️ QR Image base64 uzunluk:', base64Data.length);
    
    // Eğer local bir ControlNet sunucusu tanımlıysa onu kullan
    if (LOCAL_CONTROLNET_URL) {
      console.log('🛰️ Local ControlNet sunucusu kullanılıyor');

      const endpoint = `${LOCAL_CONTROLNET_URL.replace(/\/$/, '')}/generate`;
      const response = await axios({
        method: 'POST',
        url: endpoint,
        headers: {
          'Content-Type': 'application/json',
        },
        data: {
          prompt,
          qr_image: base64Data,
          negative_prompt: options.negative_prompt || 'ugly, disfigured, low quality, blurry, nsfw',
          num_inference_steps: options.steps || 40,
          guidance_scale: options.guidance || 7.5,
          controlnet_conditioning_scale: options.qrStrength || 2.0,
        },
        timeout: 180000,
      });

      console.log('✅ Local response alındı!');
      const imageBase64 = response.data?.image_base64 || response.data?.imageBase64;

      if (!imageBase64) {
        throw new Error('Local ControlNet API yanıtında image_base64 alanı bulunamadı.');
      }

      const blob = base64ToBlob(imageBase64);
      console.log('✅ Local response blob\'a dönüştürüldü:', blob.size, 'bytes');
      return blob;
    }

    // API payload (Colab notebook'tan)
    const payload = {
      inputs: {
        prompt,
        // Hugging Face Inference API data URL formatını bekler
        image: `data:image/png;base64,${base64Data}`,
      },
      parameters: {
        num_inference_steps: options.steps || 40,
        guidance_scale: options.guidance || 7.5,
        controlnet_conditioning_scale: options.qrStrength || 2.0,
        negative_prompt: options.negative_prompt ||
          'ugly, disfigured, low quality, blurry, nsfw',
      },
      options: {
        wait_for_model: true,
      },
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
        throw new Error('❌ Model bulunamadı veya erişilemiyor. Hugging Face deposuna erişim izniniz olduğundan emin olun ve `EXPO_PUBLIC_HF_MODEL_ID` değişkenini kontrol edin.');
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

/**
 * BASE64 STRING → BLOB
 */
const base64ToBlob = (base64, contentType = 'image/png') => {
  const cleanBase64 = base64.includes(',') ? base64.split(',')[1] : base64;

  let byteString;
  if (typeof atob === 'function') {
    byteString = atob(cleanBase64);
  } else if (typeof globalThis !== 'undefined' && typeof globalThis.atob === 'function') {
    byteString = globalThis.atob(cleanBase64);
  } else if (typeof Buffer !== 'undefined') {
    byteString = Buffer.from(cleanBase64, 'base64').toString('binary');
  } else {
    throw new Error('Base64 decode desteklenmiyor.');
  }

  const byteArray = new Uint8Array(byteString.length);
  for (let i = 0; i < byteString.length; i += 1) {
    byteArray[i] = byteString.charCodeAt(i);
  }

  return new Blob([byteArray], { type: contentType });
};