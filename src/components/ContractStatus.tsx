import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Clock, CheckCircle, XCircle, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { ContractStatus as Status } from '@/lib/professional-ids';
import { motion } from 'framer-motion';

interface ContractStatusProps {
  contractId: string;
  status: Status;
  profitLoss?: number;
  asset?: string;
  amount?: number;
}

export default function ContractStatus({ 
  contractId, 
  status, 
  profitLoss = 0,
  asset = '',
  amount = 0
}: ContractStatusProps) {
  const statusConfig = {
    WAITING_FOR_ADMIN: {
      icon: Clock,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/20',
      borderColor: 'border-yellow-500',
      message: 'Waiting',
      animation: 'pulse',
      showCountdown: true,
    },
    ADMIN_APPROVED: {
      icon: CheckCircle,
      color: 'text-green-500',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500',
      message: 'Admin Approved - Processing',
      animation: 'none',
      showCountdown: false,
    },
    ADMIN_REJECTED: {
      icon: XCircle,
      color: 'text-red-500',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500',
      message: 'Admin Rejected',
      animation: 'none',
      showCountdown: false,
    },
    COMPLETED_WIN: {
      icon: TrendingUp,
      color: 'text-green-500',
      bgColor: 'bg-green-500/20',
      borderColor: 'border-green-500',
      message: 'Contract Won! 🎉',
      animation: 'celebrate',
      showCountdown: false,
    },
    COMPLETED_LOSS: {
      icon: TrendingDown,
      color: 'text-red-500',
      bgColor: 'bg-red-500/20',
      borderColor: 'border-red-500',
      message: 'Contract Lost',
      animation: 'none',
      showCountdown: false,
    },
    COMPLETED_DRAW: {
      icon: Minus,
      color: 'text-gray-500',
      bgColor: 'bg-gray-500/20',
      borderColor: 'border-gray-500',
      message: 'Contract Draw',
      animation: 'none',
      showCountdown: false,
    },
    PROCESSING: {
      icon: Clock,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/20',
      borderColor: 'border-blue-500',
      message: 'Processing...',
      animation: 'pulse',
      showCountdown: false,
    },
    CANCELLED: {
      icon: XCircle,
      color: 'text-gray-500',
      bgColor: 'bg-gray-500/20',
      borderColor: 'border-gray-500',
      message: 'Cancelled',
      animation: 'none',
      showCountdown: false,
    },
  };

  const config = statusConfig[status] || statusConfig.WAITING_FOR_ADMIN;
  const Icon = config.icon;

  return (
    <Card className={`glass p-6 border-2 ${config.borderColor}`}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
      >
        {/* Status Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-12 h-12 rounded-full ${config.bgColor} flex items-center justify-center ${config.animation === 'pulse' ? 'animate-pulse' : ''}`}>
              <Icon className={`w-6 h-6 ${config.color}`} />
            </div>
            <div>
              <p className={`font-bold text-lg ${config.color}`}>{config.message}</p>
              <p className="text-xs text-gray-400 font-mono">ID: {contractId}</p>
            </div>
          </div>
          <Badge className={config.bgColor}>{status.replace(/_/g, ' ')}</Badge>
        </div>

        {/* Contract Details */}
        {asset && amount > 0 && (
          <div className="glass p-3 rounded-lg mb-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-gray-400">Asset:</p>
                <p className="text-white font-bold">{asset}</p>
              </div>
              <div>
                <p className="text-gray-400">Amount:</p>
                <p className="text-white font-bold">{amount} USDT</p>
              </div>
            </div>
          </div>
        )}

        {/* Profit/Loss Display */}
        {profitLoss !== 0 && (
          <div className={`glass p-4 rounded-lg mb-4 border-l-4 ${profitLoss > 0 ? 'border-green-500' : 'border-red-500'}`}>
            <p className="text-sm text-gray-400 mb-1">Profit/Loss:</p>
            <p className={`text-2xl font-bold ${profitLoss > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {profitLoss > 0 ? '+' : ''}{profitLoss.toFixed(2)} USDT
            </p>
          </div>
        )}

        {/* Waiting Status Info */}
        {config.showCountdown && (
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="glass p-4 rounded-lg space-y-2"
          >
            <div className="flex items-center space-x-2 text-yellow-400">
              <Clock className="w-4 h-4" />
              <p className="text-sm font-semibold">Processing...</p>
            </div>
            <div className="space-y-1 text-xs text-gray-400">
              <p>⏰ Please wait</p>
              <p>📊 Your contract is being processed</p>
              <p>🔔 You will be notified soon</p>
            </div>
          </motion.div>
        )}

        {/* Celebration Animation for Wins */}
        {config.animation === 'celebrate' && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.2, 1] }}
            transition={{ duration: 0.5 }}
            className="text-center mt-4"
          >
            <p className="text-4xl">🎉 🎊 🎉</p>
            <p className="text-green-400 font-bold mt-2">Congratulations!</p>
          </motion.div>
        )}
      </motion.div>
    </Card>
  );
}
