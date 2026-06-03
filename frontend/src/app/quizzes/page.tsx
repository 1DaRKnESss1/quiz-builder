import Link from 'next/link';
import { getQuizzes } from '@/services/api';
import QuizCard from '@/components/QuizCard/QuizCard';
import styles from './page.module.css';

export default async function QuizzesPage() {
  const quizzes = await getQuizzes();

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>All Quizzes</h1>
          <Link href="/create" className={styles.createBtn}>
            + Create Quiz
          </Link>
        </div>

        {quizzes.length === 0 ? (
          <div className={styles.empty}>
            <p>No quizzes yet.</p>
            <Link href="/create" className={styles.emptyLink}>
              Create your first quiz →
            </Link>
          </div>
        ) : (
          <div className={styles.list}>
            {quizzes.map((quiz) => (
              <QuizCard key={quiz.id} quiz={quiz} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
