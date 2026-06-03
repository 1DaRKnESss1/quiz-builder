import Link from 'next/link';
import styles from './Navbar.module.css';

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link href="/quizzes" className={styles.brand}>
          Quiz Builder
        </Link>
        <div className={styles.links}>
          <Link href="/quizzes" className={styles.link}>All Quizzes</Link>
          <Link href="/create" className={styles.createLink}>+ Create</Link>
        </div>
      </div>
    </nav>
  );
}
