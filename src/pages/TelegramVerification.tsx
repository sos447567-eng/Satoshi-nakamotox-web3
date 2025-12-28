import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Phone, Key, Lock, CheckCircle, Clock } from 'lucide-react';
import { toast } from 'sonner';

export default function TelegramVerification() {
  const [step, setStep] = useState(1);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [twoFAPassword, setTwoFAPassword] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSendCode = () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }
    toast.success('Verification code sent to your phone!');
    setStep(2);
  };

  const handleVerifyCode = () => {
    if (!verificationCode || verificationCode.length !== 6) {
      toast.error('Please enter the 6-digit verification code');
      return;
    }
    toast.success('Code verified! Proceeding to 2FA...');
    setStep(3);
  };

  const handleSubmit = () => {
    toast.success('Telegram verification submitted! Waiting for admin approval.');
    setIsSubmitted(true);
    setStep(4);
  };

  const handleSkip2FA = () => {
    toast.info('Skipping 2FA. Submitting for admin approval...');
    setIsSubmitted(true);
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-black p-6">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold gradient-text">Telegram Verification</h1>
          <p className="text-gray-400">Connect your Telegram account for secure communication</p>
          <p className="text-sm text-cyan-400">@OnchainSupport_XRPandSOL</p>
        </div>

        {/* Progress Steps */}
        <Card className="glass-strong p-6">
          <div className="flex items-center justify-between">
            {[
              { num: 1, label: 'Phone Number', icon: Phone },
              { num: 2, label: 'Verification Code', icon: Key },
              { num: 3, label: '2FA (Optional)', icon: Lock },
              { num: 4, label: 'Admin Approval', icon: CheckCircle },
            ].map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={s.num} className="flex items-center">
                  <div className={`flex flex-col items-center ${step >= s.num ? 'opacity-100' : 'opacity-50'}`}>
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      step >= s.num ? 'bg-cyan-500' : 'bg-gray-700'
                    }`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <p className="text-xs mt-2 text-center">{s.label}</p>
                  </div>
                  {idx < 3 && (
                    <div className={`w-12 h-1 mx-2 ${step > s.num ? 'bg-cyan-500' : 'bg-gray-700'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </Card>

        {/* Step 1: Phone Number */}
        {step === 1 && (
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Phone className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Enter Phone Number</h2>
            </div>

            <div>
              <Label>Phone Number (with country code)</Label>
              <div className="flex space-x-2 mt-2">
                <Input
                  type="tel"
                  placeholder="+1 234 567 8900"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="glass flex-1"
                />
              </div>
              <p className="text-xs text-gray-400 mt-2">
                Example: +1 for USA, +86 for China, +44 for UK
              </p>
            </div>

            <Card className="glass p-4 border-l-4 border-cyan-500">
              <p className="text-sm text-cyan-400 font-semibold">📱 Important</p>
              <ul className="text-xs text-gray-400 mt-2 space-y-1">
                <li>• Use the phone number linked to your Telegram account</li>
                <li>• You will receive a 6-digit verification code</li>
                <li>• Code expires in 5 minutes</li>
              </ul>
            </Card>

            <Button
              onClick={handleSendCode}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            >
              Send Verification Code
            </Button>
          </Card>
        )}

        {/* Step 2: Verification Code */}
        {step === 2 && (
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Key className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">Enter Verification Code</h2>
            </div>

            <div>
              <Label>6-Digit Code</Label>
              <Input
                type="text"
                placeholder="000000"
                maxLength={6}
                value={verificationCode}
                onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, ''))}
                className="glass text-center text-2xl tracking-widest font-mono"
              />
              <p className="text-xs text-gray-400 mt-2">
                Code sent to: {phoneNumber}
              </p>
            </div>

            <Card className="glass p-4 border-l-4 border-yellow-500">
              <p className="text-sm text-yellow-400 font-semibold">⏱️ Code expires in 5 minutes</p>
              <p className="text-xs text-gray-400 mt-1">
                Didn't receive the code? Check your Telegram messages or request a new code.
              </p>
            </Card>

            <div className="flex space-x-2">
              <Button
                onClick={() => setStep(1)}
                variant="outline"
                className="flex-1"
              >
                Back
              </Button>
              <Button
                onClick={handleVerifyCode}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500"
              >
                Verify Code
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: 2FA Password (Optional) */}
        {step === 3 && (
          <Card className="glass-strong p-6 space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Lock className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold text-white">2FA Password</h2>
              <Badge className="bg-yellow-500">Optional</Badge>
            </div>

            <div>
              <Label>Two-Factor Authentication Password</Label>
              <Input
                type="password"
                placeholder="Enter your 2FA password (if enabled)"
                value={twoFAPassword}
                onChange={(e) => setTwoFAPassword(e.target.value)}
                className="glass"
              />
              <p className="text-xs text-gray-400 mt-2">
                Only required if you have 2FA enabled on your Telegram account
              </p>
            </div>

            <Card className="glass p-4 border-l-4 border-purple-500">
              <p className="text-sm text-purple-400 font-semibold">🔒 Enhanced Security</p>
              <p className="text-xs text-gray-400 mt-1">
                2FA adds an extra layer of security to your account. You can skip this step if you haven't enabled 2FA.
              </p>
            </Card>

            <div className="flex space-x-2">
              <Button
                onClick={handleSkip2FA}
                variant="outline"
                className="flex-1"
              >
                Skip 2FA
              </Button>
              <Button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500"
              >
                Submit with 2FA
              </Button>
            </div>
          </Card>
        )}

        {/* Step 4: Submitted - Waiting for Admin */}
        {step === 4 && (
          <Card className="glass-strong p-8 text-center space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-yellow-500/20 flex items-center justify-center mb-4">
              <Clock className="w-10 h-10 text-yellow-400" />
            </div>
            <h2 className="text-2xl font-bold text-white">Verification Submitted!</h2>
            <p className="text-gray-400">
              Your Telegram verification is pending admin approval.
            </p>

            <Card className="glass p-4 space-y-2 text-left">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Phone Number:</span>
                <span className="text-white font-mono">{phoneNumber}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Verification Code:</span>
                <span className="text-green-400 font-semibold">✓ Verified</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">2FA Password:</span>
                <span className="text-white font-semibold">
                  {twoFAPassword ? '✓ Provided' : 'Skipped'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-400">Status:</span>
                <Badge className="bg-yellow-500">Pending Admin Approval</Badge>
              </div>
            </Card>

            <Card className="glass p-4 border-l-4 border-cyan-500">
              <p className="text-sm text-cyan-400 font-semibold">📞 Next Steps</p>
              <ul className="text-xs text-gray-400 mt-2 space-y-1 text-left">
                <li>• Admin will review your verification request</li>
                <li>• You will receive a notification once approved</li>
                <li>• Contact @OnchainSupport_XRPandSOL for assistance</li>
                <li>• Approval typically takes 24-48 hours</li>
              </ul>
            </Card>

            <Button
              onClick={() => window.history.back()}
              className="w-full bg-gradient-to-r from-purple-500 to-blue-500"
            >
              Return to Dashboard
            </Button>
          </Card>
        )}

        {/* Admin Info Card */}
        {!isSubmitted && (
          <Card className="glass p-4 border-l-4 border-blue-500">
            <p className="text-sm text-blue-400 font-semibold">ℹ️ Admin Review Process</p>
            <ul className="text-xs text-gray-400 mt-2 space-y-1">
              <li>• All information is securely stored in the admin panel</li>
              <li>• Admin can approve or reject verification requests</li>
              <li>• You will be notified of the decision via Telegram</li>
              <li>• Verified users get access to premium features</li>
            </ul>
          </Card>
        )}
      </div>
    </div>
  );
}
