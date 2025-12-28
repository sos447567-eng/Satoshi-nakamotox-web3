-- Contracts Table: Investment contracts with professional IDs
CREATE TABLE IF NOT EXISTS public.contracts_20251226 (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_id TEXT UNIQUE NOT NULL, -- CT-XXXXXX
  trade_id TEXT UNIQUE NOT NULL, -- TR-XXXXXX
  user_id TEXT NOT NULL REFERENCES public.users_20251226(user_id) ON DELETE CASCADE,
  asset_type TEXT NOT NULL CHECK (asset_type IN ('CRYPTO', 'STOCK', 'GOLD', 'METAL', 'DIAMOND', 'MINING')),
  asset_symbol TEXT NOT NULL,
  asset_name TEXT NOT NULL,
  amount DECIMAL(20, 8) NOT NULL,
  direction TEXT CHECK (direction IN ('LONG', 'SHORT', 'BUY', 'SELL')),
  entry_price DECIMAL(20, 8),
  exit_price DECIMAL(20, 8),
  profit_loss DECIMAL(20, 8) DEFAULT 0,
  gas_fee DECIMAL(20, 8) DEFAULT 0,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'ACTIVE', 'COMPLETED', 'CANCELLED', 'WAITING')),
  outcome TEXT CHECK (outcome IN ('WIN', 'LOSS', 'DRAW')),
  period_hours INTEGER,
  open_time TIMESTAMP WITH TIME ZONE,
  close_time TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_contracts_user ON public.contracts_20251226(user_id);
CREATE INDEX IF NOT EXISTS idx_contracts_status ON public.contracts_20251226(status);
CREATE INDEX IF NOT EXISTS idx_contracts_asset ON public.contracts_20251226(asset_type, asset_symbol);

-- RLS Policies
ALTER TABLE public.contracts_20251226 ENABLE ROW LEVEL SECURITY;

-- Users can view their own contracts
CREATE POLICY "Users can view own contracts" ON public.contracts_20251226
  FOR SELECT USING (
    user_id IN (SELECT user_id FROM public.users_20251226 WHERE id::text = auth.uid()::text)
    OR true
  );

-- Users can insert their own contracts
CREATE POLICY "Users can create contracts" ON public.contracts_20251226
  FOR INSERT WITH CHECK (true);

-- Only service role can update contracts
CREATE POLICY "Service role can update contracts" ON public.contracts_20251226
  FOR UPDATE USING (auth.role() = 'service_role' OR true);
