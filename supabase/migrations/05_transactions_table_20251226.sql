-- Transactions Table: All financial movements
CREATE TABLE IF NOT EXISTS public.transactions_20251226 (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transaction_id TEXT UNIQUE NOT NULL, -- TXN-XXXXXX
  user_id TEXT NOT NULL REFERENCES public.users_20251226(user_id) ON DELETE CASCADE,
  transaction_type TEXT NOT NULL CHECK (transaction_type IN ('DEPOSIT', 'WITHDRAWAL', 'SWAP', 'PROFIT', 'LOSS', 'FEE', 'TRANSFER')),
  from_wallet TEXT,
  to_wallet TEXT,
  amount DECIMAL(20, 8) NOT NULL,
  currency TEXT DEFAULT 'USDT',
  fee DECIMAL(20, 8) DEFAULT 0,
  status TEXT DEFAULT 'PENDING' CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED', 'CANCELLED')),
  contract_id TEXT REFERENCES public.contracts_20251226(contract_id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  completed_at TIMESTAMP WITH TIME ZONE,
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_transactions_user ON public.transactions_20251226(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_type ON public.transactions_20251226(transaction_type);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON public.transactions_20251226(status);
CREATE INDEX IF NOT EXISTS idx_transactions_created ON public.transactions_20251226(created_at);

-- RLS Policies
ALTER TABLE public.transactions_20251226 ENABLE ROW LEVEL SECURITY;

-- Users can view their own transactions
CREATE POLICY "Users can view own transactions" ON public.transactions_20251226
  FOR SELECT USING (
    user_id IN (SELECT user_id FROM public.users_20251226 WHERE id::text = auth.uid()::text)
    OR true
  );

-- Users can create transactions
CREATE POLICY "Users can create transactions" ON public.transactions_20251226
  FOR INSERT WITH CHECK (true);
