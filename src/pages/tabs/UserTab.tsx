import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useNavigate } from 'react-router-dom';
import { Progress } from '@/components/ui/progress';
import { 
  User, 
  Shield, 
  History, 
  ArrowDownToLine, 
  MessageCircle, 
  Lock, 
  FileText, 
  Globe 
} from 'lucide-react';

export default function UserTab() {
  const navigate = useNavigate();
  
  const menuItems = [
    { icon: Shield, label: 'Verification & KYC', badge: 'Pending', color: 'text-yellow-400' },
    { icon: History, label: 'Recharge History', badge: null, color: 'text-blue-400' },
    { icon: ArrowDownToLine, label: 'Withdrawal Record', badge: null, color: 'text-green-400' },
    { icon: MessageCircle, label: 'Telegram Verification', badge: 'Not Connected', color: 'text-purple-400' },
    { icon: Lock, label: 'Security & Privacy', badge: '85%', color: 'text-red-400' },
    { icon: FileText, label: 'Terms & Regulation', badge: null, color: 'text-gray-400' },
    { icon: Globe, label: 'Language Settings', badge: 'English', color: 'text-cyan-400' },
    { icon: MessageCircle, label: 'Contact Support', badge: null, color: 'text-orange-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card className="glass-strong p-6">
        <div className="flex items-center space-x-4">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
            <User className="w-10 h-10 text-white" />
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-white">User #384752</h2>
            <p className="text-sm text-gray-400">Wallet: 0x742d...0bEb</p>
            <Badge className="mt-2 bg-purple-500">Premium</Badge>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Credit Score</span>
              <span className="text-sm font-bold text-white">0/1000</span>
            </div>
            <Progress value={0} className="h-2" />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
            <div>
              <p className="text-sm text-gray-400">Total Assets</p>
              <p className="text-2xl font-bold gradient-text">$0</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Account Level</p>
              <p className="text-2xl font-bold text-purple-400">Basic</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Menu Items */}
      <div className="space-y-3">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          
          const handleClick = () => {
            if (item.label === 'Telegram Verification') {
              navigate('/telegram');
            } else if (item.label === 'Verification & KYC') {
              navigate('/kyc');
            } else if (item.label === 'Recharge History' || item.label === 'Withdrawal Record') {
              navigate('/transactions');
            } else if (item.label === 'Contact Support') {
              window.open('https://t.me/OnchainSupport_XRPandSOL', '_blank');
            } else if (item.label === 'Terms & Regulation') {
              navigate('/terms');
            }
          };
          
          return (
            <Card 
              key={index} 
              onClick={handleClick}
              className="glass p-4 hover:glass-strong transition-all cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Icon className={`w-6 h-6 ${item.color}`} />
                  <span className="font-semibold text-white">{item.label}</span>
                </div>
                {item.badge && (
                  <Badge variant="outline" className="text-xs">
                    {item.badge}
                  </Badge>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Security Notice */}
      <Card className="glass-strong p-4 border-l-4 border-purple-500">
        <p className="text-sm text-purple-400 font-semibold">🔒 Secure Trading Platform</p>
        <p className="text-xs text-gray-400 mt-1">
          Your account is protected with advanced encryption and security measures.
        </p>
      </Card>
    </div>
  );
}
