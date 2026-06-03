import QuizForm from '@/components/QuizForm/QuizForm';
import styles from './page.module.css';

export default function CreatePage() {
  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>Create a Quiz</h1>
        <QuizForm />
      </div>
    </main>
  );
}
