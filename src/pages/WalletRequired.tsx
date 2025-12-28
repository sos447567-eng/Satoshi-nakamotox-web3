import { Wallet, AlertTriangle } from 'lucide-react';
import { Card } from '@/components/ui/card';

export default function WalletRequired() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-900 via-blue-900 to-black">
      <Card className="glass-strong max-w-md w-full p-8 text-center space-y-6">
        <div className="flex justify-center">
          <div className="relative">
            <Wallet className="w-24 h-24 text-purple-400" />
            <AlertTriangle className="w-8 h-8 text-red-500 absolute -top-2 -right-2" />
          </div>
        </div>
        
        <div className="space-y-4">
          <h1 className="text-3xl font-bold gradient-text">
            Wallet Browser Required
          </h1>
          
          <p className="text-gray-300 text-lg">
            Please open this DApp in your crypto wallet browser:
          </p>
          
          <div className="space-y-2 text-left bg-black/30 p-4 rounded-lg">
            <p className="text-sm text-gray-400">✓ Trust Wallet DApp Browser</p>
            <p className="text-sm text-gray-400">✓ MetaMask Mobile Browser</p>
            <p className="text-sm text-gray-400">✓ OKX Wallet Browser</p>
            <p className="text-sm text-gray-400">✓ MEXC Wallet Browser</p>
            <p className="text-sm text-gray-400">✓ Crypto.com DeFi Wallet</p>
            <p className="text-sm text-gray-400">✓ Binance Chain Wallet</p>
            <p className="text-sm text-gray-400">✓ Coinbase Wallet Browser</p>
          </div>
          
          <div className="pt-4 border-t border-white/10">
            <p className="text-sm text-red-400">
              ⚠️ Direct browser access (Chrome/Safari/Firefox) is blocked.
            </p>
            <p className="text-xs text-gray-500 mt-2">
              This is a Web3 DApp that requires wallet integration.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
