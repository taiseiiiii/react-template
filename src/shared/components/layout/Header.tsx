import { Link } from 'react-router';
import { ThemeToggle } from '@/features/theme/components/ThemeToggle';
import styles from './Header.module.scss';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.title}>
          <h1>React App</h1>
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
