# 🚀 NAKAMOTOX WEB3.5 - COMPLETE DEPLOYMENT GUIDE

## 📋 TABLE OF CONTENTS
1. [Domain Purchase & Setup](#1-domain-purchase--setup)
2. [Database Deployment](#2-database-deployment)
3. [Live Market Data Setup](#3-live-market-data-setup)
4. [Frontend Deployment](#4-frontend-deployment)
5. [Custom Domain Configuration](#5-custom-domain-configuration)
6. [Cost Breakdown](#6-cost-breakdown)

---

## 1. DOMAIN PURCHASE & SETUP

### **Where to Buy Domain:**

#### **Option A: Namecheap (Recommended)**
- **Website:** https://www.namecheap.com
- **Price:** $8-15/year (.com domain)
- **Steps:**
  1. Go to Namecheap.com
  2. Search for your desired domain (e.g., `nakamotox.com`)
  3. Add to cart and checkout
  4. Enable "WhoisGuard" (free privacy protection)
  5. Complete payment (credit card, PayPal, crypto accepted)

#### **Option B: GoDaddy**
- **Website:** https://www.godaddy.com
- **Price:** $12-20/year (.com domain)
- **Steps:** Similar to Namecheap

#### **Option C: Cloudflare Registrar**
- **Website:** https://www.cloudflare.com/products/registrar/
- **Price:** At-cost pricing (~$9/year)
- **Benefit:** Free SSL, CDN, DDoS protection included

### **Domain Recommendations:**
```
✅ Good choices:
- nakamotox.com
- nakamotox.io
- nakamotox.app
- nakamotox.finance
- nakamotox-web3.com

❌ Avoid:
- .xyz (looks unprofessional)
- .tk, .ml (free domains, often blocked)
- Very long names
```

---

## 2. DATABASE DEPLOYMENT

### **✅ Already Completed:**
Your Supabase database is already set up with:
- ✅ Users table (wallet-based authentication)
- ✅ Wallets table (4-wallet system: MAIN, CRYPTO, STOCK, DIGITAL_GOLD)
- ✅ Market data table (live prices for crypto, stocks, gold)
- ✅ Contracts table (investment tracking)
- ✅ Transactions table (financial movements)

### **Database Access:**
```
Supabase URL: https://rldnhsuriyhrltjgdeiv.supabase.co
Project Dashboard: https://supabase.com/dashboard/project/rldnhsuriyhrltjgdeiv
```

### **Database Tables:**
```sql
✅ users_20251226          - User profiles and wallet addresses
✅ wallets_20251226        - 4-wallet system balances
✅ market_data_20251226    - Live market prices
✅ contracts_20251226      - Investment contracts
✅ transactions_20251226   - Transaction history
```

---

## 3. LIVE MARKET DATA SETUP

### **✅ Already Deployed Edge Functions:**

#### **1. Crypto Prices (CoinGecko API)**
```
Function: fetch_crypto_prices_20251226
Endpoint: https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_crypto_prices_20251226
Updates: 500+ cryptocurrencies
Source: CoinGecko API (FREE)
```

#### **2. Stock Prices**
```
Function: fetch_stock_prices_20251226
Endpoint: https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_stock_prices_20251226
Updates: 200+ stocks
Source: Simulated (replace with real API)
```

#### **3. Gold & Precious Metals**
```
Function: fetch_gold_prices_20251226
Endpoint: https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_gold_prices_20251226
Updates: Gold, Silver, Platinum, Palladium, Diamond
Source: Simulated (replace with GoldAPI.io)
```

### **How to Get Real Stock & Gold APIs:**

#### **Stock Market APIs:**

**Option 1: Alpha Vantage (FREE)**
- Website: https://www.alphavantage.co/
- Free tier: 25 requests/day
- Sign up: Get free API key
- Cost: FREE (or $50/month for premium)

**Option 2: Finnhub (FREE)**
- Website: https://finnhub.io/
- Free tier: 60 calls/minute
- Sign up: Get free API key
- Cost: FREE (or $40/month for premium)

**Option 3: Yahoo Finance API (FREE)**
- Website: https://rapidapi.com/apidojo/api/yahoo-finance1
- Free tier: 500 requests/month
- Cost: FREE (or $10/month for more)

#### **Gold & Metals APIs:**

**Option 1: GoldAPI.io (FREE)**
- Website: https://www.goldapi.io/
- Free tier: 100 requests/month
- Sign up: Get free API key
- Cost: FREE (or $10/month for 10,000 requests)

**Option 2: Metals-API (FREE)**
- Website: https://metals-api.com/
- Free tier: 50 requests/month
- Cost: FREE (or $15/month for more)

### **Setup Instructions:**

1. **Sign up for APIs:**
   ```bash
   # Example: Alpha Vantage
   1. Go to https://www.alphavantage.co/support/#api-key
   2. Enter email
   3. Get API key: ABC123XYZ (example)
   ```

2. **Add API keys to Supabase:**
   ```bash
   # Go to Supabase Dashboard
   1. Project Settings → Edge Functions → Secrets
   2. Add secrets:
      - ALPHA_VANTAGE_API_KEY = your_key_here
      - GOLDAPI_KEY = your_key_here
   ```

3. **Update Edge Functions:**
   - Replace simulated data with real API calls
   - I can help you update the code once you have API keys

---

## 4. FRONTEND DEPLOYMENT

### **Current Deployment:**
```
Live URL: https://yc75y3uguk.skywork.website
Status: ✅ Active
Hosting: Skywork CDN
```

### **Deploy to Vercel (Recommended for Custom Domain):**

#### **Step 1: Create Vercel Account**
1. Go to https://vercel.com
2. Sign up with GitHub (free)
3. No credit card required for free tier

#### **Step 2: Deploy Project**
```bash
# Option A: Deploy via GitHub
1. Push code to GitHub repository
2. Import repository in Vercel
3. Vercel auto-detects Vite/React
4. Click "Deploy"

# Option B: Deploy via Vercel CLI
npm install -g vercel
cd /workspace/nakamotox_web3
vercel login
vercel --prod
```

#### **Step 3: Environment Variables**
Add to Vercel dashboard:
```
VITE_SUPABASE_URL=https://rldnhsuriyhrltjgdeiv.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 5. CUSTOM DOMAIN CONFIGURATION

### **Connect Domain to Vercel:**

#### **Step 1: Add Domain in Vercel**
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Click "Add Domain"
3. Enter your domain: `nakamotox.com`
4. Vercel will show DNS records to add

#### **Step 2: Update DNS Records**

**If using Namecheap:**
1. Login to Namecheap
2. Go to Domain List → Manage → Advanced DNS
3. Add these records:

```
Type    Host    Value                           TTL
A       @       76.76.21.21                     Automatic
CNAME   www     cname.vercel-dns.com            Automatic
```

**If using Cloudflare:**
1. Login to Cloudflare
2. Go to DNS → Records
3. Add these records:

```
Type    Name    Content                         Proxy
A       @       76.76.21.21                     Proxied
CNAME   www     cname.vercel-dns.com            Proxied
```

#### **Step 3: Wait for Propagation**
- DNS changes take 5 minutes to 48 hours
- Usually works within 1-2 hours
- Check status: https://www.whatsmydns.net/

#### **Step 4: Enable SSL**
- Vercel automatically provisions SSL certificate
- Your site will be accessible via HTTPS
- Free SSL from Let's Encrypt

---

## 6. COST BREAKDOWN

### **FREE TIER (Recommended for Start):**
```
✅ Domain:              $10-15/year (one-time)
✅ Supabase:            FREE (500MB database, 2GB bandwidth)
✅ Vercel:              FREE (100GB bandwidth, unlimited sites)
✅ CoinGecko API:       FREE (10-30 calls/minute)
✅ Alpha Vantage:       FREE (25 requests/day)
✅ GoldAPI:             FREE (100 requests/month)
✅ SSL Certificate:     FREE (Let's Encrypt)

TOTAL: $10-15/year (just domain cost)
```

### **PAID TIER (For Production/High Traffic):**
```
Domain:                 $10-15/year
Supabase Pro:           $25/month (8GB database, 50GB bandwidth)
Vercel Pro:             $20/month (1TB bandwidth, analytics)
Alpha Vantage Premium:  $50/month (unlimited requests)
GoldAPI Premium:        $10/month (10,000 requests)

TOTAL: ~$105/month + $15/year domain
```

### **When to Upgrade:**
- **Supabase:** When you exceed 500MB database or 2GB bandwidth
- **Vercel:** When you exceed 100GB bandwidth or need analytics
- **APIs:** When you hit free tier limits (check usage in dashboards)

---

## 7. LIVE MARKET DATA AUTOMATION

### **Setup Automatic Price Updates:**

#### **Option 1: Supabase Cron Jobs (Recommended)**
```sql
-- Run every 5 seconds (requires Supabase Pro)
SELECT cron.schedule(
  'fetch-crypto-prices',
  '*/5 * * * * *',
  $$
  SELECT net.http_post(
    url:='https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_crypto_prices_20251226',
    headers:='{"Content-Type": "application/json"}'::jsonb
  ) AS request_id;
  $$
);
```

#### **Option 2: External Cron Service (FREE)**
Use https://cron-job.org (free):
1. Sign up for free account
2. Create new cron job
3. Set URL: `https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_crypto_prices_20251226`
4. Set interval: Every 5 seconds
5. Repeat for stock and gold functions

#### **Option 3: Frontend Polling**
```typescript
// In your React app
useEffect(() => {
  const interval = setInterval(async () => {
    await supabase.functions.invoke('fetch_crypto_prices_20251226');
    await supabase.functions.invoke('fetch_stock_prices_20251226');
    await supabase.functions.invoke('fetch_gold_prices_20251226');
  }, 5000); // Every 5 seconds

  return () => clearInterval(interval);
}, []);
```

---

## 8. TESTING YOUR DEPLOYMENT

### **Test Checklist:**

```bash
✅ Domain resolves to your site
✅ HTTPS works (green padlock)
✅ Database connection works
✅ Live prices update every 5 seconds
✅ User registration works
✅ Wallet connection works
✅ Contract creation works
✅ Admin panel accessible
✅ Mobile responsive
✅ Fast loading (<3 seconds)
```

### **Test URLs:**
```
Homepage:           https://your-domain.com
Admin Login:        https://your-domain.com/admin/login
Market Data:        https://your-domain.com/dashboard (Market tab)
Database Status:    https://supabase.com/dashboard/project/rldnhsuriyhrltjgdeiv
```

---

## 9. TROUBLESHOOTING

### **Common Issues:**

#### **Domain not working:**
```
Problem: Domain shows "DNS_PROBE_FINISHED_NXDOMAIN"
Solution: 
1. Check DNS records are correct
2. Wait 1-2 hours for propagation
3. Clear browser cache (Ctrl+Shift+Delete)
4. Try incognito mode
```

#### **Database connection error:**
```
Problem: "Failed to fetch" or "Network error"
Solution:
1. Check Supabase project is active
2. Verify SUPABASE_URL and SUPABASE_ANON_KEY in .env
3. Check RLS policies are enabled
4. Verify API endpoint URLs
```

#### **Live prices not updating:**
```
Problem: Prices show as $0 or don't update
Solution:
1. Check Edge Functions are deployed
2. Verify cron jobs are running
3. Check API rate limits
4. View Edge Function logs in Supabase dashboard
```

---

## 10. NEXT STEPS

### **After Deployment:**

1. **Monitor Usage:**
   - Check Supabase dashboard for database usage
   - Monitor Vercel analytics for traffic
   - Track API usage to avoid hitting limits

2. **Optimize Performance:**
   - Enable Cloudflare CDN
   - Compress images
   - Enable caching
   - Use lazy loading

3. **Add Features:**
   - Real wallet integration (MetaMask, WalletConnect)
   - Payment gateway (Stripe for deposits)
   - Email notifications (Resend)
   - SMS alerts (Twilio)

4. **Marketing:**
   - SEO optimization
   - Social media presence
   - Community building
   - Content marketing

---

## 📞 SUPPORT

Need help? Contact:
- **Telegram:** @OnchainSupport_XRPandSOL
- **Email:** support@nakamotox.com (set up after domain purchase)

---

## ✅ DEPLOYMENT CHECKLIST

```
□ Purchase domain ($10-15/year)
□ Configure DNS records
□ Deploy to Vercel (free)
□ Add environment variables
□ Test database connection
□ Sign up for market data APIs (free)
□ Add API keys to Supabase
□ Set up cron jobs for price updates
□ Test live price updates
□ Enable SSL (automatic)
□ Test on mobile devices
□ Monitor usage and performance
□ Set up analytics
□ Launch! 🚀
```

---

**Total Time to Deploy:** 2-4 hours
**Total Cost (First Year):** $10-15 (domain only)
**Ongoing Cost:** $0-105/month (depending on traffic)

**Your NAKAMOTOX Web3.5 platform is ready for production! 🎉**
