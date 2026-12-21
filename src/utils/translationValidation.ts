/**
 * Global Translation Validation & Language Detection Engine
 * 
 * Enforces strict quality, completeness, and consistency:
 * - Detects source language automatically
 * - Detects untranslated source-language text
 * - Detects mixed-language output (e.g., Arabic mixed with Spanish)
 * - Validates output before displaying or saving
 * - Allows legitimate exceptions (URLs, emails, numbers, brand names)
 */

export interface TranslationValidationResult {
  isValid: boolean;
  sanitizedText: string;
  reason?: string;
  untranslatedTokens?: string[];
}

// Arabic character range regex
export const ARABIC_CHAR_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]/;
export const ARABIC_WORD_REGEX = /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+/g;

// Latin / Spanish character range regex
export const LATIN_CHAR_REGEX = /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]/;
export const LATIN_WORD_REGEX = /[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ]+/g;

// Known technical terms, brand names, and entities allowed to remain unchanged
const ALLOWED_ENTITIES = new Set([
  'hablamos', 'google', 'ml kit', 'pwa', 'wifi', 'wi-fi', 'gps', 'pdf', 'usb',
  'sim', 'a1', 'a2', 'b1', 'b2', 'c1', 'c2', 'sms', 'id', 'iban', 'eur', 'usd',
  'madrid', 'barcelona', 'valencia', 'sevilla', 'toledo', 'granada', 'malaga',
  'cairo', 'riyadh', 'dubai', 'casablanca', 'rabat', 'amman', 'beirut'
]);

/**
 * Detects the dominant language of a given string.
 */
export function detectLanguage(text: string): 'es' | 'ar' | 'unknown' {
  if (!text || !text.trim()) return 'unknown';

  let arabicCount = 0;
  let latinCount = 0;

  for (const char of text) {
    if (ARABIC_CHAR_REGEX.test(char)) {
      arabicCount++;
    } else if (LATIN_CHAR_REGEX.test(char)) {
      latinCount++;
    }
  }

  if (arabicCount > latinCount) return 'ar';
  if (latinCount > arabicCount) return 'es';
  if (arabicCount > 0 && arabicCount === latinCount) return 'ar';

  return 'unknown';
}

/**
 * Checks if a token is a legitimate exception that shouldn't be forced to translate.
 * Examples: Numbers, URLs, emails, symbols, technical codes (A2, USB), brand names.
 */
export function isAllowedException(token: string): boolean {
  if (!token) return true;
  const clean = token.trim().toLowerCase().replace(/^[¿?¡!.,;:()"'`]+|[¿?¡!.,;:()"'`]+$/g, '');
  if (!clean) return true;

  // Pure numbers (digits, percentages, currency)
  if (/^[\d٠-٩.,$%€#+\-]+$/.test(clean)) return true;

  // URL or web link
  if (/^(https?:\/\/|www\.|\S+\.(com|org|net|es|edu|gov|io|app))/i.test(clean)) return true;

  // Email address
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return true;

  // Known entity or acronym
  if (ALLOWED_ENTITIES.has(clean)) return true;

  // Standalone single letters or symbols
  if (clean.length === 1 && !LATIN_CHAR_REGEX.test(clean) && !ARABIC_CHAR_REGEX.test(clean)) {
    return true;
  }

  return false;
}

/**
 * Sanitizes translation output to eliminate dictionary artifacts like slashes (e.g., 'de / desde' or 'من / عن')
 * and normalizes punctuation.
 */
export function sanitizeTranslationText(text: string, targetLang: 'es' | 'ar'): string {
  if (!text) return '';

  let sanitized = text;

  // Eliminate slashes caused by dictionary alternatives (e.g. 'de / desde' -> 'de', 'من / عن' -> 'من')
  sanitized = sanitized.replace(/(\S+)\s*\/\s*(\S+)/g, (match, first, second) => {
    // If it's a date or fraction like 2026/09 or 1/2, keep it
    if (/^\d+$/.test(first) && /^\d+$/.test(second)) {
      return match;
    }
    // Otherwise keep the primary first term
    return first;
  });

  // Normalize excessive spaces
  sanitized = sanitized.replace(/\s+/g, ' ').trim();

  // Fix punctuation spacing
  if (targetLang === 'es') {
    // Spanish punctuation: inverted question mark ¿ and exclamation ¡
    // If sentence contains a question word or ends with ?, ensure opening ¿
    const isQuestion = sanitized.includes('?') || /^(dónde|adónde|cómo|cuándo|por qué|qué|quién|cuál|cuánto)/i.test(sanitized);
    if (isQuestion) {
      if (!sanitized.startsWith('¿')) {
        sanitized = `¿${sanitized}`;
      }
      if (!sanitized.endsWith('?')) {
        sanitized = sanitized.replace(/[.؟]+$/, '') + '?';
      }
    }

    // Capitalize first letter (handling ¿ if present)
    if (sanitized.startsWith('¿') && sanitized.length > 1) {
      sanitized = '¿' + sanitized.charAt(1).toUpperCase() + sanitized.slice(2);
    } else if (sanitized.startsWith('¡') && sanitized.length > 1) {
      sanitized = '¡' + sanitized.charAt(1).toUpperCase() + sanitized.slice(2);
    } else if (sanitized.length > 0) {
      sanitized = sanitized.charAt(0).toUpperCase() + sanitized.slice(1);
    }
  } else if (targetLang === 'ar') {
    // Arabic punctuation: ends with Arabic question mark ؟ if it is a question
    sanitized = sanitized.replace(/\?/g, '؟');
    const isQuestion = sanitized.includes('؟') || /^(أين|كيف|متى|لماذا|ما|ماذا|من|كم|أي|هل)/.test(sanitized);
    if (isQuestion && !sanitized.endsWith('؟')) {
      sanitized = sanitized.replace(/[.]+$/, '') + '؟';
    }
  }

  return sanitized;
}

/**
 * Validates whether the translation output is complete, free of untranslated source-language words,
 * and matches the requested target language.
 */
export function validateTranslationOutput(
  rawOutput: string,
  targetLang: 'es' | 'ar',
  sourceLang: 'es' | 'ar'
): TranslationValidationResult {
  if (!rawOutput || !rawOutput.trim()) {
    return {
      isValid: false,
      sanitizedText: '',
      reason: 'Empty translation output'
    };
  }

  const sanitized = sanitizeTranslationText(rawOutput, targetLang);
  const untranslatedTokens: string[] = [];

  // 1. Check for Target Language = Spanish ('es')
  if (targetLang === 'es') {
    // There must be ZERO Arabic characters left in the output, since Spanish never uses Arabic script!
    const arabicMatches = sanitized.match(ARABIC_WORD_REGEX);
    if (arabicMatches && arabicMatches.length > 0) {
      for (const word of arabicMatches) {
        if (!isAllowedException(word)) {
          untranslatedTokens.push(word);
        }
      }
    }

    if (untranslatedTokens.length > 0) {
      return {
        isValid: false,
        sanitizedText: sanitized,
        reason: `Mixed-language defect detected: Arabic text [${untranslatedTokens.join(', ')}] was left untranslated in Spanish output.`,
        untranslatedTokens
      };
    }

    // Verify that the output actually contains Latin letters (not just symbols or punctuation)
    if (!LATIN_CHAR_REGEX.test(sanitized) && !/^[\d٠-٩.,$%€#+\-\s]+$/.test(sanitized)) {
      return {
        isValid: false,
        sanitizedText: sanitized,
        reason: 'Output does not contain valid Spanish text.'
      };
    }
  }

  // 2. Check for Target Language = Arabic ('ar')
  if (targetLang === 'ar') {
    // Scan all Latin tokens in Arabic output.
    // Only genuine allowed exceptions (numbers, brand names, URLs, emails, acronyms) are permitted!
    const latinMatches = sanitized.match(LATIN_WORD_REGEX);
    if (latinMatches && latinMatches.length > 0) {
      for (const word of latinMatches) {
        if (!isAllowedException(word)) {
          untranslatedTokens.push(word);
        }
      }
    }

    if (untranslatedTokens.length > 0) {
      return {
        isValid: false,
        sanitizedText: sanitized,
        reason: `Mixed-language defect detected: Spanish text [${untranslatedTokens.join(', ')}] was left untranslated in Arabic output.`,
        untranslatedTokens
      };
    }

    // Verify that the output actually contains Arabic letters (or valid numbers)
    if (!ARABIC_CHAR_REGEX.test(sanitized) && !/^[\d٠-٩.,$%€#+\-\s]+$/.test(sanitized)) {
      return {
        isValid: false,
        sanitizedText: sanitized,
        reason: 'Output does not contain valid Arabic text.'
      };
    }
  }

  return {
    isValid: true,
    sanitizedText: sanitized
  };
}
