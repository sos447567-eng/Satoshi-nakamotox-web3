import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Wallet, ArrowRightLeft } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export default function AssetsTab() {
  const [fromWallet, setFromWallet] = useState('main');
  const [toWallet, setToWallet] = useState('crypto');
  const [swapAmount, setSwapAmount] = useState('');

  const wallets = [
    { id: 'main', name: 'MAIN WALLET (USDT)', balance: 0, color: 'text-green-400' },
    { id: 'crypto', name: 'CRYPTO SUB-WALLET', balance: 0, color: 'text-blue-400' },
    { id: 'stock', name: 'STOCK SUB-WALLET', balance: 0, color: 'text-purple-400' },
    { id: 'gold', name: 'GOLD SUB-WALLET', balance: 0, color: 'text-yellow-400' },
  ];

  const handleSwap = () => {
    if (!swapAmount || parseFloat(swapAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    toast.success('Swap executed successfully!');
    setSwapAmount('');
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

      {/* Swap Interface */}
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
    </div>
  );
}
