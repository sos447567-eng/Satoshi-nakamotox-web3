import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/sonner';
import { SpeedInsights } from '@vercel/speed-insights/react';
import WalletRequired from '@/pages/WalletRequired';
import Landing from '@/pages/Landing';
import Dashboard from '@/pages/Dashboard';
import AdminLogin from '@/pages/AdminLogin';
import AdminPanel from '@/pages/AdminPanel';
import KYCVerification from '@/pages/KYCVerification';
import TransactionHistory from '@/pages/TransactionHistory';
import TelegramVerification from '@/pages/TelegramVerification';
import TermsRegulation from '@/pages/TermsRegulation';
import { isWalletBrowser } from '@/lib/wallet-guard';
import { useEffect, useState } from 'react';

function App() {
  const [isValidBrowser, setIsValidBrowser] = useState(true);

  useEffect(() => {
    // Check if accessed via wallet browser
    const valid = isWalletBrowser();
    setIsValidBrowser(valid);
  }, []);

  if (!isValidBrowser) {
    return <WalletRequired />;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/dashboard/*" element={<Dashboard />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/panel" element={<AdminPanel />} />
        <Route path="/kyc" element={<KYCVerification />} />
        <Route path="/transactions" element={<TransactionHistory />} />
        <Route path="/telegram" element={<TelegramVerification />} />
        <Route path="/terms" element={<TermsRegulation />} />
        <Route path="/wallet-required" element={<WalletRequired />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Toaster />
      <SpeedInsights />
    </Router>
  );
}

export default App;
