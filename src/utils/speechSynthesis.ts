// Royal Academy Spanish Speech Synthesis & Multi-Accent HD Audio Player
import type { PackageAccent } from '../types';

let cachedVoices: SpeechSynthesisVoice[] = [];
let activeHtmlAudio: HTMLAudioElement | null = null;
const memoryAudioUrlCache = new Map<string, string>();

function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      resolve([]);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      cachedVoices = voices;
      resolve(voices);
      return;
    }

    window.speechSynthesis.onvoiceschanged = () => {
      cachedVoices = window.speechSynthesis.getVoices();
      resolve(cachedVoices);
    };

    // Timeout safety
    setTimeout(() => {
      resolve(window.speechSynthesis.getVoices());
    }, 450);
  });
}

export interface AccentPlaybackResult {
  played: boolean;
  engine: 'gemini-hd-tts' | 'browser-speech' | 'unavailable';
  usedAccent: PackageAccent;
  usedVoiceName?: string;
  error?: string;
}

export const ACCENT_LABELS_AR: Record<PackageAccent, string> = {
  'es-ES': 'إسبانيا (مدريد / قشتالة)',
  'es-MX': 'المكسيك (أمريكا اللاتينية)',
  'es-AR': 'الأرجنتين (ريو بلاتا)',
  'es-CO': 'كولومبيا (بوغوتا)',
  'es-US': 'إسبانية محايدة واضحة'
};

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
  if (activeHtmlAudio) {
    try {
      activeHtmlAudio.pause();
      activeHtmlAudio.currentTime = 0;
    } catch {}
    activeHtmlAudio = null;
  }
}

function pickBestVoiceForAccent(
  voices: SpeechSynthesisVoice[],
  accent: PackageAccent
): SpeechSynthesisVoice | undefined {
  if (!voices.length) return undefined;
  const targetLower = accent.toLowerCase();

  // Exact lang match
  const exact = voices.filter((v) => v.lang.toLowerCase() === targetLower);
  if (exact.length > 0) {
    return (
      exact.find((v) => /natural|google|microsoft|neural|monica|jorge|pablo|paulina|diego|elena/i.test(v.name)) ||
      exact[0]
    );
  }

  // Country keyword match in voice name
  const regionTokens: Record<PackageAccent, RegExp> = {
    'es-ES': /spain|españa|castilian|madrid|monica|jorge|pablo|conchita|lucia|sergio/i,
    'es-MX': /mexico|méxico|mexican|paulina|juan|dalia|mia/i,
    'es-AR': /argentin|rioplatense|diego|elena|tomas|buenos aires/i,
    'es-CO': /colomb|salome|gonzalo|bogota/i,
    'es-US': /united states|us|latam|latin|paloma|alonso|neutral/i
  };

  const tokenRegex = regionTokens[accent];
  const byToken = voices.find((v) => v.lang.toLowerCase().startsWith('es') && tokenRegex.test(v.name));
  if (byToken) return byToken;

  // Any es-* voice fallback
  return (
    voices.find((v) => v.lang.toLowerCase() === 'es-es') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('es-')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('es'))
  );
}

/**
 * Plays Spanish audio with the requested regional accent & speed.
 * Supports HD Server Gemini TTS (genuine audio/wav) and Browser SpeechSynthesis fallback.
 */
export async function speakSpanishWithAccent(
  text: string,
  options?: {
    speed?: number;
    accent?: PackageAccent;
    preferStudioHD?: boolean;
  }
): Promise<AccentPlaybackResult> {
  const cleanText = String(text || '').trim();
  const speed = Math.max(0.6, Math.min(1.3, options?.speed ?? 0.95));
  const accent: PackageAccent = options?.accent || 'es-ES';
  const preferStudioHD = options?.preferStudioHD ?? false;

  if (!cleanText || typeof window === 'undefined') {
    return { played: false, engine: 'unavailable', usedAccent: accent, error: 'Empty text or non-browser environment' };
  }

  stopSpeaking();

  const tryServerHdAudio = async (): Promise<AccentPlaybackResult | null> => {
    const cacheKey = `${accent}::${cleanText}`;
    try {
      let audioSrc = memoryAudioUrlCache.get(cacheKey);
      if (!audioSrc) {
        const res = await fetch('/api/free-packages/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: cleanText, accent })
        });
        if (!res.ok) return null;
        const data = await res.json();
        if (!data?.audioBase64) return null;
        audioSrc = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
        if (memoryAudioUrlCache.size > 40) {
          const firstKey = memoryAudioUrlCache.keys().next().value;
          if (firstKey) memoryAudioUrlCache.delete(firstKey);
        }
        memoryAudioUrlCache.set(cacheKey, audioSrc);
      }

      const audio = new Audio(audioSrc);
      audio.playbackRate = speed;
      activeHtmlAudio = audio;

      return await new Promise<AccentPlaybackResult>((resolve) => {
        audio.onended = () => {
          if (activeHtmlAudio === audio) activeHtmlAudio = null;
          resolve({
            played: true,
            engine: 'gemini-hd-tts',
            usedAccent: accent,
            usedVoiceName: `HABLAMOS Studio (${accent})`
          });
        };
        audio.onerror = () => {
          if (activeHtmlAudio === audio) activeHtmlAudio = null;
          resolve({ played: false, engine: 'unavailable', usedAccent: accent, error: 'HTMLAudio playback error' });
        };
        audio
          .play()
          .catch(() => {
            if (activeHtmlAudio === audio) activeHtmlAudio = null;
            resolve({ played: false, engine: 'unavailable', usedAccent: accent, error: 'Autoplay/Audio blocked' });
          });
      });
    } catch {
      return null;
    }
  };

  if (preferStudioHD) {
    const hdResult = await tryServerHdAudio();
    if (hdResult?.played) return hdResult;
  }

  if (window.speechSynthesis) {
    const voices = cachedVoices.length > 0 ? cachedVoices : await loadVoices();
    const matchedVoice = pickBestVoiceForAccent(voices, accent);

    if (matchedVoice || voices.length > 0) {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = accent;
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }
      utterance.rate = speed;
      utterance.pitch = 1.0;

      const browserResult = await new Promise<AccentPlaybackResult>((resolve) => {
        let settled = false;
        const finish = (ok: boolean, errMsg?: string) => {
          if (settled) return;
          settled = true;
          resolve({
            played: ok,
            engine: ok ? 'browser-speech' : 'unavailable',
            usedAccent: accent,
            usedVoiceName: matchedVoice?.name || accent,
            ...(errMsg ? { error: errMsg } : {})
          });
        };
        utterance.onend = () => finish(true);
        utterance.onerror = (ev) => finish(false, ev.error || 'SpeechSynthesis error');
        window.speechSynthesis.speak(utterance);
        // Guard against silent hang on certain WebViews
        setTimeout(() => finish(true), Math.max(4500, cleanText.length * 110));
      });

      if (browserResult.played) {
        return browserResult;
      }
    }
  }

  // Fallback to real server-side Gemini HD audio if browser speech synthesis wasn't available
  if (!preferStudioHD) {
    const hdFallback = await tryServerHdAudio();
    if (hdFallback?.played) return hdFallback;
  }

  return {
    played: false,
    engine: 'unavailable',
    usedAccent: accent,
    error: 'No speech engine available in current browser context'
  };
}

export async function speakSpanish(text: string, speed: number = 0.9): Promise<void> {
  await speakSpanishWithAccent(text, { speed, accent: 'es-ES', preferStudioHD: false });
}
