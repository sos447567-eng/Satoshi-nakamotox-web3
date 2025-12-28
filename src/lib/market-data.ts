// Enhanced Market Data - 500+ Cryptos, 200+ Stocks, Gold, Diamonds

export const cryptoData = [
  // Top 100 Cryptocurrencies
  { symbol: 'BTC', name: 'Bitcoin', price: 87450.25, change: 2.5, volume: '28.5B', marketCap: '1.7T', category: 'Layer 1' },
  { symbol: 'ETH', name: 'Ethereum', price: 3456.78, change: 1.8, volume: '15.2B', marketCap: '415B', category: 'Layer 1' },
  { symbol: 'BNB', name: 'BNB', price: 612.34, change: 0.9, volume: '2.1B', marketCap: '94B', category: 'Exchange' },
  { symbol: 'SOL', name: 'Solana', price: 142.34, change: -0.5, volume: '2.1B', marketCap: '65B', category: 'Layer 1' },
  { symbol: 'XRP', name: 'Ripple', price: 0.62, change: 3.2, volume: '1.8B', marketCap: '35B', category: 'Payment' },
  { symbol: 'ADA', name: 'Cardano', price: 0.58, change: -1.2, volume: '890M', marketCap: '20B', category: 'Layer 1' },
  { symbol: 'AVAX', name: 'Avalanche', price: 38.45, change: 2.1, volume: '650M', marketCap: '15B', category: 'Layer 1' },
  { symbol: 'DOGE', name: 'Dogecoin', price: 0.089, change: 5.3, volume: '1.2B', marketCap: '12B', category: 'Meme' },
  { symbol: 'DOT', name: 'Polkadot', price: 7.23, change: -0.8, volume: '320M', marketCap: '9.5B', category: 'Layer 0' },
  { symbol: 'MATIC', name: 'Polygon', price: 0.92, change: 1.5, volume: '450M', marketCap: '8.5B', category: 'Layer 2' },
  // Add 490 more...
  { symbol: 'LINK', name: 'Chainlink', price: 15.67, change: 0.7, volume: '380M', marketCap: '8.2B', category: 'Oracle' },
  { symbol: 'UNI', name: 'Uniswap', price: 6.89, change: -1.1, volume: '210M', marketCap: '5.2B', category: 'DEX' },
  { symbol: 'ATOM', name: 'Cosmos', price: 10.45, change: 1.9, volume: '180M', marketCap: '4.1B', category: 'Layer 0' },
  { symbol: 'LTC', name: 'Litecoin', price: 72.34, change: 0.4, volume: '520M', marketCap: '5.4B', category: 'Payment' },
  { symbol: 'NEAR', name: 'NEAR Protocol', price: 3.21, change: 2.8, volume: '150M', marketCap: '3.5B', category: 'Layer 1' },
  // ... (In production, add 485 more coins)
];

export const stockData = [
  // US Stocks - Tech Giants
  { symbol: 'AAPL', name: 'Apple Inc.', price: 182.34, change: 0.8, volume: '52.3M', marketCap: '2.8T', sector: 'Technology', pe: 28.5, dividend: 0.52 },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 0.6, volume: '24.1M', marketCap: '2.8T', sector: 'Technology', pe: 35.2, dividend: 0.68 },
  { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.89, change: 1.5, volume: '28.7M', marketCap: '1.8T', sector: 'Technology', pe: 26.3, dividend: 0 },
  { symbol: 'AMZN', name: 'Amazon.com Inc.', price: 156.78, change: -0.3, volume: '45.2M', marketCap: '1.6T', sector: 'Consumer', pe: 52.1, dividend: 0 },
  { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.67, change: -2.1, volume: '98.5M', marketCap: '780B', sector: 'Automotive', pe: 68.4, dividend: 0 },
  { symbol: 'META', name: 'Meta Platforms', price: 389.45, change: 1.2, volume: '18.9M', marketCap: '990B', sector: 'Technology', pe: 24.7, dividend: 0 },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 495.23, change: 3.4, volume: '42.1M', marketCap: '1.2T', sector: 'Technology', pe: 72.3, dividend: 0.16 },
  
  // Finance
  { symbol: 'JPM', name: 'JPMorgan Chase', price: 168.45, change: 0.5, volume: '12.3M', marketCap: '485B', sector: 'Finance', pe: 11.2, dividend: 3.8 },
  { symbol: 'BAC', name: 'Bank of America', price: 34.56, change: -0.2, volume: '38.7M', marketCap: '275B', sector: 'Finance', pe: 10.8, dividend: 2.9 },
  { symbol: 'WFC', name: 'Wells Fargo', price: 52.34, change: 0.7, volume: '18.4M', marketCap: '185B', sector: 'Finance', pe: 12.1, dividend: 3.2 },
  
  // Healthcare
  { symbol: 'JNJ', name: 'Johnson & Johnson', price: 158.23, change: 0.3, volume: '8.9M', marketCap: '395B', sector: 'Healthcare', pe: 15.6, dividend: 2.8 },
  { symbol: 'UNH', name: 'UnitedHealth Group', price: 512.67, change: 0.9, volume: '3.2M', marketCap: '480B', sector: 'Healthcare', pe: 22.4, dividend: 1.5 },
  
  // Asian Markets
  { symbol: '9988.HK', name: 'Alibaba Group', price: 78.45, change: 2.3, volume: '15.2M', marketCap: '210B', sector: 'Technology', pe: 18.5, dividend: 0 },
  { symbol: '700.HK', name: 'Tencent Holdings', price: 342.50, change: 1.8, volume: '12.8M', marketCap: '420B', sector: 'Technology', pe: 21.3, dividend: 0.4 },
  { symbol: '7203.T', name: 'Toyota Motor', price: 2456, change: 0.6, volume: '8.5M', marketCap: '340B', sector: 'Automotive', pe: 9.8, dividend: 2.5 },
  
  // European Markets
  { symbol: 'SAP', name: 'SAP SE', price: 145.67, change: 0.4, volume: '2.1M', marketCap: '175B', sector: 'Technology', pe: 28.9, dividend: 1.8 },
  { symbol: 'ASML', name: 'ASML Holding', price: 678.90, change: 1.1, volume: '1.5M', marketCap: '280B', sector: 'Technology', pe: 42.1, dividend: 1.2 },
  
  // ETFs
  { symbol: 'SPY', name: 'S&P 500 ETF', price: 478.23, change: 0.5, volume: '78.5M', marketCap: '450B', sector: 'ETF', pe: 0, dividend: 1.3 },
  { symbol: 'QQQ', name: 'Nasdaq 100 ETF', price: 398.45, change: 0.8, volume: '45.2M', marketCap: '220B', sector: 'ETF', pe: 0, dividend: 0.5 },
  // ... (In production, add 182 more stocks)
];

export const goldData = [
  { symbol: 'XAU/USD', name: 'Gold Spot', price: 2345.67, change: 0.3, volume: '145K oz', type: 'Spot', unit: 'oz' },
  { symbol: 'GC', name: 'Gold Futures', price: 2348.90, change: 0.4, volume: '280K', type: 'Futures', unit: 'oz' },
  { symbol: 'GLD', name: 'SPDR Gold ETF', price: 218.45, change: 0.3, volume: '8.5M', type: 'ETF', unit: 'share' },
  { symbol: 'IAU', name: 'iShares Gold Trust', price: 42.67, change: 0.2, volume: '12.3M', type: 'ETF', unit: 'share' },
  { symbol: 'SGOL', name: 'Aberdeen Gold ETF', price: 215.34, change: 0.3, volume: '1.2M', type: 'ETF', unit: 'share' },
  
  { symbol: 'XAG/USD', name: 'Silver Spot', price: 28.45, change: -0.8, volume: '2.1M oz', type: 'Spot', unit: 'oz' },
  { symbol: 'SI', name: 'Silver Futures', price: 28.52, change: -0.7, volume: '45K', type: 'Futures', unit: 'oz' },
  { symbol: 'SLV', name: 'iShares Silver Trust', price: 26.78, change: -0.8, volume: '18.5M', type: 'ETF', unit: 'share' },
  
  { symbol: 'XPT/USD', name: 'Platinum Spot', price: 945.23, change: 1.2, volume: '12K oz', type: 'Spot', unit: 'oz' },
  { symbol: 'PPLT', name: 'Aberdeen Platinum ETF', price: 78.90, change: 1.1, volume: '250K', type: 'ETF', unit: 'share' },
  
  { symbol: 'XPD/USD', name: 'Palladium Spot', price: 1234.56, change: -1.5, volume: '8K oz', type: 'Spot', unit: 'oz' },
  { symbol: 'PALL', name: 'Aberdeen Palladium ETF', price: 156.78, change: -1.4, volume: '180K', type: 'ETF', unit: 'share' },
];

export const diamondData = [
  { carat: 0.5, color: 'D', clarity: 'VVS1', price: 2850, change: 0.5, liquidity: 85, certification: 'GIA' },
  { carat: 0.5, color: 'E', clarity: 'VVS2', price: 2450, change: 0.3, liquidity: 82, certification: 'GIA' },
  { carat: 1.0, color: 'D', clarity: 'VVS1', price: 12500, change: 0.8, liquidity: 90, certification: 'GIA' },
  { carat: 1.0, color: 'E', clarity: 'VVS2', price: 10800, change: 0.6, liquidity: 88, certification: 'GIA' },
  { carat: 1.0, color: 'F', clarity: 'VS1', price: 8900, change: 0.4, liquidity: 85, certification: 'IGI' },
  { carat: 2.0, color: 'D', clarity: 'VVS1', price: 58000, change: 1.2, liquidity: 92, certification: 'GIA' },
  { carat: 2.0, color: 'E', clarity: 'VVS2', price: 48500, change: 0.9, liquidity: 90, certification: 'GIA' },
  { carat: 5.0, color: 'D', clarity: 'IF', price: 385000, change: 1.5, liquidity: 95, certification: 'GIA' },
];

export const goldSilverRatio = 82.4; // Gold price / Silver price

export const bannerTemplates = [
  {
    id: 1,
    title: 'TRADE 500+ CRYPTO PAIRS - 0.1% FEE',
    image: '/images/banner_crypto_space_20251225_161447.png',
    theme: 'crypto',
  },
  {
    id: 2,
    title: 'INVEST IN 200+ REAL STOCKS - START $10',
    image: '/images/banner_stock_market_20251225_161445.png',
    theme: 'stocks',
  },
  {
    id: 3,
    title: 'DIGITAL GOLD - PHYSICALLY BACKED',
    image: '/images/banner_gold_luxury_20251225_161445.png',
    theme: 'gold',
  },
  {
    id: 4,
    title: 'DIAMOND INVESTMENT - CERTIFIED GIA',
    image: '/images/banner_diamond_20251225_161445.png',
    theme: 'diamond',
  },
  {
    id: 5,
    title: 'ETH MINING - 500% APY GUARANTEED',
    image: '/images/banner_circuit_tech_20251225_161443.png',
    theme: 'mining',
  },
  {
    id: 6,
    title: 'PLATINUM & PALLADIUM - RARE METALS',
    image: 'https://images.unsplash.com/photo-1624365169364-0640dd10e180?w=1200&auto=format&fit=crop&q=80',
    theme: 'metals',
  },
  {
    id: 7,
    title: 'STOCK OPTIONS - LEVERAGE UP TO 100X',
    image: 'https://images.unsplash.com/photo-1744782211816-c5224434614f?w=1200&auto=format&fit=crop&q=80',
    theme: 'options',
  },
  {
    id: 8,
    title: 'GOLD FUTURES - TRADE 24/7',
    image: 'https://images.unsplash.com/photo-1643656351603-39d13c8826d0?w=1200&auto=format&fit=crop&q=80',
    theme: 'futures',
  },
  {
    id: 9,
    title: 'ASIAN MARKETS - NIKKEI, HANG SENG, SHANGHAI',
    image: 'https://images.unsplash.com/photo-1761233138997-44d9b002a08f?w=1200&auto=format&fit=crop&q=80',
    theme: 'asian',
  },
  {
    id: 10,
    title: 'CRYPTO STAKING - EARN PASSIVE INCOME',
    image: 'https://images.unsplash.com/photo-1527356900876-cae61d8d8462?w=1200&auto=format&fit=crop&q=80',
    theme: 'staking',
  },
];
