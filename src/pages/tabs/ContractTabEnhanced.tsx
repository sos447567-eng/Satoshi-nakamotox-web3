import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ArrowUp, ArrowDown, Clock, Pickaxe, TrendingUp, Gem, Coins } from 'lucide-react';
import { TRADING_DURATIONS, HOLDING_PERIODS, MINING_PERIODS } from '@/lib/constants';
import { stockData, goldData, diamondData } from '@/lib/market-data';
import { toast } from 'sonner';

export default function ContractTabEnhanced() {
  const [selectedAsset, setSelectedAsset] = useState('BTC');
  const [tradeAmount, setTradeAmount] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(60);

  const handleTrade = (direction: 'up' | 'down') => {
    if (!tradeAmount || parseFloat(tradeAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const duration = TRADING_DURATIONS.find(d => d.seconds === selectedDuration);
    toast.success(`${direction.toUpperCase()} trade started! Profit: ${duration?.profit}%`);
    setTradeAmount('');
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text">Trading Contracts</h1>
        <p className="text-gray-400 text-sm">Multiple asset classes • Flexible timeframes</p>
      </div>

      <Tabs defaultValue="crypto" className="w-full">
        <TabsList className="grid w-full grid-cols-5 glass text-xs">
          <TabsTrigger value="crypto">Crypto</TabsTrigger>
          <TabsTrigger value="stocks">Stocks</TabsTrigger>
          <TabsTrigger value="gold">Gold</TabsTrigger>
          <TabsTrigger value="diamonds">Diamonds</TabsTrigger>
          <TabsTrigger value="mining">Mining</TabsTrigger>
        </TabsList>

        {/* Crypto Short-term Trading */}
        <TabsContent value="crypto" className="mt-4 space-y-4">
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-2">
              <Coins className="w-6 h-6 text-purple-400" />
              <h2 className="text-xl font-bold">Crypto Short-Term Trading</h2>
            </div>

            <div>
              <Label>Select Cryptocurrency</Label>
              <Select value={selectedAsset} onValueChange={setSelectedAsset}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['BTC', 'ETH', 'BNB', 'SOL', 'XRP', 'ADA', 'AVAX', 'DOGE', 'DOT', 'MATIC'].map((coin) => (
                    <SelectItem key={coin} value={coin}>{coin}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Amount (USDT)</Label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={tradeAmount}
                onChange={(e) => setTradeAmount(e.target.value)}
                className="glass"
              />
            </div>

            <div>
              <Label>Duration & Profit</Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mt-2">
                {TRADING_DURATIONS.map((duration) => (
                  <Button
                    key={duration.seconds}
                    variant={selectedDuration === duration.seconds ? 'default' : 'outline'}
                    onClick={() => setSelectedDuration(duration.seconds)}
                    className="flex flex-col h-auto py-3"
                  >
                    <span className="font-bold">{duration.label}</span>
                    <span className="text-xs text-green-400">{duration.profit}%</span>
                  </Button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <Button
                onClick={() => handleTrade('up')}
                className="h-16 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              >
                <ArrowUp className="w-6 h-6 mr-2" />
                UP
              </Button>
              <Button
                onClick={() => handleTrade('down')}
                className="h-16 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
              >
                <ArrowDown className="w-6 h-6 mr-2" />
                DOWN
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Stock Investment Contracts */}
        <TabsContent value="stocks" className="mt-4 space-y-4">
          <Card className="glass-strong p-6">
            <div className="flex items-center space-x-2 mb-4">
              <TrendingUp className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-bold">Stock Investment Contracts</h2>
            </div>

            <Tabs defaultValue="short" className="w-full">
              <TabsList className="grid w-full grid-cols-3 glass">
                <TabsTrigger value="short">Short-Term</TabsTrigger>
                <TabsTrigger value="long">Long-Term</TabsTrigger>
                <TabsTrigger value="options">Options</TabsTrigger>
              </TabsList>

              <TabsContent value="short" className="mt-4 space-y-3">
                <p className="text-sm text-gray-400">Trade stock price movements (1 hour to 7 days)</p>
                <div className="space-y-2">
                  {[
                    { time: '1 Hour', profit: '5%' },
                    { time: '4 Hours', profit: '10%' },
                    { time: '1 Day', profit: '15%' },
                    { time: '3 Days', profit: '25%' },
                    { time: '7 Days', profit: '50%' },
                  ].map((option) => (
                    <Card key={option.time} className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white">{option.time}</span>
                        <Badge className="bg-green-500">{option.profit} Profit</Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="long" className="mt-4 space-y-3">
                <p className="text-sm text-gray-400">Buy and hold stocks (1 week to 1 year)</p>
                <div className="space-y-2">
                  {[
                    { period: '1 Week', dividend: 'Quarterly', appreciation: '5-15%' },
                    { period: '1 Month', dividend: 'Quarterly', appreciation: '10-30%' },
                    { period: '3 Months', dividend: 'Quarterly', appreciation: '20-60%' },
                    { period: '6 Months', dividend: 'Quarterly', appreciation: '40-120%' },
                    { period: '1 Year', dividend: 'Quarterly', appreciation: '80-250%' },
                  ].map((option) => (
                    <Card key={option.period} className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-white">{option.period}</p>
                          <p className="text-xs text-gray-400">Dividend: {option.dividend}</p>
                        </div>
                        <Badge className="bg-purple-500">{option.appreciation}</Badge>
                      </div>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="options" className="mt-4 space-y-3">
                <p className="text-sm text-gray-400">Call & Put options trading</p>
                <div className="space-y-2">
                  <Card className="glass p-4">
                    <p className="font-bold text-white mb-2">Call Options</p>
                    <p className="text-sm text-gray-400">Profit from price increases</p>
                    <div className="mt-2 flex items-center space-x-2">
                      <Badge>Strike Price</Badge>
                      <Badge>Expiration Date</Badge>
                      <Badge>Premium</Badge>
                    </div>
                  </Card>
                  <Card className="glass p-4">
                    <p className="font-bold text-white mb-2">Put Options</p>
                    <p className="text-sm text-gray-400">Profit from price decreases</p>
                    <div className="mt-2 flex items-center space-x-2">
                      <Badge>Strike Price</Badge>
                      <Badge>Expiration Date</Badge>
                      <Badge>Premium</Badge>
                    </div>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </Card>
        </TabsContent>

        {/* Gold & Precious Metals Contracts */}
        <TabsContent value="gold" className="mt-4 space-y-4">
          <Card className="glass-strong p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Coins className="w-6 h-6 text-yellow-400" />
              <h2 className="text-xl font-bold">Gold & Precious Metals</h2>
            </div>

            <div className="space-y-3">
              <Card className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Spot Gold Trading</p>
                    <p className="text-sm text-gray-400">Buy/sell gold at spot price</p>
                    <p className="text-xs text-gray-500 mt-1">Min: 0.1 oz • Max: 1000 oz</p>
                  </div>
                  <Badge className="bg-yellow-500">0.5% Fee</Badge>
                </div>
              </Card>

              <Card className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Gold Futures Contracts</p>
                    <p className="text-sm text-gray-400">Monthly contracts with leverage</p>
                    <p className="text-xs text-gray-500 mt-1">Leverage: 5x, 10x, 20x</p>
                  </div>
                  <Badge className="bg-orange-500">High Risk</Badge>
                </div>
              </Card>

              <Card className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Gold ETF Investment</p>
                    <p className="text-sm text-gray-400">GLD, IAU, SGOL shares</p>
                    <p className="text-xs text-gray-500 mt-1">Dividend yield simulation</p>
                  </div>
                  <Badge className="bg-green-500">Low Risk</Badge>
                </div>
              </Card>

              <Card className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Physical Gold Storage</p>
                    <p className="text-sm text-gray-400">Allocated gold accounts</p>
                    <p className="text-xs text-gray-500 mt-1">Storage: USA, UK, Switzerland</p>
                  </div>
                  <Badge className="bg-blue-500">Insured</Badge>
                </div>
              </Card>

              <Card className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-white">Platinum & Palladium</p>
                    <p className="text-sm text-gray-400">Rare metals trading</p>
                    <p className="text-xs text-gray-500 mt-1">Spot, Futures, ETFs</p>
                  </div>
                  <Badge className="bg-purple-500">Premium</Badge>
                </div>
              </Card>
            </div>
          </Card>
        </TabsContent>

        {/* Diamond Investment Contracts */}
        <TabsContent value="diamonds" className="mt-4 space-y-4">
          <Card className="glass-strong p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Gem className="w-6 h-6 text-cyan-400" />
              <h2 className="text-xl font-bold">Diamond Investment</h2>
            </div>

            <div className="space-y-3">
              {diamondData.slice(0, 5).map((diamond, idx) => (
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
                      <Badge className="bg-cyan-500 mt-1">Buy & Hold</Badge>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <Card className="glass p-4 mt-4 border-l-4 border-cyan-500">
              <p className="text-sm text-cyan-400 font-semibold">💎 Diamond Investment Benefits</p>
              <ul className="text-xs text-gray-400 mt-2 space-y-1">
                <li>• GIA/IGI certified authenticity</li>
                <li>• Insured storage in secure vaults</li>
                <li>• High liquidity scores (85-95%)</li>
                <li>• Historical appreciation: 5-15% annually</li>
              </ul>
            </Card>
          </Card>
        </TabsContent>

        {/* ETH Mining Pool */}
        <TabsContent value="mining" className="mt-4 space-y-4">
          <Card className="glass-strong p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Pickaxe className="w-6 h-6 text-purple-400" />
              <h2 className="text-xl font-bold">ETH Mining Pool</h2>
            </div>
            
            <div className="space-y-3">
              {MINING_PERIODS.map((period) => (
                <Card key={period.days} className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">{period.label}</p>
                      <p className="text-sm text-gray-400">Mining period: {period.days} days</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-purple-400">
                        {period.profitMin}-{period.profitMax}%
                      </p>
                      <p className="text-xs text-gray-400">Profit range</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
