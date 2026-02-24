export enum Difficulty {
  BEGINNER = '初级',
  INTERMEDIATE = '中级',
  ADVANCED = '高级'
}

export enum GrammarCategory {
  NON_FINITE = '非谓语动词',
  RELATIVE_CLAUSE = '定语从句',
  ADVERBIAL_CLAUSE = '状语从句',
  NOUN_CLAUSE = '名词性从句',
  CONJUNCTION = '连词',
  PREPOSITION = '介词'
}

export interface Question {
  id: string;
  sentence: string; // Use "____" for blanks
  options: string[];
  correctAnswer: string;
  explanation: {
    rule: string;
    example: string;
    commonMistakes: string;
    link?: string;
  };
  difficulty: Difficulty;
  category: GrammarCategory;
}

export interface UserAnswer {
  questionId: string;
  selectedAnswer: string;
  isCorrect: boolean;
}
