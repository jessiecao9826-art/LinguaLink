'use client';

import { useState } from 'react';
import styles from './TranslatorOutput.module.css';

interface TranslatorOutputProps {
  value: string;
  isLoading?: boolean;
}

export default function TranslatorOutput({ value, isLoading }: TranslatorOutputProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!value) return;
    await navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.output} ${value ? styles.hasValue : ''}`}>
        {isLoading ? (
          <span className={styles.loading}>翻译中...</span>
        ) : value ? (
          value
        ) : (
          <span className={styles.placeholder}>译文将显示在这里</span>
        )}
      </div>
      {value && (
        <button
          className={`${styles.copyButton} ${copied ? styles.copied : ''}`}
          onClick={handleCopy}
          type="button"
        >
          {copied ? '已复制 ✓' : '复制'}
        </button>
      )}
    </div>
  );
}