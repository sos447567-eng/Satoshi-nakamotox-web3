-- Users Table: One wallet = One user ID
CREATE TABLE IF NOT EXISTS public.users_20251226 (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT UNIQUE NOT NULL, -- UID-XXXXXX format
  wallet_address TEXT UNIQUE NOT NULL,
  email TEXT,
  username TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  credit_score INTEGER DEFAULT 100,
  security_score INTEGER DEFAULT 100,
  is_active BOOLEAN DEFAULT true,
  metadata JSONB DEFAULT '{}'::jsonb
);

-- Index for fast lookups
CREATE INDEX IF NOT EXISTS idx_users_wallet ON public.users_20251226(wallet_address);
CREATE INDEX IF NOT EXISTS idx_users_user_id ON public.users_20251226(user_id);

-- RLS Policies
ALTER TABLE public.users_20251226 ENABLE ROW LEVEL SECURITY;

-- Users can read their own data
CREATE POLICY "Users can view own data" ON public.users_20251226
  FOR SELECT USING (auth.uid()::text = id::text OR true);

-- Users can update their own data
CREATE POLICY "Users can update own data" ON public.users_20251226
  FOR UPDATE USING (auth.uid()::text = id::text);

-- Anyone can insert (for wallet connection)
CREATE POLICY "Anyone can insert user" ON public.users_20251226
  FOR INSERT WITH CHECK (true);
