import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, TrendingUp, TrendingDown } from 'lucide-react';

export default function MarketTab() {
  const [searchQuery, setSearchQuery] = useState('');

  const cryptoMarket = [
    { symbol: 'BTC', name: 'Bitcoin', price: 87450.25, change: 2.5, volume: '28.5B' },
    { symbol: 'ETH', name: 'Ethereum', price: 3456.78, change: 1.8, volume: '15.2B' },
    { symbol: 'SOL', name: 'Solana', price: 142.34, change: -0.5, volume: '2.1B' },
    { symbol: 'XRP', name: 'Ripple', price: 0.62, change: 3.2, volume: '1.8B' },
    { symbol: 'ADA', name: 'Cardano', price: 0.58, change: -1.2, volume: '890M' },
  ];

  const stockMarket = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 182.34, change: 0.8, volume: '52.3M' },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 245.67, change: -2.1, volume: '98.5M' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', price: 142.89, change: 1.5, volume: '28.7M' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', price: 378.91, change: 0.6, volume: '24.1M' },
  ];

  const goldMarket = [
    { symbol: 'GOLD', name: 'Gold Spot', price: 2345.67, change: 0.3, volume: '145K oz' },
    { symbol: 'SILVER', name: 'Silver Spot', price: 28.45, change: -0.8, volume: '2.1M oz' },
  ];

  const MarketList = ({ items }: { items: any[] }) => (
    <div className="space-y-2">
      {items.map((item) => (
        <Card key={item.symbol} className="glass p-4 hover:glass-strong transition-all cursor-pointer">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-white">{item.symbol}</p>
              <p className="text-sm text-gray-400">{item.name}</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-white">${item.price.toLocaleString()}</p>
              <div className={`flex items-center space-x-1 text-sm ${item.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {item.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>{item.change >= 0 ? '+' : ''}{item.change}%</span>
              </div>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text">Live Markets</h1>
        <p className="text-gray-400 text-sm">Updates every 5 seconds</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Search assets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="glass pl-10"
        />
      </div>

      {/* Market Tabs */}
      <Tabs defaultValue="crypto" className="w-full">
        <TabsList className="grid w-full grid-cols-3 glass">
          <TabsTrigger value="crypto">Crypto</TabsTrigger>
          <TabsTrigger value="stocks">Stocks</TabsTrigger>
          <TabsTrigger value="gold">Gold</TabsTrigger>
        </TabsList>

        <TabsContent value="crypto" className="mt-4">
          <MarketList items={cryptoMarket} />
        </TabsContent>

        <TabsContent value="stocks" className="mt-4">
          <MarketList items={stockMarket} />
        </TabsContent>

        <TabsContent value="gold" className="mt-4">
          <MarketList items={goldMarket} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
