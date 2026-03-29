import AuthForm from '@/components/AuthForm';
import styles from '../login/page.module.css';

export default function RegisterPage() {
  return (
    <main className={styles.main}>
      <AuthForm mode="register" />
    </main>
  );
}