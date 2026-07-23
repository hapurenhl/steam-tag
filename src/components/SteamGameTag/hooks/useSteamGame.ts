import { useState, useEffect, useCallback } from 'react';
import { fetchSteamGame } from '@/services/steamApi';
import type { SteamGame } from '@/components/SteamGameTag/types';

interface UseSteamGameResult {
  game: SteamGame | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

const CACHE_KEY_PREFIX = 'steam_game_';
const CACHE_TTL = 5 * 60 * 1000;

function getCachedGame(appId: number): SteamGame | null {
  try {
    const cached = localStorage.getItem(`${CACHE_KEY_PREFIX}${appId}`);
    if (!cached) return null;

    const parsed = JSON.parse(cached);
    const now = Date.now();
    if (now - parsed.timestamp > CACHE_TTL) {
      localStorage.removeItem(`${CACHE_KEY_PREFIX}${appId}`);
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function setCachedGame(appId: number, game: SteamGame): void {
  try {
    localStorage.setItem(`${CACHE_KEY_PREFIX}${appId}`, JSON.stringify({
      timestamp: Date.now(),
      data: game,
    }));
  } catch {
    // localStorage unavailable
  }
}

export function useSteamGame(
  appId: number,
  language: 'zh' | 'en' = 'zh',
  autoRefresh: boolean = false,
  refreshInterval: number = 300000
): UseSteamGameResult {
  const [game, setGame] = useState<SteamGame | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadGame = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const cached = getCachedGame(appId);
      if (cached) {
        setGame(cached);
        setLoading(false);
      }

      const data = await fetchSteamGame(appId, language);
      setCachedGame(appId, data);
      setGame(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch game data');
    } finally {
      setLoading(false);
    }
  }, [appId, language]);

  useEffect(() => {
    loadGame();
  }, [loadGame]);

  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      loadGame();
    }, refreshInterval);

    return () => clearInterval(interval);
  }, [autoRefresh, refreshInterval, loadGame]);

  return {
    game,
    loading,
    error,
    refresh: loadGame,
  };
}