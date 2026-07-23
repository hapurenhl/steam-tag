export function formatPrice(price: number, currency: string = 'CNY'): string {
  if (price === 0) {
    return '免费';
  }

  const priceInYuan = price / 100;
  
  switch (currency) {
    case 'CNY':
      return `¥${priceInYuan.toFixed(2)}`;
    case 'USD':
      return `$${priceInYuan.toFixed(2)}`;
    case 'EUR':
      return `€${priceInYuan.toFixed(2)}`;
    default:
      return `${currency} ${priceInYuan.toFixed(2)}`;
  }
}

export function formatOriginalPrice(price: number, currency: string = 'CNY'): string {
  const priceInYuan = price / 100;
  
  switch (currency) {
    case 'CNY':
      return `¥${priceInYuan.toFixed(2)}`;
    case 'USD':
      return `$${priceInYuan.toFixed(2)}`;
    case 'EUR':
      return `€${priceInYuan.toFixed(2)}`;
    default:
      return `${currency} ${priceInYuan.toFixed(2)}`;
  }
}

export function getTimeAgo(date: string): string {
  const now = new Date();
  const past = new Date(date);
  const diffMs = now.getTime() - past.getTime();
  const diffMins = Math.floor(diffMs / 60000);

  if (diffMins < 1) {
    return '刚刚';
  }
  if (diffMins < 60) {
    return `${diffMins}分钟前`;
  }
  if (diffMins < 1440) {
    return `${Math.floor(diffMins / 60)}小时前`;
  }
  return `${Math.floor(diffMins / 1440)}天前`;
}