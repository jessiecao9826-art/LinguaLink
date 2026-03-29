'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import HistoryList from '@/components/HistoryList';
import styles from './page.module.css';
import type { Translation } from '@/types';

export default function HistoryPage() {
  const [history, setHistory] = useState<Translation[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const checkUser = async () => {
      const res = await fetch('/api/auth/me');
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  useEffect(() => {
    if (!user) return;
    const fetchHistory = async () => {
      try {
        const res = await fetch('/api/history');
        if (res.ok) {
          const data = await res.json();
          setHistory(data);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, [user]);

  const handleDelete = async (id: string) => {
    await fetch(`/api/history?id=${id}`, { method: 'DELETE' });
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <main className={styles.main}>
      <Header showBack showLogout />
      <div className={styles.container}>
        <h1 className={styles.title}>翻译历史</h1>

        {loading ? (
          <div className={styles.loading}>加载中...</div>
        ) : !user ? (
          <div className={styles.empty}>
            <p>请登录后查看云端历史记录</p>
            <a href="/auth/login">登录</a>
          </div>
        ) : history.length === 0 ? (
          <div className={styles.empty}>
            <p>暂无翻译记录</p>
            <a href="/">开始翻译</a>
          </div>
        ) : (
          <ul className={styles.list}>
            {history.map((item) => (
              <li key={item.id} className={styles.item}>
                <div className={styles.meta}>
                  <span className={styles.direction}>
                    {item.source_lang === 'zh' ? '中→英' : '英→中'}
                  </span>
                  <span className={styles.date}>
                    {new Date(item.created_at).toLocaleString('zh-CN')}
                  </span>
                </div>
                <div className={styles.text}>
                  <div className={styles.source}>{item.source_text}</div>
                  <div className={styles.arrow}>↓</div>
                  <div className={styles.translated}>{item.translated_text}</div>
                </div>
                <button
                  className={styles.deleteButton}
                  onClick={() => handleDelete(item.id)}
                  type="button"
                >
                  删除
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}