import type { SteamGameTagProps } from '@/components/SteamGameTag/types';
import { useSteamGame } from '@/components/SteamGameTag/hooks/useSteamGame';
import { getTimeAgo } from '@/utils/priceFormatter';
import { AlertCircle, ChevronRight } from 'lucide-react';

export function SteamGameTag({
  appId,
  className = '',
  onClick,
  showDiscountTag = true,
  autoRefresh = false,
  refreshInterval = 300000,
  language = 'zh',
}: SteamGameTagProps) {
  const { game, loading, error } = useSteamGame(appId, language, autoRefresh, refreshInterval);

  const handleClick = () => {
    if (game) {
      onClick?.(game);
      window.open(game.storeUrl, '_blank');
    }
  };

  if (loading) {
    return (
      <div className={`flex items-center gap-4 p-3 rounded-xl bg-gray-800 shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${className}`} onClick={handleClick}>
        <div className="w-16 h-16 rounded-lg bg-gray-700 animate-pulse" />
        <div className="flex-1 min-w-0">
          <div className="h-4 w-24 bg-gray-600 rounded animate-pulse mb-2" />
          <div className="flex items-center gap-2">
            <div className="h-5 w-16 bg-gray-600 rounded animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`flex items-center gap-4 p-3 rounded-xl bg-gray-800 shadow-md ${className}`}>
        <div className="w-16 h-16 rounded-lg bg-gray-700 flex items-center justify-center">
          <AlertCircle className="w-8 h-8 text-gray-500" />
        </div>
        <div className="flex-1">
          <p className="text-white font-semibold">Error</p>
          <p className="text-gray-400 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!game) return null;

  const isDiscounted = game.price.discountPercent > 0;

  return (
    <div
      className={`flex items-center gap-4 p-3 rounded-xl bg-gray-800 shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 ${className}`}
      onClick={handleClick}
    >
      <div className="relative flex-shrink-0">
        <img
          src={game.headerImage}
          alt={game.name}
          className="w-16 h-16 rounded-lg object-cover"
        />
        {showDiscountTag && isDiscounted && (
          <div className="absolute -top-1 -right-1 px-2 py-0.5 bg-red-500 text-white text-xs font-bold rounded-full">
            -{game.price.discountPercent}%
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-white font-semibold text-base truncate">{game.name}</h3>
        
        <div className="flex items-center gap-2 mt-1">
          {!game.isFree && isDiscounted && (
            <span className="text-gray-500 text-sm line-through">
              {(game.price.initial / 100).toFixed(2)}
            </span>
          )}
          <span className={`text-lg font-bold ${
            game.isFree ? 'text-green-400' : 
            isDiscounted ? 'text-red-400' : 'text-white'
          }`}>
            {game.price.formatted}
          </span>
        </div>

        {game.lastUpdated && (
          <p className="text-gray-500 text-xs mt-1">
            {language === 'zh' ? '更新于' : 'Updated '}{getTimeAgo(game.lastUpdated)}
          </p>
        )}
      </div>

      <ChevronRight className="w-5 h-5 text-gray-500 flex-shrink-0" />
    </div>
  );
}