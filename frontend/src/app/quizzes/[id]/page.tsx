import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getQuiz } from '@/services/api';
import styles from './page.module.css';

function typeLabel(type: string) {
  if (type === 'boolean') return 'True / False';
  if (type === 'input') return 'Short Answer';
  if (type === 'checkbox') return 'Multiple Choice';
  return type;
}

export default async function QuizDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  let quiz;
  try {
    quiz = await getQuiz(Number(id));
  } catch {
    notFound();
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <div className={styles.back}>
          <Link href="/quizzes" className={styles.backLink}>
            ← All Quizzes
          </Link>
        </div>

        <h1 className={styles.title}>{quiz.title}</h1>
        <p className={styles.meta}>
          {quiz.questions.length} question{quiz.questions.length !== 1 ? 's' : ''}
        </p>

        <div className={styles.questions}>
          {quiz.questions.map((q, i) => (
            <div key={q.id} className={styles.questionCard}>
              <div className={styles.questionHeader}>
                <span className={styles.badge}>Q{i + 1}</span>
                <span className={styles.type}>{typeLabel(q.type)}</span>
              </div>
              <p className={styles.questionText}>{q.text}</p>

              {q.type === 'boolean' && (
                <div className={styles.booleanOptions}>
                  <span className={styles.optionChip}>True</span>
                  <span className={styles.optionChip}>False</span>
                </div>
              )}

              {q.type === 'input' && (
                <div className={styles.inputPreview}>Short text answer</div>
              )}

              {q.type === 'checkbox' && q.options && (
                <ul className={styles.checkboxOptions}>
                  {q.options.map((opt, optI) => {
                    const isCorrect = q.correct?.includes(opt);
                    return (
                      <li
                        key={optI}
                        className={`${styles.optionItem} ${isCorrect ? styles.correct : ''}`}
                      >
                        <span className={styles.optionDot} />
                        {opt}
                        {isCorrect && (
                          <span className={styles.correctMark}>✓</span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
