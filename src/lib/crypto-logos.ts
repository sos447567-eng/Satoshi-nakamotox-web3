// Crypto Logo Mapping - Official logos
export const cryptoLogos: Record<string, string> = {
  BTC: '/images/logo_bitcoin_20251225_163206.png',
  ETH: '/images/logo_ethereum_20251225_163204.png',
  BNB: '/images/logo_binance_20251225_163204.png',
  SOL: '/images/logo_solana_20251225_163205.png',
  USDT: '/images/logo_usdt_20251225_163206.png',
  USDC: 'https://images.unsplash.com/photo-1651054558996-03455fe2702f?w=200&auto=format&fit=crop&q=80',
  XRP: 'https://images.unsplash.com/photo-1651055678337-bbe6661e5d92?w=200&auto=format&fit=crop&q=80',
  ADA: 'https://images.unsplash.com/photo-1643449689391-f798261a16ee?w=200&auto=format&fit=crop&q=80',
  DOGE: 'https://images.unsplash.com/photo-1652991588468-f3c7e2083ab7?w=200&auto=format&fit=crop&q=80',
  DOT: 'https://images.unsplash.com/photo-1651055699023-36d26d793a21?w=200&auto=format&fit=crop&q=80',
  MATIC: 'https://images.unsplash.com/photo-1643408875993-d7566153dd89?w=200&auto=format&fit=crop&q=80',
  AVAX: 'https://images.unsplash.com/photo-1657548465923-b518a6508e0d?w=200&auto=format&fit=crop&q=80',
  LINK: 'https://images.unsplash.com/photo-1634038971644-edcec93436d1?w=200&auto=format&fit=crop&q=80',
  UNI: 'https://images.unsplash.com/photo-1668903678362-0fbcb9108d53?w=200&auto=format&fit=crop&q=80',
  ATOM: 'https://images.unsplash.com/photo-1694279901445-2007392c4bf9?w=200&auto=format&fit=crop&q=80',
  LTC: 'https://images.unsplash.com/photo-1651054558996-03455fe2702f?w=200&auto=format&fit=crop&q=80',
  NEAR: 'https://images.unsplash.com/photo-1651055678337-bbe6661e5d92?w=200&auto=format&fit=crop&q=80',
};

// Stock logos (using company initials or generic icons)
export const stockLogos: Record<string, string> = {
  AAPL: 'https://logo.clearbit.com/apple.com',
  MSFT: 'https://logo.clearbit.com/microsoft.com',
  GOOGL: 'https://logo.clearbit.com/google.com',
  AMZN: 'https://logo.clearbit.com/amazon.com',
  TSLA: 'https://logo.clearbit.com/tesla.com',
  META: 'https://logo.clearbit.com/meta.com',
  NVDA: 'https://logo.clearbit.com/nvidia.com',
  JPM: 'https://logo.clearbit.com/jpmorganchase.com',
  BAC: 'https://logo.clearbit.com/bankofamerica.com',
  WFC: 'https://logo.clearbit.com/wellsfargo.com',
  JNJ: 'https://logo.clearbit.com/jnj.com',
  UNH: 'https://logo.clearbit.com/unitedhealthgroup.com',
};

// Gold/Metal icons
export const metalIcons: Record<string, string> = {
  'XAU/USD': 'https://images.unsplash.com/photo-1598561222812-63429c3eee2f?w=200&auto=format&fit=crop&q=80',
  'GC': 'https://images.unsplash.com/photo-1707569590646-2a51751bb9ef?w=200&auto=format&fit=crop&q=80',
  'GLD': 'https://images.unsplash.com/photo-1643768479891-ea1066aadc6f?w=200&auto=format&fit=crop&q=80',
  'IAU': 'https://images.unsplash.com/photo-1623743576591-7ee312be29f1?w=200&auto=format&fit=crop&q=80',
  'SGOL': 'https://images.unsplash.com/photo-1750841896972-7e78c4ba21d2?w=200&auto=format&fit=crop&q=80',
  'XAG/USD': 'https://images.unsplash.com/photo-1584714553043-78bfa00f168a?w=200&auto=format&fit=crop&q=80',
};

export const getCryptoLogo = (symbol: string): string => {
  return cryptoLogos[symbol] || 'https://images.unsplash.com/photo-1651054558996-03455fe2702f?w=200&auto=format&fit=crop&q=80';
};

export const getStockLogo = (symbol: string): string => {
  return stockLogos[symbol] || 'https://logo.clearbit.com/example.com';
};

export const getMetalIcon = (symbol: string): string => {
  return metalIcons[symbol] || 'https://images.unsplash.com/photo-1598561222812-63429c3eee2f?w=200&auto=format&fit=crop&q=80';
};
