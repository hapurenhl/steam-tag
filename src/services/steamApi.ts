import axios from 'axios';
import type { SteamApiResponse, SteamGame } from '@/components/SteamGameTag/types';

const STEAM_STORE_URL = 'https://store.steampowered.com/app';
const STEAM_IMAGE_CDN = 'https://cdn.akamai.steamstatic.com/steam/apps';

export async function fetchSteamGame(appId: number, language: 'zh' | 'en' = 'zh'): Promise<SteamGame> {
  const response = await axios.get(`/api/steam/${appId}`, {
    params: {
      cc: 'cn',
      l: language === 'zh' ? 'zh-CN' : 'en',
    },
  });

  const data: SteamApiResponse = response.data;

  const now = new Date().toISOString();

  const coverImage = data.capsule_image || 
    `${STEAM_IMAGE_CDN}/${appId}/capsule_231x87.jpg` || 
    `${STEAM_IMAGE_CDN}/${appId}/header.jpg`;

  if (data.is_free) {
    return {
      appId,
      name: data.name,
      price: {
        currency: 'CNY',
        initial: 0,
        final: 0,
        discountPercent: 0,
        formatted: language === 'zh' ? '免费' : 'Free',
      },
      isFree: true,
      genres: data.genres?.map(g => g.description) || [],
      developers: data.developers || [],
      publishers: data.publishers || [],
      releaseDate: data.release_date?.date || '',
      headerImage: coverImage,
      storeUrl: `${STEAM_STORE_URL}/${appId}/`,
      lastUpdated: now,
    };
  }

  if (!data.price_overview) {
    return {
      appId,
      name: data.name,
      price: {
        currency: 'CNY',
        initial: 0,
        final: 0,
        discountPercent: 0,
        formatted: language === 'zh' ? '即将推出' : 'Coming Soon',
      },
      isFree: false,
      genres: data.genres?.map(g => g.description) || [],
      developers: data.developers || [],
      publishers: data.publishers || [],
      releaseDate: data.release_date?.date || '',
      headerImage: coverImage,
      storeUrl: `${STEAM_STORE_URL}/${appId}/`,
      lastUpdated: now,
    };
  }

  return {
    appId,
    name: data.name,
    price: {
      currency: data.price_overview.currency,
      initial: data.price_overview.initial,
      final: data.price_overview.final,
      discountPercent: data.price_overview.discount_percent,
      formatted: data.price_overview.final_formatted,
    },
    isFree: false,
    genres: data.genres?.map(g => g.description) || [],
    developers: data.developers || [],
    publishers: data.publishers || [],
    releaseDate: data.release_date?.date || '',
    headerImage: coverImage,
    storeUrl: `${STEAM_STORE_URL}/${appId}/`,
    lastUpdated: now,
  };
}