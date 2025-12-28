import { useEffect, useRef } from 'react';

interface TradingViewChartProps {
  symbol: string;
  type?: 'crypto' | 'stock' | 'forex';
  height?: number;
}

export default function TradingViewChart({ 
  symbol, 
  type = 'crypto',
  height = 400 
}: TradingViewChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Clear previous widget
    containerRef.current.innerHTML = '';

    // Format symbol for TradingView
    let tvSymbol = symbol;
    if (type === 'crypto') {
      tvSymbol = `BINANCE:${symbol}USDT`;
    } else if (type === 'stock') {
      tvSymbol = `NASDAQ:${symbol}`;
    } else if (type === 'forex') {
      tvSymbol = `FX:${symbol}`;
    }

    // Create TradingView widget
    const script = document.createElement('script');
    script.src = 'https://s3.tradingview.com/tv.js';
    script.async = true;
    script.onload = () => {
      if (typeof (window as any).TradingView !== 'undefined') {
        new (window as any).TradingView.widget({
          autosize: true,
          symbol: tvSymbol,
          interval: '5',
          timezone: 'Etc/UTC',
          theme: 'dark',
          style: '1',
          locale: 'en',
          toolbar_bg: '#0a0a0a',
          enable_publishing: false,
          hide_top_toolbar: false,
          hide_legend: false,
          save_image: false,
          container_id: containerRef.current?.id,
          studies: [
            'MASimple@tv-basicstudies',
            'RSI@tv-basicstudies',
          ],
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          gridColor: 'rgba(255, 255, 255, 0.06)',
          allow_symbol_change: true,
          details: true,
          hotlist: true,
          calendar: true,
        });
      }
    };

    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, [symbol, type]);

  return (
    <div 
      ref={containerRef}
      id={`tradingview_${symbol}_${Date.now()}`}
      style={{ height: `${height}px` }}
      className="rounded-lg overflow-hidden"
    />
  );
}
