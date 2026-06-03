'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { deleteQuiz } from '@/services/api';
import type { QuizListItem } from '@/types/quiz';
import styles from './QuizCard.module.css';

interface Props {
  quiz: QuizListItem;
}

export default function QuizCard({ quiz }: Props) {
  const router = useRouter();

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (!confirm(`Delete "${quiz.title}"?`)) return;
    await deleteQuiz(quiz.id);
    router.refresh();
  };

  return (
    <Link href={`/quizzes/${quiz.id}`} className={styles.card}>
      <div className={styles.info}>
        <p className={styles.title}>{quiz.title}</p>
        <p className={styles.meta}>
          {quiz.questionCount} question{quiz.questionCount !== 1 ? 's' : ''}
        </p>
      </div>
      <button
        className={styles.deleteBtn}
        onClick={handleDelete}
        aria-label="Delete quiz"
      >
        ×
      </button>
    </Link>
  );
}
