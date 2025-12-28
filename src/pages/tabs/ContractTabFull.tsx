import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { ArrowUp, ArrowDown, Pickaxe, TrendingUp, Gem, Coins, DollarSign } from 'lucide-react';
import { TRADING_DURATIONS, MINING_PERIODS } from '@/lib/constants';
import { stockData, goldData, diamondData } from '@/lib/market-data';
import { toast } from 'sonner';
import { createContract, ProfessionalIdGenerator } from '@/lib/professional-ids';
import ContractStatus from '@/components/ContractStatus';

export default function ContractTabFull() {
  const [selectedAsset, setSelectedAsset] = useState('BTC');
  const [tradeAmount, setTradeAmount] = useState('');
  const [selectedDuration, setSelectedDuration] = useState(60);
  const [showContractDialog, setShowContractDialog] = useState(false);
  const [currentContract, setCurrentContract] = useState<any>(null);

  // Stock Investment States
  const [selectedStock, setSelectedStock] = useState('AAPL');
  const [stockShares, setStockShares] = useState('');
  const [stockInvestmentType, setStockInvestmentType] = useState<'buy' | 'sell'>('buy');

  // Gold Investment States
  const [selectedMetal, setSelectedMetal] = useState('gold');
  const [metalAmount, setMetalAmount] = useState('');
  const [metalInvestmentType, setMetalInvestmentType] = useState<'buy' | 'sell'>('buy');

  // Diamond Investment States
  const [selectedDiamond, setSelectedDiamond] = useState(0);
  const [diamondInvestmentType, setDiamondInvestmentType] = useState<'buy' | 'sell'>('buy');

  // Mining States
  const [selectedMiningPeriod, setSelectedMiningPeriod] = useState(7);

  // Crypto Trading
  const handleCryptoTrade = (direction: 'up' | 'down') => {
    if (!tradeAmount || parseFloat(tradeAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    const userId = '384752'; // Current user ID
    const walletAddress = '0x742d...0bEb';
    
    const contract = createContract(
      userId,
      walletAddress,
      'crypto_trading',
      selectedAsset,
      parseFloat(tradeAmount),
      {
        direction,
        duration: `${selectedDuration}S`,
      }
    );

    setCurrentContract(contract);
    setShowContractDialog(true);
    
    toast.success(`Contract created! ID: ${contract.contractId}`);
    setTradeAmount('');
  };

  // Stock Investment
  const handleStockInvestment = () => {
    if (!stockShares || parseFloat(stockShares) <= 0) {
      toast.error('Please enter valid number of shares');
      return;
    }

    const userId = '384752';
    const walletAddress = '0x742d...0bEb';
    const stock = stockData.find(s => s.symbol === selectedStock);
    const totalAmount = parseFloat(stockShares) * (stock?.price || 0);

    const contract = createContract(
      userId,
      walletAddress,
      'stock_buying',
      selectedStock,
      totalAmount,
      {
        metadata: {
          shares: parseFloat(stockShares),
          pricePerShare: stock?.price,
          action: stockInvestmentType,
        }
      }
    );

    setCurrentContract(contract);
    setShowContractDialog(true);
    
    toast.success(`Stock ${stockInvestmentType} order created!`);
    setStockShares('');
  };

  // Gold/Metal Investment
  const handleMetalInvestment = () => {
    if (!metalAmount || parseFloat(metalAmount) <= 0) {
      toast.error('Please enter valid amount');
      return;
    }

    const userId = '384752';
    const walletAddress = '0x742d...0bEb';
    const metal = goldData.find(g => g.symbol.toLowerCase().includes(selectedMetal));

    const contract = createContract(
      userId,
      walletAddress,
      'gold_spot',
      metal?.symbol || selectedMetal.toUpperCase(),
      parseFloat(metalAmount),
      {
        metadata: {
          metalType: selectedMetal,
          action: metalInvestmentType,
          pricePerOz: metal?.price,
        }
      }
    );

    setCurrentContract(contract);
    setShowContractDialog(true);
    
    toast.success(`${selectedMetal.toUpperCase()} ${metalInvestmentType} order created!`);
    setMetalAmount('');
  };

  // Diamond Investment
  const handleDiamondInvestment = () => {
    const userId = '384752';
    const walletAddress = '0x742d...0bEb';
    const diamond = diamondData[selectedDiamond];

    const contract = createContract(
      userId,
      walletAddress,
      'diamond_investment',
      `${diamond.carat}ct Diamond`,
      diamond.price,
      {
        metadata: {
          carat: diamond.carat,
          color: diamond.color,
          clarity: diamond.clarity,
          certification: diamond.certification,
          action: diamondInvestmentType,
        }
      }
    );

    setCurrentContract(contract);
    setShowContractDialog(true);
    
    toast.success(`Diamond ${diamondInvestmentType} order created!`);
  };

  // Mining Contract
  const handleMiningStart = () => {
    const userId = '384752';
    const walletAddress = '0x742d...0bEb';
    const period = MINING_PERIODS.find(p => p.days === selectedMiningPeriod);

    const contract = createContract(
      userId,
      walletAddress,
      'crypto_mining',
      'ETH',
      1000, // Minimum mining amount
      {
        duration: period?.label,
        metadata: {
          days: selectedMiningPeriod,
          profitRange: `${period?.profitMin}-${period?.profitMax}%`,
        }
      }
    );

    setCurrentContract(contract);
    setShowContractDialog(true);
    
    toast.success(`Mining contract started for ${period?.label}!`);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold gradient-text">Trading Contracts</h1>
        <p className="text-gray-400 text-sm">Multiple asset classes • Instant processing</p>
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
                onClick={() => handleCryptoTrade('up')}
                className="h-16 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
              >
                <ArrowUp className="w-6 h-6 mr-2" />
                UP
              </Button>
              <Button
                onClick={() => handleCryptoTrade('down')}
                className="h-16 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
              >
                <ArrowDown className="w-6 h-6 mr-2" />
                DOWN
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Stock Investment */}
        <TabsContent value="stocks" className="mt-4 space-y-4">
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="w-6 h-6 text-blue-400" />
              <h2 className="text-xl font-bold">Stock Investment</h2>
            </div>

            <div>
              <Label>Select Stock</Label>
              <Select value={selectedStock} onValueChange={setSelectedStock}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {stockData.slice(0, 20).map((stock) => (
                    <SelectItem key={stock.symbol} value={stock.symbol}>
                      {stock.symbol} - ${stock.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Number of Shares</Label>
              <Input
                type="number"
                placeholder="Enter shares"
                value={stockShares}
                onChange={(e) => setStockShares(e.target.value)}
                className="glass"
              />
              <p className="text-xs text-gray-400 mt-1">
                Total: ${(parseFloat(stockShares) || 0) * (stockData.find(s => s.symbol === selectedStock)?.price || 0)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => {
                  setStockInvestmentType('buy');
                  handleStockInvestment();
                }}
                className="h-14 bg-gradient-to-r from-green-500 to-green-600"
              >
                <DollarSign className="w-5 h-5 mr-2" />
                BUY STOCK
              </Button>
              <Button
                onClick={() => {
                  setStockInvestmentType('sell');
                  handleStockInvestment();
                }}
                className="h-14 bg-gradient-to-r from-red-500 to-red-600"
              >
                <DollarSign className="w-5 h-5 mr-2" />
                SELL STOCK
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Gold & Metals */}
        <TabsContent value="gold" className="mt-4 space-y-4">
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-2">
              <Coins className="w-6 h-6 text-yellow-400" />
              <h2 className="text-xl font-bold">Gold & Precious Metals</h2>
            </div>

            <div>
              <Label>Select Metal</Label>
              <Select value={selectedMetal} onValueChange={setSelectedMetal}>
                <SelectTrigger className="glass">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="gold">Gold (XAU)</SelectItem>
                  <SelectItem value="silver">Silver (XAG)</SelectItem>
                  <SelectItem value="platinum">Platinum (XPT)</SelectItem>
                  <SelectItem value="palladium">Palladium (XPD)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Amount (USDT)</Label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={metalAmount}
                onChange={(e) => setMetalAmount(e.target.value)}
                className="glass"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => {
                  setMetalInvestmentType('buy');
                  handleMetalInvestment();
                }}
                className="h-14 bg-gradient-to-r from-yellow-500 to-yellow-600"
              >
                BUY {selectedMetal.toUpperCase()}
              </Button>
              <Button
                onClick={() => {
                  setMetalInvestmentType('sell');
                  handleMetalInvestment();
                }}
                className="h-14 bg-gradient-to-r from-orange-500 to-orange-600"
              >
                SELL {selectedMetal.toUpperCase()}
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Diamond Investment */}
        <TabsContent value="diamonds" className="mt-4 space-y-4">
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-2">
              <Gem className="w-6 h-6 text-cyan-400" />
              <h2 className="text-xl font-bold">Diamond Investment</h2>
            </div>

            <div className="space-y-3">
              {diamondData.slice(0, 5).map((diamond, idx) => (
                <Card 
                  key={idx} 
                  className={`glass p-4 cursor-pointer transition-all ${selectedDiamond === idx ? 'border-2 border-cyan-500' : 'hover:glass-strong'}`}
                  onClick={() => setSelectedDiamond(idx)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">{diamond.carat} Carat Diamond</p>
                      <p className="text-sm text-gray-400">
                        Color: {diamond.color} • Clarity: {diamond.clarity}
                      </p>
                      <Badge variant="outline" className="text-xs mt-1">{diamond.certification}</Badge>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-white text-lg">${diamond.price.toLocaleString()}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => {
                  setDiamondInvestmentType('buy');
                  handleDiamondInvestment();
                }}
                className="h-14 bg-gradient-to-r from-cyan-500 to-cyan-600"
              >
                <Gem className="w-5 h-5 mr-2" />
                BUY DIAMOND
              </Button>
              <Button
                onClick={() => {
                  setDiamondInvestmentType('sell');
                  handleDiamondInvestment();
                }}
                className="h-14 bg-gradient-to-r from-purple-500 to-purple-600"
              >
                <Gem className="w-5 h-5 mr-2" />
                SELL DIAMOND
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* ETH Mining Pool */}
        <TabsContent value="mining" className="mt-4 space-y-4">
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-2">
              <Pickaxe className="w-6 h-6 text-purple-400" />
              <h2 className="text-xl font-bold">ETH Mining Pool</h2>
            </div>
            
            <div className="space-y-3">
              {MINING_PERIODS.map((period) => (
                <Card 
                  key={period.days} 
                  className={`glass p-4 cursor-pointer transition-all ${selectedMiningPeriod === period.days ? 'border-2 border-purple-500' : 'hover:glass-strong'}`}
                  onClick={() => setSelectedMiningPeriod(period.days)}
                >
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

            <Button
              onClick={handleMiningStart}
              className="w-full h-14 bg-gradient-to-r from-purple-500 to-purple-600"
            >
              <Pickaxe className="w-5 h-5 mr-2" />
              START MINING
            </Button>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Contract Status Dialog */}
      <Dialog open={showContractDialog} onOpenChange={setShowContractDialog}>
        <DialogContent className="glass-strong max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl gradient-text">Contract Created</DialogTitle>
          </DialogHeader>
          {currentContract && (
            <ContractStatus
              contractId={currentContract.contractId}
              status={currentContract.status}
              asset={currentContract.asset}
              amount={currentContract.amount}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
