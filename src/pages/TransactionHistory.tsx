import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  ArrowDown, 
  ArrowUp, 
  ArrowRightLeft, 
  TrendingUp, 
  Search,
  Download,
  Calendar
} from 'lucide-react';

export default function TransactionHistory() {
  const [searchQuery, setSearchQuery] = useState('');

  const deposits = [
    { id: 1, amount: 1000, coin: 'USDT', status: 'completed', date: '2025-12-25 14:22', txHash: '0x1234...5678' },
    { id: 2, amount: 500, coin: 'BTC', status: 'pending', date: '2025-12-25 14:20', txHash: '0xabcd...efgh' },
    { id: 3, amount: 2000, coin: 'USDT', status: 'completed', date: '2025-12-24 10:15', txHash: '0x9876...5432' },
  ];

  const withdrawals = [
    { id: 1, amount: 200, coin: 'USDT', status: 'completed', date: '2025-12-25 14:21', address: '0x742d...0bEb' },
    { id: 2, amount: 100, coin: 'ETH', status: 'pending', date: '2025-12-25 13:45', address: '0x123a...456b' },
    { id: 3, amount: 500, coin: 'USDT', status: 'rejected', date: '2025-12-24 16:30', address: '0x789c...012d' },
  ];

  const trades = [
    { id: 1, asset: 'BTC', type: 'UP', amount: 100, profit: 15, result: 'win', date: '2025-12-25 14:00', duration: '60S' },
    { id: 2, asset: 'ETH', type: 'DOWN', amount: 50, profit: -45, result: 'loss', date: '2025-12-25 13:30', duration: '120S' },
    { id: 3, asset: 'SOL', type: 'UP', amount: 200, profit: 100, result: 'win', date: '2025-12-25 12:15', duration: '180S' },
    { id: 4, asset: 'XRP', type: 'DOWN', amount: 75, profit: 37.5, result: 'win', date: '2025-12-25 11:00', duration: '60S' },
  ];

  const swaps = [
    { id: 1, from: 'USDT', to: 'BTC', amount: 1000, received: 0.0114, date: '2025-12-25 10:30' },
    { id: 2, from: 'ETH', to: 'USDT', amount: 2, received: 6913.56, date: '2025-12-24 15:20' },
  ];

  const getStatusBadge = (status: string) => {
    const colors = {
      completed: 'bg-green-500',
      pending: 'bg-yellow-500',
      rejected: 'bg-red-500',
    };
    return <Badge className={colors[status as keyof typeof colors]}>{status.toUpperCase()}</Badge>;
  };

  const getResultBadge = (result: string) => {
    return result === 'win' 
      ? <Badge className="bg-green-500">WIN</Badge>
      : <Badge className="bg-red-500">LOSS</Badge>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text">Transaction History</h1>
            <p className="text-gray-400 mt-2">View all your trading activities</p>
          </div>
          <Button className="bg-purple-500 hover:bg-purple-600">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
        </div>

        {/* Search & Filter */}
        <Card className="glass-strong p-4">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search transactions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="glass pl-10"
              />
            </div>
            <Button variant="outline" className="glass">
              <Calendar className="w-4 h-4 mr-2" />
              Date Range
            </Button>
          </div>
        </Card>

        {/* Transaction Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5 glass">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="deposits">Deposits</TabsTrigger>
            <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
            <TabsTrigger value="trades">Trades</TabsTrigger>
            <TabsTrigger value="swaps">Swaps</TabsTrigger>
          </TabsList>

          {/* All Transactions */}
          <TabsContent value="all" className="mt-4 space-y-2">
            <Card className="glass-strong p-4">
              <p className="text-sm text-gray-400">
                Showing <span className="text-white font-bold">{deposits.length + withdrawals.length + trades.length + swaps.length}</span> transactions
              </p>
            </Card>
            {/* Mix of all transaction types */}
          </TabsContent>

          {/* Deposits */}
          <TabsContent value="deposits" className="mt-4 space-y-2">
            {deposits.map((deposit) => (
              <Card key={deposit.id} className="glass p-4 hover:glass-strong transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                      <ArrowDown className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Deposit</p>
                      <p className="text-sm text-gray-400">{deposit.date}</p>
                      <p className="text-xs text-gray-500 font-mono">{deposit.txHash}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-green-400 text-lg">
                      +{deposit.amount} {deposit.coin}
                    </p>
                    {getStatusBadge(deposit.status)}
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Withdrawals */}
          <TabsContent value="withdrawals" className="mt-4 space-y-2">
            {withdrawals.map((withdrawal) => (
              <Card key={withdrawal.id} className="glass p-4 hover:glass-strong transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center">
                      <ArrowUp className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Withdrawal</p>
                      <p className="text-sm text-gray-400">{withdrawal.date}</p>
                      <p className="text-xs text-gray-500 font-mono">{withdrawal.address}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-red-400 text-lg">
                      -{withdrawal.amount} {withdrawal.coin}
                    </p>
                    {getStatusBadge(withdrawal.status)}
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Trades */}
          <TabsContent value="trades" className="mt-4 space-y-2">
            {trades.map((trade) => (
              <Card key={trade.id} className="glass p-4 hover:glass-strong transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      trade.result === 'win' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}>
                      <TrendingUp className={`w-6 h-6 ${
                        trade.result === 'win' ? 'text-green-400' : 'text-red-400'
                      }`} />
                    </div>
                    <div>
                      <p className="font-bold text-white">{trade.asset} {trade.type}</p>
                      <p className="text-sm text-gray-400">{trade.date}</p>
                      <Badge variant="outline" className="text-xs mt-1">{trade.duration}</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Amount: {trade.amount} USDT</p>
                    <p className={`font-bold text-lg ${
                      trade.profit >= 0 ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {trade.profit >= 0 ? '+' : ''}{trade.profit} USDT
                    </p>
                    {getResultBadge(trade.result)}
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          {/* Swaps */}
          <TabsContent value="swaps" className="mt-4 space-y-2">
            {swaps.map((swap) => (
              <Card key={swap.id} className="glass p-4 hover:glass-strong transition-all">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-purple-500/20 flex items-center justify-center">
                      <ArrowRightLeft className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <p className="font-bold text-white">Swap</p>
                      <p className="text-sm text-gray-400">{swap.date}</p>
                      <p className="text-xs text-gray-500">
                        {swap.amount} {swap.from} → {swap.received} {swap.to}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-purple-500">COMPLETED</Badge>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
