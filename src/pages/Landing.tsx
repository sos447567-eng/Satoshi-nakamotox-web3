import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Wallet, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { motion } from 'framer-motion';

export default function Landing() {
  const navigate = useNavigate();
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = async () => {
    setIsConnecting(true);
    setTimeout(() => {
      navigate('/dashboard');
    }, 1500);
  };

  const handleCancel = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-black">
      {/* Circuit Pattern Background */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: 'url(/images/circuit_pattern_background_20251226_175445.png)',
          backgroundSize: '400px 400px',
          backgroundRepeat: 'repeat',
        }}
      />
      
      {/* Satoshi Portrait Watermark (10% opacity) */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'url(/images/Screenshot6331.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          backgroundRepeat: 'no-repeat',
        }}
      />
      
      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80" />

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center p-4 md:p-8 space-y-8">
        
        {/* Hero Section - Screenshot6331 Logo Design */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-6"
        >
          {/* Logo + Name Design from Screenshot6331 */}
          <div className="flex items-center justify-center gap-4 md:gap-6">
            {/* NX Logo with Circuit Pattern */}
            <motion.div
              animate={{ y: [-5, 5, -5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              <div className="w-20 h-20 md:w-28 md:h-28 relative">
                {/* Metallic N with Circuit X */}
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  {/* Metallic Silver N */}
                  <defs>
                    <linearGradient id="silverGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#CED2D6', stopOpacity: 1 }} />
                      <stop offset="50%" style={{ stopColor: '#96989C', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#575B5F', stopOpacity: 1 }} />
                    </linearGradient>
                    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#25A7FF', stopOpacity: 1 }} />
                      <stop offset="50%" style={{ stopColor: '#007DFF', stopOpacity: 1 }} />
                      <stop offset="100%" style={{ stopColor: '#004CAF', stopOpacity: 1 }} />
                    </linearGradient>
                  </defs>
                  
                  {/* N Shape */}
                  <path d="M20,80 L20,20 L30,20 L30,60 L70,20 L80,20 L80,80 L70,80 L70,40 L30,80 Z" 
                    fill="url(#silverGrad)" 
                    stroke="#96989C" 
                    strokeWidth="1"
                  />
                  
                  {/* Circuit X Pattern */}
                  <g fill="url(#blueGrad)" stroke="#007DFF" strokeWidth="2">
                    <line x1="35" y1="35" x2="65" y2="65" strokeWidth="4" />
                    <line x1="65" y1="35" x2="35" y2="65" strokeWidth="4" />
                    <circle cx="35" cy="35" r="3" fill="#25A7FF" />
                    <circle cx="65" cy="35" r="3" fill="#25A7FF" />
                    <circle cx="35" cy="65" r="3" fill="#25A7FF" />
                    <circle cx="65" cy="65" r="3" fill="#25A7FF" />
                  </g>
                </svg>
              </div>
              <div 
                className="absolute inset-0 blur-xl opacity-60"
                style={{
                  background: 'radial-gradient(circle, rgba(0, 125, 255, 0.6), transparent)',
                }}
              />
            </motion.div>

            {/* Brand Text */}
            <div className="text-left">
              <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                <span style={{ color: '#EAEAEA' }}>NAKAMOTO</span>
                <span style={{ color: '#007DFF' }}>X</span>
              </h1>
              <p className="text-sm md:text-base" style={{ color: '#EAEAEA', opacity: 0.9 }}>
                CRYPTO HIGH
              </p>
              <p className="text-lg md:text-2xl font-bold" style={{ color: '#007DFF' }}>
                Web3.5
              </p>
            </div>
          </div>

          {/* Mainnet Badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full"
            style={{
              background: 'rgba(10, 10, 11, 0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 125, 255, 0.3)',
            }}
          >
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-xs md:text-sm font-semibold" style={{ color: '#EAEAEA' }}>Mainnet</span>
          </div>
        </motion.div>

        {/* Hero Copy - Above Connect Wallet Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="max-w-3xl mx-auto text-center px-4"
        >
          <p 
            className="text-sm md:text-base lg:text-lg leading-relaxed"
            style={{ color: '#EAEAEA' }}
          >
            Welcome to the new era of innovation. Where Satoshi delivered trustless money, we are shaping the frontier of trustless growth. Connect your wallet to explore advanced decentralized protocols and experience what comes next.
          </p>
        </motion.div>

        {/* Buttons Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="w-full max-w-md space-y-4"
        >
          {/* Connect Wallet Button with Satoshi Shadow */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleConnect}
              disabled={isConnecting}
              className="w-full h-14 text-base md:text-lg font-bold relative overflow-hidden group"
              style={{
                background: 'linear-gradient(135deg, rgba(0, 125, 255, 0.4), rgba(0, 125, 255, 0.6))',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(0, 125, 255, 0.6)',
                color: '#FFFFFF',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
              }}
            >
              {/* Satoshi Face Shadow - Always Visible */}
              <div 
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: 'url(/images/Screenshot6331.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  mixBlendMode: 'overlay',
                }}
              />
              <Wallet className="w-5 h-5 mr-2 relative z-10" />
              <span className="relative z-10">{isConnecting ? 'CONNECTING...' : 'Connect Wallet'}</span>
            </Button>
          </motion.div>

          {/* Cancel Button with Satoshi Shadow */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              onClick={handleCancel}
              variant="outline"
              className="w-full h-14 text-base md:text-lg font-bold relative overflow-hidden group"
              style={{
                background: 'rgba(239, 68, 68, 0.3)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(239, 68, 68, 0.6)',
                color: '#FFFFFF',
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.8)',
              }}
            >
              {/* Satoshi Face Shadow - Always Visible */}
              <div 
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage: 'url(/images/Screenshot6331.png)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  mixBlendMode: 'overlay',
                }}
              />
              <X className="w-5 h-5 mr-2 relative z-10" />
              <span className="relative z-10">Cancel</span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Glass Widget - UNDER Cancel Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="w-full max-w-2xl"
        >
          <Card 
            className="glass-strong p-5 md:p-6 relative overflow-hidden"
            style={{
              background: 'rgba(10, 10, 11, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
            }}
          >
            {/* Satoshi Watermark behind widget */}
            <div 
              className="absolute inset-0 opacity-5"
              style={{
                backgroundImage: 'url(/images/Screenshot6331.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            
            <div className="relative z-10 space-y-2 text-xs md:text-sm" style={{ color: '#EAEAEA' }}>
              <div className="flex items-start gap-2">
                <span className="text-base md:text-lg flex-shrink-0">⚠️</span>
                <p className="font-semibold text-yellow-400">Remember: Not your keys, not your coins.</p>
              </div>
              <p>By connecting, you maintain 100% control.</p>
              <p>We provide intelligent protocols, Not custody or decentralization Web 3.</p>
              <p className="font-semibold pt-1" style={{ color: '#007DFF' }}>This is sovereignty.</p>
            </div>
          </Card>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="text-center text-xs"
          style={{ color: '#EAEAEA', opacity: 0.6 }}
        >
          <p>Powered by NAKAMOTOX Web3.5 Technology</p>
          <Button
            onClick={() => navigate('/admin/login')}
            variant="outline"
            size="sm"
            className="glass text-xs mt-2 relative overflow-hidden"
            style={{
              textShadow: '0 1px 2px rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Satoshi Shadow on Admin Button */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'url(/images/Screenshot6331.png)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                mixBlendMode: 'overlay',
              }}
            />
            <span className="relative z-10">🔐 Admin Access</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
