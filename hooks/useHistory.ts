'use client';

import { useState, useEffect, useCallback } from 'react';
import type { Translation } from '@/types';

const LOCAL_STORAGE_KEY = 'translation_history';
const MAX_LOCAL_HISTORY = 100;

export function useHistory(userId?: string) {
  const [localHistory, setLocalHistory] = useState<Translation[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) {
      try {
        setLocalHistory(JSON.parse(stored));
      } catch {
        localStorage.removeItem(LOCAL_STORAGE_KEY);
      }
    }
  }, []);

  const saveToLocal = useCallback((item: Translation) => {
    setLocalHistory((prev) => {
      const updated = [item, ...prev].slice(0, MAX_LOCAL_HISTORY);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const addHistory = useCallback(async (item: Omit<Translation, 'id' | 'created_at'>) => {
    const newItem: Translation = {
      ...item,
      id: `local-${Date.now()}`,
      created_at: new Date().toISOString(),
    };

    saveToLocal(newItem);

    if (userId) {
      try {
        await fetch('/api/history', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newItem),
        });
      } catch {
        // 云端同步失败不影响本地
      }
    }
  }, [userId, saveToLocal]);

  const deleteHistory = useCallback(async (id: string) => {
    setLocalHistory((prev) => {
      const updated = prev.filter((item) => item.id !== id);
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    if (userId) {
      try {
        await fetch(`/api/history?id=${id}`, { method: 'DELETE' });
      } catch {
        // ignore
      }
    }
  }, [userId]);

  return { history: localHistory, addHistory, deleteHistory };
}