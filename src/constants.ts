import { Question, Difficulty, GrammarCategory } from './types';

export const QUESTIONS: Question[] = [
  {
    id: '1',
    sentence: "____ tired, she still finished the report.",
    options: ["Although", "Because", "Unless", "Since"],
    correctAnswer: "Although",
    explanation: {
      rule: "Although 引导让步状语从句，表示'尽管'。主句通常不用 but，但可以用 still 或 yet。",
      example: "Although it was raining, they went out for a walk.",
      commonMistakes: "容易受中文影响在后面加 but。错误：Although... but...",
      link: "https://www.bing.com/search?q=although+usage+grammar"
    },
    difficulty: Difficulty.BEGINNER,
    category: GrammarCategory.ADVERBIAL_CLAUSE
  },
  {
    id: '2',
    sentence: "The boy ____ is wearing a red hat is my brother.",
    options: ["who", "which", "whose", "whom"],
    correctAnswer: "who",
    explanation: {
      rule: "who 引导定语从句，先行词是人（The boy），在从句中作主语。",
      example: "The girl who lives next door is a doctor.",
      commonMistakes: "混淆 who 和 which。which 用于先行词是物的情况。",
      link: "https://www.bing.com/search?q=relative+clause+who+vs+which"
    },
    difficulty: Difficulty.BEGINNER,
    category: GrammarCategory.RELATIVE_CLAUSE
  },
  {
    id: '3',
    sentence: "I don't know ____ he will come or not.",
    options: ["whether", "if", "that", "what"],
    correctAnswer: "whether",
    explanation: {
      rule: "whether... or not 是固定搭配，表示'是否'。虽然 if 也可以表示'是否'，但通常不直接跟 or not 连用。",
      example: "I wonder whether it will rain tomorrow.",
      commonMistakes: "在 or not 存在时使用 that 或 if。",
      link: "https://www.bing.com/search?q=whether+vs+if+grammar"
    },
    difficulty: Difficulty.INTERMEDIATE,
    category: GrammarCategory.NOUN_CLAUSE
  },
  {
    id: '4',
    sentence: "____ the homework, he went out to play football.",
    options: ["Having finished", "Finished", "To finish", "Finish"],
    correctAnswer: "Having finished",
    explanation: {
      rule: "现在分词的完成式（Having done）表示该动作发生在主句动作之前。这里'完成作业'发生在'去踢球'之前。",
      example: "Having seen the film, I don't want to see it again.",
      commonMistakes: "误用一般式 Finishing，虽然有时可接受，但 Having finished 更强调先后顺序。",
      link: "https://www.bing.com/search?q=present+participle+perfect+form"
    },
    difficulty: Difficulty.ADVANCED,
    category: GrammarCategory.NON_FINITE
  },
  {
    id: '5',
    sentence: "This is the museum ____ we visited last year.",
    options: ["which", "where", "when", "who"],
    correctAnswer: "which",
    explanation: {
      rule: "which 引导定语从句，先行词是物（museum），在从句中作 visit 的宾语。注意：如果从句是 we stayed，则用 where。",
      example: "The book which I bought is very interesting.",
      commonMistakes: "看到地点就选 where。要看先行词在从句中充当什么成分。",
      link: "https://www.bing.com/search?q=relative+pronoun+which+vs+where"
    },
    difficulty: Difficulty.INTERMEDIATE,
    category: GrammarCategory.RELATIVE_CLAUSE
  },
  {
    id: '6',
    sentence: "You won't pass the exam ____ you work hard.",
    options: ["unless", "if", "because", "since"],
    correctAnswer: "unless",
    explanation: {
      rule: "unless 相当于 if... not，表示'除非'。",
      example: "I'll be there at 8:00 unless I'm delayed.",
      commonMistakes: "混淆 unless 和 if。Unless you work hard = If you don't work hard.",
      link: "https://www.bing.com/search?q=unless+grammar+usage"
    },
    difficulty: Difficulty.BEGINNER,
    category: GrammarCategory.ADVERBIAL_CLAUSE
  },
  {
    id: '7',
    sentence: "____ by the news, he couldn't say a word.",
    options: ["Shocked", "Shocking", "To shock", "Shock"],
    correctAnswer: "Shocked",
    explanation: {
      rule: "过去分词（Done）表示被动或状态。这里主语 he 与 shock 是被动关系，即'被消息震惊'。",
      example: "Interested in the story, the boy read it again.",
      commonMistakes: "误用现在分词 Shocking，Shocking 通常形容事物令人震惊。",
      link: "https://www.bing.com/search?q=past+participle+as+adverbial"
    },
    difficulty: Difficulty.ADVANCED,
    category: GrammarCategory.NON_FINITE
  },
  {
    id: '8',
    sentence: "He is the man ____ son won the first prize.",
    options: ["whose", "who", "whom", "which"],
    correctAnswer: "whose",
    explanation: {
      rule: "whose 是关系代词的所有格，表示'谁的'，修饰后面的名词 son。",
      example: "The house whose roof is red is mine.",
      commonMistakes: "误用 who。Who 不能表示所属关系。",
      link: "https://www.bing.com/search?q=relative+pronoun+whose"
    },
    difficulty: Difficulty.INTERMEDIATE,
    category: GrammarCategory.RELATIVE_CLAUSE
  }
];

export const ENCOURAGEMENT_MESSAGES = {
  perfect: "太棒了！你是语法大师！🌟",
  good: "做得不错！继续保持！👍",
  average: "加油，再接再厉！💪",
  poor: "别灰心，多看解析，你一定行！📖"
};
