import { AcademyGrammarLesson } from '../types';
import { A1_GRAMMAR_RULES } from './grammar140/a1Rules';
import { A2_GRAMMAR_RULES } from './grammar140/a2Rules';
import { B1_GRAMMAR_RULES } from './grammar140/b1Rules';
import { B2_GRAMMAR_RULES } from './grammar140/b2Rules';
import { C1_GRAMMAR_RULES } from './grammar140/c1Rules';
import { C2_GRAMMAR_RULES } from './grammar140/c2Rules';

export const ACADEMY_GRAMMAR_LESSONS: AcademyGrammarLesson[] = [
  ...A1_GRAMMAR_RULES,
  ...A2_GRAMMAR_RULES,
  ...B1_GRAMMAR_RULES,
  ...B2_GRAMMAR_RULES,
  ...C1_GRAMMAR_RULES,
  ...C2_GRAMMAR_RULES
];
