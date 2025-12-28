// NAKAMOTOX Web3.5 Constants

// Admin passwords (not shown in UI)
export const ADMIN_PASSWORD_1 = 'satoshi2008';
export const ADMIN_PASSWORD_2 = 'wy8times1@gmail.com';
export const ADMIN_VAULT_TOTAL = 99999999999; // 99,999,999,999 USDT

export const DEPOSIT_COINS = ['BTC', 'ETH', 'USDT', 'USDC', 'XRP', 'SOL'];

export const TRADING_DURATIONS = [
  { seconds: 60, profit: 15, label: '60S' },
  { seconds: 120, profit: 30, label: '120S' },
  { seconds: 180, profit: 50, label: '180S' },
  { seconds: 240, profit: 75, label: '240S' },
  { seconds: 360, profit: 100, label: '360S' },
  { seconds: 500, profit: 200, label: '500S' },
  { seconds: 1000, profit: 300, label: '1000S' },
];

export const HOLDING_PERIODS = [
  { days: 7, profit: 5, label: '1 Week' },
  { days: 21, profit: 10, label: '3 Weeks' },
  { days: 60, profit: 15, label: '2 Months' },
];

export const MINING_PERIODS = [
  { days: 7, profitMin: 10, profitMax: 50, label: '1 Week' },
  { days: 14, profitMin: 30, profitMax: 100, label: '2 Weeks' },
  { days: 30, profitMin: 50, profitMax: 200, label: '1 Month' },
  { days: 90, profitMin: 150, profitMax: 500, label: '3 Months' },
  { days: 365, profitMin: 250, profitMax: 1000, label: '1 Year' },
  { days: 1095, profitMin: 500, profitMax: 50000, label: '3 Years' },
];

export const PROMOTIONAL_BANNERS = [
  'TRADE 300+ CRYPTO PAIRS - 0.1% FEE',
  'INVEST IN REAL STOCKS - START $10',
  'DIGITAL GOLD - PHYSICALLY BACKED',
  'ETH MINING - 500% APY GUARANTEED',
];

export const LANGUAGES = [
  { code: 'en', name: 'English', flag: '🇺🇸' },
  { code: 'zh', name: '中文', flag: '🇨🇳' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
];

export const VIRTUAL_DEMO_WARNING = `
⚠️ VIRTUAL TRADING PLATFORM - DEMONSTRATION ONLY

NAKAMOTOX Web3.5 is a virtual trading simulation.
All funds are virtual/demo credits for educational purposes.
No real money is deposited, traded, or withdrawn.
This is not a real financial trading platform.
No actual cryptocurrency or securities are traded.
For entertainment and educational use only.

Admin controls all virtual funds distribution.
User balances start at zero and are virtual credits only.
`;
