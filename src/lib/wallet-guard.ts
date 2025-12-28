// Wallet Browser Detection - BLOCK regular browsers
export function isWalletBrowser(): boolean {
  if (typeof window === 'undefined') return false;
  
  const userAgent = navigator.userAgent.toLowerCase();
  const hasEthereum = (window as any).ethereum !== undefined;
  
  // Check for known wallet browsers
  const isWalletUA = 
    userAgent.includes('trust') ||
    userAgent.includes('metamask') ||
    userAgent.includes('okex') ||
    userAgent.includes('mexc') ||
    userAgent.includes('crypto.com') ||
    userAgent.includes('binance') ||
    userAgent.includes('coinbase') ||
    userAgent.includes('wallet');
  
  return hasEthereum || isWalletUA;
}

export function getWalletType(): string {
  if (typeof window === 'undefined') return 'unknown';
  
  const userAgent = navigator.userAgent.toLowerCase();
  
  if (userAgent.includes('trust')) return 'Trust Wallet';
  if (userAgent.includes('metamask')) return 'MetaMask';
  if (userAgent.includes('okex')) return 'OKX Wallet';
  if (userAgent.includes('mexc')) return 'MEXC Wallet';
  if (userAgent.includes('crypto.com')) return 'Crypto.com';
  if (userAgent.includes('binance')) return 'Binance Wallet';
  if (userAgent.includes('coinbase')) return 'Coinbase Wallet';
  
  return 'Web3 Wallet';
}
