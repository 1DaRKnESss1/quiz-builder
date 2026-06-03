export type QuestionType = 'boolean' | 'input' | 'checkbox';

export interface Question {
  id: number;
  type: QuestionType;
  text: string;
  options: string[] | null;
  correct: string[] | null;
  quizId: number;
}

export interface Quiz {
  id: number;
  title: string;
  createdAt: string;
  questions: Question[];
}

export interface QuizListItem {
  id: number;
  title: string;
  createdAt: string;
  questionCount: number;
}

export interface CreateQuestionInput {
  type: QuestionType;
  text: string;
  options?: string[];
  correct?: string[];
}

export interface CreateQuizInput {
  title: string;
  questions: CreateQuestionInput[];
}
