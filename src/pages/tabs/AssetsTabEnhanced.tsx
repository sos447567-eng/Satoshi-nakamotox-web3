import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Wallet, ArrowRightLeft, Repeat } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';
import { cryptoData } from '@/lib/market-data';
import { getCryptoLogo } from '@/lib/crypto-logos';

export default function AssetsTabEnhanced() {
  const [fromWallet, setFromWallet] = useState('main');
  const [toWallet, setToWallet] = useState('crypto');
  const [swapAmount, setSwapAmount] = useState('');
  
  // Crypto-to-Crypto conversion
  const [fromCrypto, setFromCrypto] = useState('BTC');
  const [toCrypto, setToCrypto] = useState('ETH');
  const [cryptoAmount, setCryptoAmount] = useState('');
  const [estimatedReceive, setEstimatedReceive] = useState('0');

  const wallets = [
    { id: 'main', name: 'MAIN WALLET (USDT)', balance: 0, color: 'text-green-400' },
    { id: 'crypto', name: 'CRYPTO SUB-WALLET', balance: 0, color: 'text-blue-400' },
    { id: 'stock', name: 'STOCK SUB-WALLET', balance: 0, color: 'text-purple-400' },
    { id: 'gold', name: 'GOLD SUB-WALLET', balance: 0, color: 'text-yellow-400' },
  ];

  const popularCryptos = ['BTC', 'ETH', 'BNB', 'SOL', 'XRP', 'ADA', 'USDT', 'USDC', 'DOGE', 'DOT', 'MATIC', 'AVAX'];

  const handleSwap = () => {
    if (!swapAmount || parseFloat(swapAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    toast.success('Wallet swap executed successfully!');
    setSwapAmount('');
  };

  const calculateCryptoConversion = (amount: string) => {
    if (!amount || parseFloat(amount) <= 0) {
      setEstimatedReceive('0');
      return;
    }

    const fromPrice = cryptoData.find(c => c.symbol === fromCrypto)?.price || 1;
    const toPrice = cryptoData.find(c => c.symbol === toCrypto)?.price || 1;
    
    const fromValue = parseFloat(amount) * fromPrice;
    const toAmount = fromValue / toPrice;
    
    setEstimatedReceive(toAmount.toFixed(8));
  };

  const handleCryptoConvert = () => {
    if (!cryptoAmount || parseFloat(cryptoAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    toast.success(`Converted ${cryptoAmount} ${fromCrypto} to ${estimatedReceive} ${toCrypto}!`);
    setCryptoAmount('');
    setEstimatedReceive('0');
  };

  const handleSwapCryptos = () => {
    const temp = fromCrypto;
    setFromCrypto(toCrypto);
    setToCrypto(temp);
    if (cryptoAmount) {
      calculateCryptoConversion(cryptoAmount);
    }
  };

  return (
    <div className="space-y-6">
      {/* Total Portfolio */}
      <Card className="glass-strong p-6 text-center">
        <p className="text-gray-400 mb-2">TOTAL PORTFOLIO VALUE</p>
        <h1 className="text-5xl font-bold gradient-text">$0 USDT</h1>
        <p className="text-sm text-gray-500 mt-2">Updates every 5 seconds</p>
      </Card>

      {/* Wallets */}
      <div className="space-y-4">
        {wallets.map((wallet) => (
          <Card key={wallet.id} className="glass-strong p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Wallet className={`w-6 h-6 ${wallet.color}`} />
                <div>
                  <p className="font-bold text-white">{wallet.name}</p>
                  <p className="text-sm text-gray-400">Balance: ${wallet.balance.toFixed(2)}</p>
                </div>
              </div>
              <Button size="sm" variant="outline">View Details</Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Conversion Tabs */}
      <Tabs defaultValue="wallet" className="w-full">
        <TabsList className="grid w-full grid-cols-2 glass">
          <TabsTrigger value="wallet">Wallet Swap</TabsTrigger>
          <TabsTrigger value="crypto">Crypto Convert</TabsTrigger>
        </TabsList>

        {/* Wallet Swap */}
        <TabsContent value="wallet" className="mt-4">
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <ArrowRightLeft className="w-6 h-6 text-purple-400" />
              <h2 className="text-2xl font-bold text-white">Swap Between Wallets</h2>
            </div>

            <div className="space-y-3">
              <div>
                <Label>From</Label>
                <Select value={fromWallet} onValueChange={setFromWallet}>
                  <SelectTrigger className="glass">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {wallets.map((w) => (
                      <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>To</Label>
                <Select value={toWallet} onValueChange={setToWallet}>
                  <SelectTrigger className="glass">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {wallets.map((w) => (
                      <SelectItem key={w.id} value={w.id}>{w.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Amount</Label>
                <Input
                  type="number"
                  placeholder="Enter amount"
                  value={swapAmount}
                  onChange={(e) => setSwapAmount(e.target.value)}
                  className="glass"
                />
              </div>

              <div className="glass p-3 rounded-lg">
                <p className="text-sm text-gray-400">Exchange Rate: 1:1</p>
                <p className="text-sm text-gray-400">Fee: 0.0 USDT</p>
              </div>

              <Button
                onClick={handleSwap}
                className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600"
              >
                CONFIRM SWAP
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Crypto-to-Crypto Conversion */}
        <TabsContent value="crypto" className="mt-4">
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Repeat className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Crypto Asset Conversion</h2>
            </div>

            <div className="space-y-3">
              {/* From Crypto */}
              <div>
                <Label>From Cryptocurrency</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <img 
                    src={getCryptoLogo(fromCrypto)} 
                    alt={fromCrypto}
                    className="w-8 h-8 rounded-full"
                  />
                  <Select value={fromCrypto} onValueChange={setFromCrypto}>
                    <SelectTrigger className="glass flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {popularCryptos.map((crypto) => (
                        <SelectItem key={crypto} value={crypto}>
                          <div className="flex items-center space-x-2">
                            <img 
                              src={getCryptoLogo(crypto)} 
                              alt={crypto}
                              className="w-5 h-5 rounded-full"
                            />
                            <span>{crypto}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Amount */}
              <div>
                <Label>Amount</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={cryptoAmount}
                  onChange={(e) => {
                    setCryptoAmount(e.target.value);
                    calculateCryptoConversion(e.target.value);
                  }}
                  className="glass"
                />
                <p className="text-xs text-gray-400 mt-1">
                  Available: 0 {fromCrypto}
                </p>
              </div>

              {/* Swap Button */}
              <div className="flex justify-center">
                <Button
                  onClick={handleSwapCryptos}
                  variant="outline"
                  size="icon"
                  className="glass rounded-full"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                </Button>
              </div>

              {/* To Crypto */}
              <div>
                <Label>To Cryptocurrency</Label>
                <div className="flex items-center space-x-2 mt-2">
                  <img 
                    src={getCryptoLogo(toCrypto)} 
                    alt={toCrypto}
                    className="w-8 h-8 rounded-full"
                  />
                  <Select value={toCrypto} onValueChange={setToCrypto}>
                    <SelectTrigger className="glass flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {popularCryptos.map((crypto) => (
                        <SelectItem key={crypto} value={crypto}>
                          <div className="flex items-center space-x-2">
                            <img 
                              src={getCryptoLogo(crypto)} 
                              alt={crypto}
                              className="w-5 h-5 rounded-full"
                            />
                            <span>{crypto}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Estimated Receive */}
              <div>
                <Label>You Will Receive (Estimated)</Label>
                <div className="glass p-4 rounded-lg mt-2">
                  <p className="text-3xl font-bold text-cyan-400">
                    {estimatedReceive} {toCrypto}
                  </p>
                </div>
              </div>

              {/* Conversion Details */}
              <Card className="glass p-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Exchange Rate:</span>
                  <span className="text-white font-semibold">
                    1 {fromCrypto} = {(
                      (cryptoData.find(c => c.symbol === fromCrypto)?.price || 1) /
                      (cryptoData.find(c => c.symbol === toCrypto)?.price || 1)
                    ).toFixed(6)} {toCrypto}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Network Fee:</span>
                  <span className="text-green-400 font-semibold">0.1%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Estimated Time:</span>
                  <span className="text-white font-semibold">Instant</span>
                </div>
              </Card>

              <Button
                onClick={handleCryptoConvert}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
              >
                CONVERT NOW
              </Button>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
