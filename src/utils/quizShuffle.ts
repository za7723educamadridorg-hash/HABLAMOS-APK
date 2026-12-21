/**
 * Quiz answer shuffling and randomization utility
 * Guarantees:
 * 1. Correct answer appears randomly across positions 1, 2, 3, and 4 (indices 0, 1, 2, 3)
 * 2. Wrong answers (distractors) are also dynamically shuffled for every quiz attempt
 * 3. Never uses static array index to determine correctness; uses stable unique IDs and explicit correctness check
 * 4. Balanced distribution across multiple questions with consecutive repeat avoidance
 */

export interface QuizOptionItem {
  id: string;
  text: string;
  isCorrect: boolean;
}

/**
 * High-entropy Fisher-Yates shuffle
 */
export function shuffleArray<T>(items: T[]): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Generates a balanced, non-repeating sequence of target slot indices [0..numOptions-1]
 * for a series of questions to guarantee that correct answers are evenly spread across
 * all positions (1, 2, 3, 4) without predictable sequences or cycles.
 */
export function generateBalancedSlots(totalQuestions: number, numOptions: number = 4): number[] {
  const slots: number[] = [];
  let lastSlot = -1;

  while (slots.length < totalQuestions) {
    const cycle = shuffleArray(Array.from({ length: numOptions }, (_, i) => i));
    
    // Ensure the first item of this cycle is not identical to the last item of the previous cycle
    if (cycle[0] === lastSlot && numOptions > 1) {
      const temp = cycle[0];
      cycle[0] = cycle[1];
      cycle[1] = temp;
    }

    for (const s of cycle) {
      if (slots.length < totalQuestions) {
        slots.push(s);
        lastSlot = s;
      }
    }
  }

  return slots;
}

export interface ShuffledQuestionOptions {
  options: string[];
  optionItems: QuizOptionItem[];
  correctAnswer: string;
  correctSlotIndex: number;
}

/**
 * Shuffles an option list such that the correctAnswer is placed into targetSlot
 * (or randomly selected if targetSlot is omitted), and all distractors are randomized.
 */
export function shuffleQuestionOptions(
  rawOptions: string[],
  correctAnswer: string,
  targetSlot?: number,
  previousSlot?: number
): ShuffledQuestionOptions {
  if (!rawOptions || rawOptions.length === 0) {
    const singleItem: QuizOptionItem = {
      id: `opt-0-${Date.now()}`,
      text: correctAnswer,
      isCorrect: true
    };
    return {
      options: [correctAnswer],
      optionItems: [singleItem],
      correctAnswer,
      correctSlotIndex: 0
    };
  }

  const cleanCorrect = correctAnswer.trim();
  const normCorrect = cleanCorrect.toLowerCase();

  // Deduplicate and isolate distractors
  const distractors = rawOptions.filter(
    (opt) => opt.trim().toLowerCase() !== normCorrect
  );

  // Shuffle distractors
  const shuffledDistractors = shuffleArray(distractors);
  const totalSlots = Math.min(rawOptions.length, shuffledDistractors.length + 1);

  // Determine slot for correct answer
  let slot = 0;
  if (typeof targetSlot === 'number' && targetSlot >= 0 && targetSlot < totalSlots) {
    slot = targetSlot;
  } else {
    const availableSlots = Array.from({ length: totalSlots }, (_, i) => i);
    const candidateSlots = availableSlots.filter((s) => s !== previousSlot);
    const pool = candidateSlots.length > 0 ? candidateSlots : availableSlots;
    slot = pool[Math.floor(Math.random() * pool.length)];
  }

  // Build the final array
  const finalOptions: string[] = [];
  let distractorIdx = 0;

  for (let i = 0; i < totalSlots; i++) {
    if (i === slot) {
      finalOptions.push(cleanCorrect);
    } else if (distractorIdx < shuffledDistractors.length) {
      finalOptions.push(shuffledDistractors[distractorIdx++].trim());
    }
  }

  // Ensure correct answer exists
  if (!finalOptions.some((o) => o.trim().toLowerCase() === normCorrect)) {
    finalOptions.push(cleanCorrect);
  }

  const resolvedSlot = finalOptions.findIndex(
    (o) => o.trim().toLowerCase() === normCorrect
  );

  const optionItems: QuizOptionItem[] = finalOptions.map((optText, idx) => ({
    id: `opt-${idx}-${encodeURIComponent(optText.slice(0, 10))}`,
    text: optText,
    isCorrect: optText.trim().toLowerCase() === normCorrect
  }));

  return {
    options: finalOptions,
    optionItems,
    correctAnswer: cleanCorrect,
    correctSlotIndex: resolvedSlot >= 0 ? resolvedSlot : 0
  };
}

/**
 * Robust verification comparing string values regardless of position or index
 */
export function isAnswerCorrect(userAnswer?: string | null, correctAnswer?: string | null): boolean {
  if (!userAnswer || !correctAnswer) return false;
  const cleanUser = userAnswer.trim().toLowerCase().replace(/[.,!?;:¿¡]/g, '');
  const cleanCorrect = correctAnswer.trim().toLowerCase().replace(/[.,!?;:¿¡]/g, '');
  return cleanUser === cleanCorrect;
}

/**
 * Shuffles word tokens for arrange-words exercises so the original sentence is not pre-arranged
 */
export function shuffleWordTokens(tokens: string[], originalSentence?: string): string[] {
  if (!tokens || tokens.length <= 1) return tokens;
  let shuffled = shuffleArray(tokens);

  if (originalSentence && shuffled.join(' ').trim().toLowerCase() === originalSentence.trim().toLowerCase()) {
    shuffled = shuffleArray(tokens);
  }

  return shuffled;
}
