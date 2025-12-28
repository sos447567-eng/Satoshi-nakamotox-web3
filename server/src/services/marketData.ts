import axios from 'axios';
import { Server } from 'socket.io';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// CoinGecko API for crypto prices
const COINGECKO_API = 'https://api.coingecko.com/api/v3';

// Top cryptocurrencies to track
const CRYPTO_SYMBOLS = [
  'bitcoin', 'ethereum', 'binancecoin', 'solana', 'ripple', 'cardano',
  'dogecoin', 'polkadot', 'polygon', 'avalanche-2', 'chainlink', 'uniswap',
  'litecoin', 'stellar', 'cosmos', 'algorand', 'vechain', 'filecoin'
];

// Fetch crypto prices from CoinGecko
export async function fetchCryptoPrices() {
  try {
    const response = await axios.get(`${COINGECKO_API}/simple/price`, {
      params: {
        ids: CRYPTO_SYMBOLS.join(','),
        vs_currencies: 'usd',
        include_24hr_change: true,
        include_24hr_vol: true
      }
    });

    const marketData = [];
    for (const [id, data] of Object.entries(response.data)) {
      const symbol = getSymbolFromId(id);
      marketData.push({
        symbol,
        price: (data as any).usd,
        change24h: (data as any).usd_24h_change || 0,
        volume24h: (data as any).usd_24h_vol || 0
      });
    }

    return marketData;
  } catch (error) {
    console.error('Error fetching crypto prices:', error);
    return [];
  }
}

// Map CoinGecko IDs to symbols
function getSymbolFromId(id: string): string {
  const mapping: { [key: string]: string } = {
    'bitcoin': 'BTC',
    'ethereum': 'ETH',
    'binancecoin': 'BNB',
    'solana': 'SOL',
    'ripple': 'XRP',
    'cardano': 'ADA',
    'dogecoin': 'DOGE',
    'polkadot': 'DOT',
    'polygon': 'MATIC',
    'avalanche-2': 'AVAX',
    'chainlink': 'LINK',
    'uniswap': 'UNI',
    'litecoin': 'LTC',
    'stellar': 'XLM',
    'cosmos': 'ATOM',
    'algorand': 'ALGO',
    'vechain': 'VET',
    'filecoin': 'FIL'
  };
  return mapping[id] || id.toUpperCase();
}

// Fetch stock prices (mock data for now - integrate with real API)
export async function fetchStockPrices() {
  // Mock stock data - replace with real API like Alpha Vantage or Yahoo Finance
  const stocks = ['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA', 'META', 'NVDA', 'AMD'];
  
  return stocks.map(symbol => ({
    symbol,
    price: Math.random() * 500 + 100,
    change24h: (Math.random() - 0.5) * 10,
    volume24h: Math.random() * 1000000000
  }));
}

// Fetch gold and precious metals prices
export async function fetchMetalsPrices() {
  // Mock metals data - integrate with GoldAPI.io or similar
  return [
    { symbol: 'XAU', price: 2050 + Math.random() * 50, change24h: (Math.random() - 0.5) * 2 },
    { symbol: 'XAG', price: 24 + Math.random() * 2, change24h: (Math.random() - 0.5) * 1 },
    { symbol: 'XPT', price: 950 + Math.random() * 50, change24h: (Math.random() - 0.5) * 3 },
    { symbol: 'XPD', price: 1100 + Math.random() * 100, change24h: (Math.random() - 0.5) * 5 }
  ];
}

// Update market data in database
export async function updateMarketData() {
  try {
    const [cryptoData, stockData, metalsData] = await Promise.all([
      fetchCryptoPrices(),
      fetchStockPrices(),
      fetchMetalsPrices()
    ]);

    const allData = [...cryptoData, ...stockData, ...metalsData];

    for (const data of allData) {
      await prisma.marketData.upsert({
        where: { symbol: data.symbol },
        update: {
          price: data.price,
          change24h: data.change24h,
          volume24h: data.volume24h || 0,
          updatedAt: new Date()
        },
        create: {
          symbol: data.symbol,
          price: data.price,
          change24h: data.change24h,
          volume24h: data.volume24h || 0
        }
      });
    }

    console.log(`✅ Updated ${allData.length} market prices`);
    return allData;
  } catch (error) {
    console.error('Error updating market data:', error);
    return [];
  }
}

// Start periodic market data updates
export function startMarketDataUpdates(io: Server) {
  // Update immediately
  updateMarketData().then(data => {
    io.emit('market:update', data);
  });

  // Update every 5 seconds
  setInterval(async () => {
    const data = await updateMarketData();
    io.emit('market:update', data);
  }, 5000);

  console.log('📊 Market data updates started (every 5 seconds)');
}

// Get current market data
export async function getMarketData(symbol?: string) {
  if (symbol) {
    return await prisma.marketData.findUnique({
      where: { symbol }
    });
  }
  
  return await prisma.marketData.findMany({
    orderBy: { symbol: 'asc' }
  });
}
