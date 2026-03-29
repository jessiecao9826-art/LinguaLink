'use client';

import Link from 'next/link';
import styles from './Header.module.css';

interface HeaderProps {
  showBack?: boolean;
  showLogout?: boolean;
}

export default function Header({ showBack, showLogout }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link href="/">翻译</Link>
      </div>
      <nav className={styles.nav}>
        <Link href="/history" className={styles.navLink}>历史记录</Link>
        {showBack && (
          <Link href="/" className={styles.navLink}>返回</Link>
        )}
        {showLogout ? (
          <button className={styles.navLink} onClick={async () => {
            await fetch('/api/auth/logout', { method: 'POST' });
            window.location.href = '/';
          }}>退出</button>
        ) : (
          <Link href="/auth/login" className={styles.navLink}>登录</Link>
        )}
      </nav>
    </header>
  );
}
