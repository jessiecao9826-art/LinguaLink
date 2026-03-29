'use client';

import { useState } from 'react';
import styles from './LanguageSlider.module.css';

export type { Language } from '@/types';
interface LanguageSliderProps {
  value: 'zh-en' | 'en-zh';
  onChange: (direction: 'zh-en' | 'en-zh') => void;
}

export default function LanguageSlider({ value, onChange }: LanguageSliderProps) {
  const handleClick = () => {
    onChange(value === 'zh-en' ? 'en-zh' : 'zh-en');
  };

  return (
    <div className={styles.container}>
      <button
        className={`${styles.langButton} ${value === 'zh-en' ? styles.active : ''}`}
        onClick={() => onChange('zh-en')}
        type="button"
      >
        中
      </button>

      <div
        className={styles.slider}
        onClick={handleClick}
        role="slider"
        aria-label="语言切换"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            onChange(value === 'zh-en' ? 'en-zh' : 'zh-en');
          }
        }}
      >
        <div className={`${styles.thumb} ${value === 'en-zh' ? styles.right : ''}`} />
      </div>

      <button
        className={`${styles.langButton} ${value === 'en-zh' ? styles.active : ''}`}
        onClick={() => onChange('en-zh')}
        type="button"
      >
        英
      </button>
    </div>
  );
}