import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowUp, ArrowDown, Clock, Pickaxe } from 'lucide-react';
import { TRADING_DURATIONS, HOLDING_PERIODS, MINING_PERIODS } from '@/lib/constants';
import { toast } from 'sonner';

export default function ContractTab() {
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
        <p className="text-gray-400 text-sm">Virtual trading simulation</p>
      </div>

      <Tabs defaultValue="short" className="w-full">
        <TabsList className="grid w-full grid-cols-3 glass">
          <TabsTrigger value="short">Short-Term</TabsTrigger>
          <TabsTrigger value="holding">Holding</TabsTrigger>
          <TabsTrigger value="mining">Mining</TabsTrigger>
        </TabsList>

        {/* Short-term Trading */}
        <TabsContent value="short" className="mt-4 space-y-4">
          <Card className="glass-strong p-6 space-y-4">
            <div>
              <Label>Select Asset</Label>
              <Select value={selectedAsset} onValueChange={setSelectedAsset}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {['BTC', 'ETH', 'SOL', 'XRP', 'ADA', 'DOGE'].map((coin) => (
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

        {/* Long-term Holding */}
        <TabsContent value="holding" className="mt-4 space-y-4">
          <Card className="glass-strong p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Clock className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-bold">No-Risk Holding</h2>
            </div>
            
            <div className="space-y-3">
              {HOLDING_PERIODS.map((period) => (
                <Card key={period.days} className="glass p-4 hover:glass-strong transition-all cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">{period.label}</p>
                      <p className="text-sm text-gray-400">Lock period: {period.days} days</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-green-400">{period.profit}%</p>
                      <p className="text-xs text-gray-400">Guaranteed</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* ETH Mining */}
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
