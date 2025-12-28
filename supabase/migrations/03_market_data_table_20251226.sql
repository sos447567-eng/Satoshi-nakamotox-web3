-- Live Market Data Table: Crypto, Stocks, Gold, Metals
CREATE TABLE IF NOT EXISTS public.market_data_20251226 (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  symbol TEXT NOT NULL,
  name TEXT NOT NULL,
  asset_type TEXT NOT NULL CHECK (asset_type IN ('CRYPTO', 'STOCK', 'GOLD', 'METAL', 'DIAMOND')),
  current_price DECIMAL(20, 8) NOT NULL,
  price_change_24h DECIMAL(10, 4),
  price_change_percentage_24h DECIMAL(10, 4),
  market_cap DECIMAL(20, 2),
  volume_24h DECIMAL(20, 2),
  high_24h DECIMAL(20, 8),
  low_24h DECIMAL(20, 8),
  last_updated TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'::jsonb,
  UNIQUE(symbol, asset_type)
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_market_symbol ON public.market_data_20251226(symbol);
CREATE INDEX IF NOT EXISTS idx_market_type ON public.market_data_20251226(asset_type);
CREATE INDEX IF NOT EXISTS idx_market_updated ON public.market_data_20251226(last_updated);

-- RLS Policies (Public read access)
ALTER TABLE public.market_data_20251226 ENABLE ROW LEVEL SECURITY;

-- Anyone can read market data
CREATE POLICY "Anyone can view market data" ON public.market_data_20251226
  FOR SELECT USING (true);

-- Only service role can update market data
CREATE POLICY "Service role can update market data" ON public.market_data_20251226
  FOR ALL USING (auth.role() = 'service_role');
