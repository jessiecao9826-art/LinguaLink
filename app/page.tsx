'use client';

import { useState, useCallback } from 'react';
import Header from '@/components/Header';
import LanguageSlider from '@/components/LanguageSlider';
import TranslatorInput from '@/components/TranslatorInput';
import TranslatorOutput from '@/components/TranslatorOutput';
import styles from './page.module.css';
import type { Language } from '@/types';

export default function HomePage() {
  const [direction, setDirection] = useState<'zh-en' | 'en-zh'>('zh-en');
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const sourceLang: Language = direction === 'zh-en' ? 'zh' : 'en';
  const targetLang: Language = direction === 'zh-en' ? 'en' : 'zh';
  const inputPlaceholder = direction === 'zh-en' ? '输入中文...' : 'Enter English...';

  const handleTranslate = useCallback(async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, source_lang: sourceLang, target_lang: targetLang }),
      });
      const data = await res.json();
      setOutput(data.translated_text || '翻译失败，请重试');
    } catch {
      setOutput('网络错误，请重试');
    } finally {
      setIsLoading(false);
    }
  }, [input, sourceLang, targetLang]);

  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.container}>
        <div className={styles.card}>
          <LanguageSlider value={direction} onChange={setDirection} />

          <div className={styles.inputSection}>
            <TranslatorInput
              value={input}
              onChange={setInput}
              placeholder={inputPlaceholder}
            />
          </div>

          <button
            className={styles.translateButton}
            onClick={handleTranslate}
            disabled={!input.trim() || isLoading}
            type="button"
          >
            {isLoading ? '翻译中...' : '翻译'}
          </button>

          <div className={styles.outputSection}>
            <TranslatorOutput value={output} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </main>
  );
}