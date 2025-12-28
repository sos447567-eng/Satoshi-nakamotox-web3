import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Shield, Lock, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

const FIRST_PASSWORD = 'satoshi2008';
const SECOND_PASSWORD = 'wy8times1@gmail.com';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1); // 1 = first password, 2 = second password
  const [firstPassword, setFirstPassword] = useState('');
  const [secondPassword, setSecondPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleFirstPassword = () => {
    if (firstPassword === FIRST_PASSWORD) {
      toast.success('First password correct! Enter second password.');
      setStep(2);
      setFirstPassword(''); // Clear for security
    } else {
      toast.error('Incorrect first password!');
      setFirstPassword('');
    }
  };

  const handleSecondPassword = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      if (secondPassword === SECOND_PASSWORD) {
        toast.success('Admin login successful!');
        navigate('/admin/panel');
      } else {
        toast.error('Incorrect second password!');
        setSecondPassword('');
        setIsLoading(false);
      }
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent, currentStep: number) => {
    if (e.key === 'Enter') {
      if (currentStep === 1) {
        handleFirstPassword();
      } else {
        handleSecondPassword();
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-purple-900 via-blue-900 to-black">
      <div className="absolute inset-0 opacity-20">
        <div className="w-full h-full bg-gradient-to-br from-purple-900 to-black" />
      </div>

      <Card className="glass-strong max-w-md w-full p-8 relative z-10">
        <div className="text-center space-y-4 mb-8">
          <div className="flex justify-center">
            <motion.div 
              className="w-24 h-24 rounded-full bg-gradient-to-br from-red-500 to-purple-600 flex items-center justify-center"
              animate={{
                boxShadow: [
                  '0 0 20px rgba(168, 85, 247, 0.3)',
                  '0 0 40px rgba(168, 85, 247, 0.6)',
                  '0 0 20px rgba(168, 85, 247, 0.3)',
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <Shield className="w-12 h-12 text-white" />
            </motion.div>
          </div>
          
          <h1 className="text-4xl font-bold gradient-text">ADMIN PANEL</h1>
          <p className="text-gray-400">NAKAMOTOX Web3.5 Control Center</p>
          
          {/* Step Indicator */}
          <div className="flex items-center justify-center space-x-4 pt-4">
            <div className={`flex items-center space-x-2 ${step >= 1 ? 'text-purple-400' : 'text-gray-600'}`}>
              {step > 1 ? (
                <CheckCircle className="w-6 h-6 text-green-400" />
              ) : (
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${step === 1 ? 'border-purple-400 bg-purple-400/20' : 'border-gray-600'}`}>
                  <span className="text-xs font-bold">1</span>
                </div>
              )}
              <span className="text-sm font-semibold">First Password</span>
            </div>
            
            <div className={`w-8 h-0.5 ${step > 1 ? 'bg-purple-400' : 'bg-gray-600'}`} />
            
            <div className={`flex items-center space-x-2 ${step >= 2 ? 'text-purple-400' : 'text-gray-600'}`}>
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${step === 2 ? 'border-purple-400 bg-purple-400/20' : 'border-gray-600'}`}>
                <span className="text-xs font-bold">2</span>
              </div>
              <span className="text-sm font-semibold">Second Password</span>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {/* Step 1: First Password */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div>
                <Label className="text-purple-400 font-semibold">Enter First Password</Label>
                <div className="relative mt-2">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="password"
                    value={firstPassword}
                    onChange={(e) => setFirstPassword(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, 1)}
                    placeholder="••••••••••••"
                    className="glass pl-10 h-12 text-lg"
                    autoFocus
                  />
                </div>
              </div>

              <Button
                onClick={handleFirstPassword}
                className="w-full h-12 text-lg font-bold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
              >
                Continue to Step 2
              </Button>
            </motion.div>
          )}

          {/* Step 2: Second Password */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-4"
            >
              <div>
                <Label className="text-purple-400 font-semibold">Enter Second Password</Label>
                <div className="relative mt-2">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <Input
                    type="password"
                    value={secondPassword}
                    onChange={(e) => setSecondPassword(e.target.value)}
                    onKeyPress={(e) => handleKeyPress(e, 2)}
                    placeholder="••••••••••••"
                    className="glass pl-10 h-12 text-lg"
                    autoFocus
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  onClick={() => {
                    setStep(1);
                    setSecondPassword('');
                  }}
                  variant="outline"
                  className="flex-1 h-12"
                  disabled={isLoading}
                >
                  Back
                </Button>
                <Button
                  onClick={handleSecondPassword}
                  disabled={isLoading}
                  className="flex-1 h-12 text-lg font-bold bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-700 hover:to-cyan-700"
                >
                  {isLoading ? 'Verifying...' : 'Access Admin Panel'}
                </Button>
              </div>
            </motion.div>
          )}

          {/* Security Notice */}
          <Card className="glass p-4 border-l-4 border-purple-500">
            <p className="text-sm text-purple-400 font-semibold mb-2">🔐 Two-Factor Authentication</p>
            <ul className="text-xs text-gray-400 space-y-1">
              <li>• Step 1: Enter first password</li>
              <li>• Step 2: Enter second password</li>
              <li>• Both passwords required for access</li>
              <li>• Passwords are invisible and secure</li>
            </ul>
          </Card>

          {/* Security Notice */}
          <div className="text-center text-xs text-gray-500">
            <p>🛡️ Secure Admin Authentication</p>
            <p className="mt-1">Two-Password Security System</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
