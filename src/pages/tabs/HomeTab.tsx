import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Copy, Upload, ArrowDown, ArrowUp, Gift } from 'lucide-react';
import { DEPOSIT_COINS } from '@/lib/constants';
import { toast } from 'sonner';

export default function HomeTab() {
  const [depositAmount, setDepositAmount] = useState('');
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [withdrawCoin, setWithdrawCoin] = useState('USDT');
  const [withdrawAddress, setWithdrawAddress] = useState('');

  const depositAddresses = {
    BTC: '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa',
    ETH: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    USDT: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    USDC: '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb',
    XRP: 'rN7n7otQDd6FczFgLdlqtyMVrn3NnrcVc',
    SOL: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
  };

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    toast.success('Address copied to clipboard!');
  };

  const handleDepositSubmit = () => {
    if (!depositAmount || parseFloat(depositAmount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }
    
    toast.success('Deposit request submitted! Waiting for admin approval.');
    setDepositAmount('');
  };

  const handleWithdrawSubmit = () => {
    const amount = parseFloat(withdrawAmount);
    
    if (!withdrawAmount || amount < 10) {
      toast.error('Minimum withdrawal: 10 USDT');
      return;
    }
    
    if (amount > 1000000) {
      toast.error('Maximum withdrawal: 1,000,000 USDT');
      return;
    }
    
    if (!withdrawAddress) {
      toast.error('Please enter withdrawal address');
      return;
    }
    
    toast.success('Withdrawal request submitted! Waiting for admin approval.');
    setWithdrawAmount('');
    setWithdrawAddress('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold gradient-text">Welcome to NAKAMOTOX</h1>
        <p className="text-gray-400">User ID: <span className="text-purple-400 font-mono">384752</span></p>
        <p className="text-sm text-green-400">Connected Wallet: 0x742d...0bEb</p>
      </div>

      {/* Deposit Section */}
      <Card className="glass-strong p-6 space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <ArrowDown className="w-6 h-6 text-green-400" />
          <h2 className="text-2xl font-bold text-white">Deposit</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {DEPOSIT_COINS.map((coin) => (
            <Card key={coin} className="glass p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white">{coin}</span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleCopyAddress(depositAddresses[coin as keyof typeof depositAddresses])}
                  className="h-8"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-400 break-all font-mono">
                {depositAddresses[coin as keyof typeof depositAddresses]}
              </p>
            </Card>
          ))}
        </div>

        <div className="space-y-3 pt-4 border-t border-white/10">
          <div>
            <Label htmlFor="deposit-amount">Amount (USDT)</Label>
            <Input
              id="deposit-amount"
              type="number"
              placeholder="Enter amount"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="glass"
            />
          </div>

          <div>
            <Label htmlFor="deposit-screenshot">Upload Screenshot (Optional)</Label>
            <div className="flex items-center space-x-2">
              <Input
                id="deposit-screenshot"
                type="file"
                accept="image/*"
                className="glass"
              />
              <Upload className="w-5 h-5 text-gray-400" />
            </div>
          </div>

          <Button
            onClick={handleDepositSubmit}
            className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
          >
            Submit Deposit Request
          </Button>
        </div>
      </Card>

      {/* Withdraw Section */}
      <Card className="glass-strong p-6 space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <ArrowUp className="w-6 h-6 text-red-400" />
          <h2 className="text-2xl font-bold text-white">Withdraw</h2>
        </div>

        <div className="space-y-3">
          <div>
            <Label htmlFor="withdraw-coin">Select Coin</Label>
            <Select value={withdrawCoin} onValueChange={setWithdrawCoin}>
              <SelectTrigger className="glass">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {['USDT', 'BTC', 'ETH', 'USDC', 'XRP', 'SOL', 'BNB', 'ADA', 'DOGE'].map((coin) => (
                  <SelectItem key={coin} value={coin}>{coin}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="withdraw-address">Withdrawal Address</Label>
            <Input
              id="withdraw-address"
              placeholder="Enter your wallet address"
              value={withdrawAddress}
              onChange={(e) => setWithdrawAddress(e.target.value)}
              className="glass font-mono text-sm"
            />
          </div>

          <div>
            <Label htmlFor="withdraw-amount">Amount (Min: 10, Max: 1,000,000 USDT)</Label>
            <Input
              id="withdraw-amount"
              type="number"
              placeholder="Enter amount"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="glass"
            />
          </div>

          <Button
            onClick={handleWithdrawSubmit}
            className="w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700"
          >
            Submit Withdrawal Request
          </Button>
        </div>
      </Card>

      {/* Promotional Area */}
      <Card className="glass-strong p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Gift className="w-6 h-6 text-yellow-400" />
          <h2 className="text-xl font-bold text-white">Special Offers</h2>
        </div>
        
        <div className="space-y-3">
          <Card className="glass p-4 border-l-4 border-green-500">
            <p className="font-bold text-white">New User Bonus</p>
            <p className="text-sm text-gray-400">Get 100 USDT virtual credits on first deposit</p>
          </Card>
          
          <Card className="glass p-4 border-l-4 border-purple-500">
            <p className="font-bold text-white">Trading Competition</p>
            <p className="text-sm text-gray-400">Top 10 traders win up to 10,000 USDT</p>
          </Card>
        </div>
      </Card>
    </div>
  );
}
