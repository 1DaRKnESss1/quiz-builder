import type { Quiz, QuizListItem, CreateQuizInput } from '@/types/quiz';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001';

export async function getQuizzes(): Promise<QuizListItem[]> {
  const res = await fetch(`${API_URL}/quizzes`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch quizzes');
  return res.json();
}

export async function getQuiz(id: number): Promise<Quiz> {
  const res = await fetch(`${API_URL}/quizzes/${id}`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch quiz');
  return res.json();
}

export async function createQuiz(data: CreateQuizInput): Promise<Quiz> {
  const res = await fetch(`${API_URL}/quizzes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create quiz');
  return res.json();
}

export async function deleteQuiz(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/quizzes/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete quiz');
}
