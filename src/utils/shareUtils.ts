import { AppUILanguage } from '../types';

export function getShareMessage(language: AppUILanguage = 'ar'): { title: string; text: string; url: string } {
  const url = typeof window !== 'undefined' ? window.location.origin : 'https://ais-dev-hcw5czdij62sjagtc6yscq-96340576771.europe-west1.run.app';
  
  if (language === 'es') {
    return {
      title: 'HABLAMOS 2027 • Academia Real de Español',
      text: '¡Aprende español con HABLAMOS! 🇪🇸📚 Descubre lecciones, ejercicios y nuestra Biblioteca de Lectura. ¡Empieza gratis!',
      url
    };
  }
  if (language === 'en') {
    return {
      title: 'HABLAMOS 2027 • Real Spanish Academy',
      text: 'Learn Spanish with HABLAMOS! 🇪🇸📚 Explore lessons, exercises and our Reading Library. Start learning for free!',
      url
    };
  }
  return {
    title: 'HABLAMOS 2027 • الأكاديمية الملكية للإسبانية',
    text: 'تعلم الإسبانية مع HABLAMOS! 🇪🇸📚 اكتشف الدروس والتمارين ومكتبة القراءة وابدأ رحلتك مجانًا!',
    url
  };
}

export async function shareHablamosApp(language: AppUILanguage = 'ar'): Promise<{ success: boolean; method: 'native' | 'clipboard' }> {
  const shareData = getShareMessage(language);

  // 1. Try Native Web Share API (Android / PWA supported browsers)
  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: shareData.title,
        text: shareData.text,
        url: shareData.url
      });
      return { success: true, method: 'native' };
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        return { success: false, method: 'native' }; // User cancelled
      }
    }
  }

  // 2. Reliable Fallback to Clipboard Copy
  try {
    const fullMessage = `${shareData.text}\n${shareData.url}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(fullMessage);
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = fullMessage;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
    }
    return { success: true, method: 'clipboard' };
  } catch {
    return { success: false, method: 'clipboard' };
  }
}
