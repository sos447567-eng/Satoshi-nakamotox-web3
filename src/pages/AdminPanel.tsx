import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Users, 
  DollarSign, 
  TrendingUp, 
  Settings, 
  Bell, 
  CheckCircle, 
  XCircle,
  AlertTriangle
} from 'lucide-react';
import { ADMIN_VAULT_TOTAL } from '@/lib/constants';
import { toast } from 'sonner';

export default function AdminPanel() {
  const [adminVault, setAdminVault] = useState(ADMIN_VAULT_TOTAL);
  const [inCirculation, setInCirculation] = useState(0);

  const pendingDeposits = [
    { id: 1, userId: '384752', amount: 1000, coin: 'USDT', timestamp: '2025-12-25 14:22' },
    { id: 2, userId: '123456', amount: 500, coin: 'BTC', timestamp: '2025-12-25 14:20' },
  ];

  const pendingWithdrawals = [
    { id: 1, userId: '384752', amount: 200, coin: 'USDT', address: '0x742d...0bEb', timestamp: '2025-12-25 14:21' },
  ];

  const handleApproveDeposit = (depositId: number, amount: number) => {
    setAdminVault(prev => prev - amount);
    setInCirculation(prev => prev + amount);
    toast.success(`Deposit approved! ${amount} USDT sent to user.`);
  };

  const handleApproveWithdrawal = (withdrawalId: number, amount: number) => {
    setAdminVault(prev => prev + amount);
    setInCirculation(prev => prev - amount);
    toast.success(`Withdrawal approved! ${amount} USDT returned to vault.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text">ADMIN CONTROL PANEL</h1>
            <p className="text-gray-400 mt-2">NAKAMOTOX Web3.5 - God Mode</p>
          </div>
          <div className="relative">
            <Bell className="w-8 h-8 text-yellow-400 animate-pulse cursor-pointer" />
            <Badge className="absolute -top-2 -right-2 bg-red-500">3</Badge>
          </div>
        </div>
      </div>

      {/* Vault Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="glass-strong p-6">
          <div className="flex items-center space-x-3 mb-2">
            <DollarSign className="w-6 h-6 text-green-400" />
            <p className="text-gray-400">Admin Vault</p>
          </div>
          <p className="text-3xl font-bold text-green-400">
            ${adminVault.toLocaleString()}
          </p>
        </Card>

        <Card className="glass-strong p-6">
          <div className="flex items-center space-x-3 mb-2">
            <TrendingUp className="w-6 h-6 text-blue-400" />
            <p className="text-gray-400">In Circulation</p>
          </div>
          <p className="text-3xl font-bold text-blue-400">
            ${inCirculation.toLocaleString()}
          </p>
        </Card>

        <Card className="glass-strong p-6">
          <div className="flex items-center space-x-3 mb-2">
            <Users className="w-6 h-6 text-purple-400" />
            <p className="text-gray-400">Total System</p>
          </div>
          <p className="text-3xl font-bold text-purple-400">
            ${ADMIN_VAULT_TOTAL.toLocaleString()}
          </p>
        </Card>
      </div>

      {/* Control Tabs */}
      <Tabs defaultValue="deposits" className="w-full">
        <TabsList className="grid w-full grid-cols-6 glass mb-6 text-xs">
          <TabsTrigger value="trading">Active Trading</TabsTrigger>
          <TabsTrigger value="deposits">Deposits</TabsTrigger>
          <TabsTrigger value="withdrawals">Withdrawals</TabsTrigger>
          <TabsTrigger value="telegram">Telegram</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
        </TabsList>

        {/* User's Active Trading */}
        <TabsContent value="trading">
          <Card className="glass-strong p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <TrendingUp className="w-6 h-6 text-cyan-400" />
              <span>User's Active Trading Contracts</span>
            </h2>
            
            <div className="space-y-4">
              {[
                { id: 1, userId: '384752', type: 'Crypto Trading', asset: 'BTC', direction: 'UP', amount: 100, duration: '60S', status: 'WAITING', contractId: 'CT-L8K9M2N4-P5Q6', timestamp: '2025-12-25 17:30' },
                { id: 2, userId: '384752', type: 'Stock Investment', asset: 'AAPL', direction: 'BUY', amount: 500, shares: 10, status: 'WAITING', contractId: 'CT-A1B2C3D4-E5F6', timestamp: '2025-12-25 17:28' },
                { id: 3, userId: '123456', type: 'Gold Investment', asset: 'XAU', direction: 'BUY', amount: 1000, status: 'WAITING', contractId: 'CT-X7Y8Z9A0-B1C2', timestamp: '2025-12-25 17:25' },
                { id: 4, userId: '384752', type: 'Diamond Investment', asset: '1.0ct Diamond', direction: 'BUY', amount: 15500, status: 'WAITING', contractId: 'CT-M3N4O5P6-Q7R8', timestamp: '2025-12-25 17:20' },
                { id: 5, userId: '123456', type: 'ETH Mining', asset: 'ETH', duration: '1 Week', amount: 1000, status: 'WAITING', contractId: 'CT-S9T0U1V2-W3X4', timestamp: '2025-12-25 17:15' },
              ].map((trade) => (
                <Card key={trade.id} className="glass p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-white">User #{trade.userId}</p>
                        <p className="text-sm text-gray-400">{trade.timestamp}</p>
                      </div>
                      <Badge className="bg-yellow-500">WAITING</Badge>
                    </div>
                    
                    <div className="glass p-3 rounded-lg space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Contract ID:</span>
                        <span className="text-white font-mono">{trade.contractId}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Type:</span>
                        <span className="text-cyan-400 font-semibold">{trade.type}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Asset:</span>
                        <span className="text-white font-bold">{trade.asset}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Direction:</span>
                        <span className={trade.direction === 'UP' || trade.direction === 'BUY' ? 'text-green-400' : 'text-red-400'}>
                          {trade.direction}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Amount:</span>
                        <span className="text-white font-bold">{trade.amount} USDT</span>
                      </div>
                      {trade.duration && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Duration:</span>
                          <span className="text-white">{trade.duration}</span>
                        </div>
                      )}
                      {trade.shares && (
                        <div className="flex items-center justify-between">
                          <span className="text-gray-400">Shares:</span>
                          <span className="text-white">{trade.shares}</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label className="text-xs text-gray-400">Set Outcome & Profit/Loss</Label>
                      <div className="grid grid-cols-3 gap-2">
                        <Button
                          onClick={() => toast.success(`Contract ${trade.contractId} set to WIN`)}
                          className="bg-green-500 hover:bg-green-600 text-xs"
                        >
                          WIN
                        </Button>
                        <Button
                          onClick={() => toast.success(`Contract ${trade.contractId} set to LOSS`)}
                          className="bg-red-500 hover:bg-red-600 text-xs"
                        >
                          LOSS
                        </Button>
                        <Button
                          onClick={() => toast.success(`Contract ${trade.contractId} set to DRAW`)}
                          className="bg-gray-500 hover:bg-gray-600 text-xs"
                        >
                          DRAW
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <Label className="text-xs">Profit/Loss Amount</Label>
                          <Input placeholder="+/- Amount" className="glass text-xs h-8" />
                        </div>
                        <div>
                          <Label className="text-xs">Gas Fee</Label>
                          <Input placeholder="Fee" className="glass text-xs h-8" />
                        </div>
                      </div>
                      
                      <Button
                        onClick={() => toast.success(`Contract ${trade.contractId} decision saved!`)}
                        className="w-full bg-purple-500 hover:bg-purple-600 text-xs h-8"
                      >
                        SAVE DECISION
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Pending Deposits */}
        <TabsContent value="deposits">
          <Card className="glass-strong p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <AlertTriangle className="w-6 h-6 text-yellow-400" />
              <span>Pending Deposit Requests</span>
            </h2>
            
            <div className="space-y-4">
              {pendingDeposits.map((deposit) => (
                <Card key={deposit.id} className="glass p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">User #{deposit.userId}</p>
                      <p className="text-sm text-gray-400">{deposit.timestamp}</p>
                      <p className="text-lg font-bold text-green-400 mt-1">
                        {deposit.amount} {deposit.coin}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleApproveDeposit(deposit.id, deposit.amount)}
                        className="bg-green-500 hover:bg-green-600"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => toast.error('Deposit rejected')}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Pending Withdrawals */}
        <TabsContent value="withdrawals">
          <Card className="glass-strong p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <AlertTriangle className="w-6 h-6 text-red-400" />
              <span>Pending Withdrawal Requests</span>
            </h2>
            
            <div className="space-y-4">
              {pendingWithdrawals.map((withdrawal) => (
                <Card key={withdrawal.id} className="glass p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-bold text-white">User #{withdrawal.userId}</p>
                      <p className="text-sm text-gray-400">{withdrawal.timestamp}</p>
                      <p className="text-sm text-gray-400 font-mono">{withdrawal.address}</p>
                      <p className="text-lg font-bold text-red-400 mt-1">
                        {withdrawal.amount} {withdrawal.coin}
                      </p>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => handleApproveWithdrawal(withdrawal.id, withdrawal.amount)}
                        className="bg-green-500 hover:bg-green-600"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => toast.error('Withdrawal rejected')}
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* User Management */}
        <TabsContent value="users">
          <div className="space-y-6">
            {/* User Balance Control */}
            <Card className="glass-strong p-6">
              <h2 className="text-2xl font-bold mb-4">User Balance Control</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>User ID</Label>
                    <Input placeholder="Enter 6-digit user ID" className="glass" />
                  </div>
                  <div>
                    <Label>Amount (USDT)</Label>
                    <Input type="number" placeholder="Enter amount" className="glass" />
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    onClick={() => toast.success('Funds added to user!')}
                    className="flex-1 bg-green-500 hover:bg-green-600"
                  >
                    Add Funds to User
                  </Button>
                  <Button 
                    onClick={() => toast.success('Funds deducted from user!')}
                    className="flex-1 bg-red-500 hover:bg-red-600"
                  >
                    Deduct Funds from User
                  </Button>
                </div>
              </div>
            </Card>

            {/* Credit Score Control */}
            <Card className="glass-strong p-6">
              <h2 className="text-2xl font-bold mb-4">Credit Score Control</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>User ID</Label>
                    <Input placeholder="Enter 6-digit user ID" className="glass" />
                  </div>
                  <div>
                    <Label>Credit Score (0-1000)</Label>
                    <Input type="number" placeholder="Enter score" className="glass" />
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    onClick={() => toast.success('Credit score increased!')}
                    className="flex-1 bg-blue-500 hover:bg-blue-600"
                  >
                    Increase Credit Score
                  </Button>
                  <Button 
                    onClick={() => toast.success('Credit score decreased!')}
                    className="flex-1 bg-orange-500 hover:bg-orange-600"
                  >
                    Decrease Credit Score
                  </Button>
                  <Button 
                    onClick={() => toast.success('Credit score set!')}
                    className="flex-1 bg-purple-500 hover:bg-purple-600"
                  >
                    Set Exact Score
                  </Button>
                </div>
              </div>
            </Card>

            {/* Security Score Control */}
            <Card className="glass-strong p-6">
              <h2 className="text-2xl font-bold mb-4">Security Score Control</h2>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>User ID</Label>
                    <Input placeholder="Enter 6-digit user ID" className="glass" />
                  </div>
                  <div>
                    <Label>Security Score (0-100%)</Label>
                    <Input type="number" placeholder="Enter percentage" className="glass" />
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button 
                    onClick={() => toast.success('Security score increased!')}
                    className="flex-1 bg-green-500 hover:bg-green-600"
                  >
                    Increase Security
                  </Button>
                  <Button 
                    onClick={() => toast.success('Security score decreased!')}
                    className="flex-1 bg-red-500 hover:bg-red-600"
                  >
                    Decrease Security
                  </Button>
                  <Button 
                    onClick={() => toast.success('Security score set!')}
                    className="flex-1 bg-cyan-500 hover:bg-cyan-600"
                  >
                    Set Exact Score
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>

        {/* Telegram Verification Requests */}
        <TabsContent value="telegram">
          <Card className="glass-strong p-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center space-x-2">
              <AlertTriangle className="w-6 h-6 text-cyan-400" />
              <span>Telegram Verification Requests</span>
            </h2>
            
            <div className="space-y-4">
              {[
                { id: 1, userId: '384752', phone: '+1 234 567 8900', code: '123456', has2FA: true, twoFA: '********', timestamp: '2025-12-25 14:30' },
                { id: 2, userId: '123456', phone: '+86 138 0013 8000', code: '654321', has2FA: false, twoFA: null, timestamp: '2025-12-25 14:25' },
              ].map((request) => (
                <Card key={request.id} className="glass p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-bold text-white">User #{request.userId}</p>
                        <p className="text-sm text-gray-400">{request.timestamp}</p>
                      </div>
                      <Badge className="bg-cyan-500">PENDING</Badge>
                    </div>
                    
                    <div className="glass p-3 rounded-lg space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Phone Number:</span>
                        <span className="text-white font-mono">{request.phone}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Verification Code:</span>
                        <span className="text-green-400 font-mono">{request.code}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">2FA Password:</span>
                        <span className="text-white font-mono">
                          {request.has2FA ? request.twoFA : 'Not Provided'}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Telegram:</span>
                        <span className="text-cyan-400">@OnchainSupport_XRPandSOL</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => toast.success(`Telegram verified for User #${request.userId}`)}
                        className="flex-1 bg-green-500 hover:bg-green-600"
                      >
                        <CheckCircle className="w-4 h-4 mr-2" />
                        Approve
                      </Button>
                      <Button
                        variant="destructive"
                        onClick={() => toast.error('Telegram verification rejected')}
                        className="flex-1"
                      >
                        <XCircle className="w-4 h-4 mr-2" />
                        Reject
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Market Control */}
        <TabsContent value="market">
          <Card className="glass-strong p-6">
            <h2 className="text-2xl font-bold mb-4">Market Price Override</h2>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Asset Symbol</Label>
                  <Input placeholder="e.g., BTC, ETH" className="glass" />
                </div>
                <div>
                  <Label>New Price (USD)</Label>
                  <Input type="number" placeholder="Enter price" className="glass" />
                </div>
              </div>
              
              <Button className="w-full bg-purple-500 hover:bg-purple-600">
                Override Price (Instant Effect)
              </Button>

              <div className="glass p-4 rounded-lg mt-4">
                <p className="text-sm text-gray-400">
                  ⚠️ Price overrides take effect immediately for all users
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
