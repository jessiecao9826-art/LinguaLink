'use client';

import { useHistory } from '@/hooks/useHistory';
import styles from './HistoryList.module.css';

interface HistoryListProps {
  userId?: string;
}

export default function HistoryList({ userId }: HistoryListProps) {
  const { history, deleteHistory } = useHistory(userId);
  const displayHistory = history.slice(0, 5);

  if (displayHistory.length === 0) {
    return null;
  }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>最近翻译</h3>
      <ul className={styles.list}>
        {displayHistory.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={styles.meta}>
              <span className={styles.direction}>
                {item.source_lang === 'zh' ? '中→英' : '英→中'}
              </span>
              <span className={styles.date}>
                {new Date(item.created_at).toLocaleString('zh-CN', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            <div className={styles.text}>
              <div className={styles.source}>{item.source_text.slice(0, 50)}{item.source_text.length > 50 ? '...' : ''}</div>
              <div className={styles.translated}>{item.translated_text.slice(0, 50)}{item.translated_text.length > 50 ? '...' : ''}</div>
            </div>
            <button
              className={styles.deleteButton}
              onClick={() => deleteHistory(item.id)}
              type="button"
              aria-label="删除"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
      {history.length > 5 && (
        <a href="/history" className={styles.viewMore}>查看全部 {history.length} 条</a>
      )}
    </div>
  );
}