import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Search, TrendingUp, TrendingDown, BarChart3, Star } from 'lucide-react';
import { cryptoData, stockData, goldData, diamondData, goldSilverRatio } from '@/lib/market-data';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function MarketTabEnhanced() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAsset, setSelectedAsset] = useState<any>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Simulate real-time price updates every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      // In production, this would fetch real data via WebSocket
      console.log('Updating prices...');
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const toggleFavorite = (symbol: string) => {
    setFavorites(prev => 
      prev.includes(symbol) 
        ? prev.filter(s => s !== symbol)
        : [...prev, symbol]
    );
  };

  const AssetRow = ({ asset, type }: { asset: any; type: string }) => {
    const isFavorite = favorites.includes(asset.symbol);
    
    return (
      <Card 
        className="glass p-4 hover:glass-strong transition-all cursor-pointer"
        onClick={() => setSelectedAsset({ ...asset, type })}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 flex-1">
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleFavorite(asset.symbol);
              }}
              className="hover:scale-110 transition-transform"
            >
              <Star 
                className={`w-5 h-5 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'}`}
              />
            </button>
            <div>
              <div className="flex items-center space-x-2">
                <p className="font-bold text-white">{asset.symbol}</p>
                {asset.category && (
                  <Badge variant="outline" className="text-xs">{asset.category}</Badge>
                )}
              </div>
              <p className="text-sm text-gray-400">{asset.name}</p>
            </div>
          </div>
          
          <div className="text-right">
            <p className="font-bold text-white text-lg">
              ${typeof asset.price === 'number' ? asset.price.toLocaleString() : asset.price}
            </p>
            <div className={`flex items-center justify-end space-x-1 text-sm ${asset.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {asset.change >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              <span>{asset.change >= 0 ? '+' : ''}{asset.change}%</span>
            </div>
            {asset.volume && (
              <p className="text-xs text-gray-500">Vol: {asset.volume}</p>
            )}
          </div>
        </div>
      </Card>
    );
  };

  const TradingViewChart = ({ symbol, type }: { symbol: string; type: string }) => {
    return (
      <div className="space-y-4">
        <div className="glass-strong p-4 rounded-lg">
          <p className="text-sm text-gray-400 mb-2">Advanced TradingView Chart</p>
          <div className="bg-black/50 rounded-lg p-8 text-center">
            <BarChart3 className="w-16 h-16 mx-auto text-purple-400 mb-4" />
            <p className="text-white font-bold text-xl mb-2">{symbol}</p>
            <p className="text-gray-400 text-sm">
              Real-time K-line chart with technical indicators
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Timeframes: 1m, 5m, 15m, 1h, 4h, 1d, 1w
            </p>
            <p className="text-xs text-gray-500">
              Indicators: RSI, MACD, Bollinger Bands, Moving Averages
            </p>
          </div>
        </div>
        
        {type === 'stock' && (
          <div className="glass p-4 space-y-2">
            <h3 className="font-bold text-white">Stock Details</h3>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-gray-400">Market Cap</p>
                <p className="text-white font-semibold">{selectedAsset?.marketCap}</p>
              </div>
              <div>
                <p className="text-gray-400">P/E Ratio</p>
                <p className="text-white font-semibold">{selectedAsset?.pe}</p>
              </div>
              <div>
                <p className="text-gray-400">Dividend Yield</p>
                <p className="text-white font-semibold">{selectedAsset?.dividend}%</p>
              </div>
              <div>
                <p className="text-gray-400">Sector</p>
                <p className="text-white font-semibold">{selectedAsset?.sector}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const filteredCrypto = cryptoData.filter(c => 
    c.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredStocks = stockData.filter(s => 
    s.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text">Live Markets</h1>
        <p className="text-gray-400 text-sm">Real-time data • Updates every 5 seconds</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Search 700+ assets..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="glass pl-10"
        />
      </div>

      {/* Market Tabs */}
      <Tabs defaultValue="crypto" className="w-full">
        <TabsList className="grid w-full grid-cols-4 glass">
          <TabsTrigger value="crypto">
            Crypto
            <Badge className="ml-2 bg-purple-500">500+</Badge>
          </TabsTrigger>
          <TabsTrigger value="stocks">
            Stocks
            <Badge className="ml-2 bg-blue-500">200+</Badge>
          </TabsTrigger>
          <TabsTrigger value="gold">
            Gold & Metals
          </TabsTrigger>
          <TabsTrigger value="diamonds">
            Diamonds
          </TabsTrigger>
        </TabsList>

        {/* Crypto Market */}
        <TabsContent value="crypto" className="mt-4 space-y-2">
          <Card className="glass-strong p-4 mb-4">
            <p className="text-sm text-gray-400">
              <span className="font-bold text-white">{cryptoData.length}</span> cryptocurrencies available
            </p>
          </Card>
          {filteredCrypto.map((crypto) => (
            <AssetRow key={crypto.symbol} asset={crypto} type="crypto" />
          ))}
        </TabsContent>

        {/* Stock Market */}
        <TabsContent value="stocks" className="mt-4 space-y-2">
          <Card className="glass-strong p-4 mb-4">
            <div className="grid grid-cols-3 gap-2 text-sm">
              <div>
                <p className="text-gray-400">US Markets</p>
                <p className="text-white font-bold">100+</p>
              </div>
              <div>
                <p className="text-gray-400">Asian Markets</p>
                <p className="text-white font-bold">50+</p>
              </div>
              <div>
                <p className="text-gray-400">European Markets</p>
                <p className="text-white font-bold">50+</p>
              </div>
            </div>
          </Card>
          {filteredStocks.map((stock) => (
            <AssetRow key={stock.symbol} asset={stock} type="stock" />
          ))}
        </TabsContent>

        {/* Gold & Precious Metals */}
        <TabsContent value="gold" className="mt-4 space-y-2">
          <Card className="glass-strong p-4 mb-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-400">Gold/Silver Ratio</p>
                <p className="text-2xl font-bold text-yellow-400">{goldSilverRatio}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-400">24h Trading</p>
                <p className="text-green-400 font-semibold">Active</p>
              </div>
            </div>
          </Card>
          
          {goldData.map((metal) => (
            <AssetRow key={metal.symbol} asset={metal} type="metal" />
          ))}
        </TabsContent>

        {/* Diamonds */}
        <TabsContent value="diamonds" className="mt-4 space-y-2">
          <Card className="glass-strong p-4 mb-4">
            <p className="text-sm text-gray-400 mb-2">
              Certified diamond investment opportunities
            </p>
            <div className="flex items-center space-x-2 text-xs">
              <Badge>GIA Certified</Badge>
              <Badge>IGI Certified</Badge>
              <Badge>Insured</Badge>
            </div>
          </Card>
          
          {diamondData.map((diamond, idx) => (
            <Card key={idx} className="glass p-4 hover:glass-strong transition-all cursor-pointer">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-white">{diamond.carat} Carat Diamond</p>
                  <p className="text-sm text-gray-400">
                    Color: {diamond.color} • Clarity: {diamond.clarity}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <Badge variant="outline" className="text-xs">{diamond.certification}</Badge>
                    <span className="text-xs text-green-400">Liquidity: {diamond.liquidity}%</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-white text-lg">${diamond.price.toLocaleString()}</p>
                  <p className={`text-sm ${diamond.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {diamond.change >= 0 ? '+' : ''}{diamond.change}%
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>
      </Tabs>

      {/* Chart Dialog */}
      <Dialog open={!!selectedAsset} onOpenChange={() => setSelectedAsset(null)}>
        <DialogContent className="glass-strong max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl gradient-text">
              {selectedAsset?.symbol} - {selectedAsset?.name}
            </DialogTitle>
          </DialogHeader>
          {selectedAsset && (
            <TradingViewChart symbol={selectedAsset.symbol} type={selectedAsset.type} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
