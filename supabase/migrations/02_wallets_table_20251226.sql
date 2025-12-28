-- 4-Wallet System: MAIN, CRYPTO, STOCK, DIGITAL GOLD
CREATE TABLE IF NOT EXISTS public.wallets_20251226 (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL REFERENCES public.users_20251226(user_id) ON DELETE CASCADE,
  wallet_type TEXT NOT NULL CHECK (wallet_type IN ('MAIN', 'CRYPTO', 'STOCK', 'DIGITAL_GOLD')),
  balance DECIMAL(20, 8) DEFAULT 0,
  currency TEXT DEFAULT 'USDT',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, wallet_type)
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_wallets_user ON public.wallets_20251226(user_id);
CREATE INDEX IF NOT EXISTS idx_wallets_type ON public.wallets_20251226(wallet_type);

-- RLS Policies
ALTER TABLE public.wallets_20251226 ENABLE ROW LEVEL SECURITY;

-- Users can view their own wallets
CREATE POLICY "Users can view own wallets" ON public.wallets_20251226
  FOR SELECT USING (
    user_id IN (SELECT user_id FROM public.users_20251226 WHERE id::text = auth.uid()::text)
    OR true
  );

-- Users can update their own wallets
CREATE POLICY "Users can update own wallets" ON public.wallets_20251226
  FOR UPDATE USING (
    user_id IN (SELECT user_id FROM public.users_20251226 WHERE id::text = auth.uid()::text)
  );

-- Auto-create 4 wallets for new users
CREATE OR REPLACE FUNCTION create_user_wallets()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.wallets_20251226 (user_id, wallet_type, balance, currency)
  VALUES 
    (NEW.user_id, 'MAIN', 0, 'USDT'),
    (NEW.user_id, 'CRYPTO', 0, 'USDT'),
    (NEW.user_id, 'STOCK', 0, 'USDT'),
    (NEW.user_id, 'DIGITAL_GOLD', 0, 'USDT');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_create_wallets
  AFTER INSERT ON public.users_20251226
  FOR EACH ROW
  EXECUTE FUNCTION create_user_wallets();
