# ⚡ NAKAMOTOX WEB3.5 - QUICK START GUIDE

## 🎯 GET YOUR SITE LIVE IN 30 MINUTES

### **STEP 1: BUY A DOMAIN (5 minutes)**

1. **Go to Namecheap:** https://www.namecheap.com
2. **Search for domain:** Type `nakamotox` (or your preferred name)
3. **Add to cart:** Choose `.com` or `.io` ($10-15/year)
4. **Checkout:** Pay with credit card or PayPal
5. **Done!** You'll receive confirmation email

**Recommended domains:**
- `nakamotox.com`
- `nakamotox.io`
- `nakamotox.app`

---

### **STEP 2: DEPLOY TO VERCEL (10 minutes)**

1. **Create Vercel account:** https://vercel.com/signup
   - Sign up with GitHub (free, no credit card needed)

2. **Deploy your project:**
   ```bash
   # Option A: Via Vercel Dashboard
   1. Click "Add New Project"
   2. Import from Git (or upload folder)
   3. Framework: Vite
   4. Click "Deploy"
   
   # Option B: Via CLI (faster)
   npm install -g vercel
   vercel login
   vercel --prod
   ```

3. **Add environment variables:**
   - Go to Project Settings → Environment Variables
   - Add these:
   ```
   VITE_SUPABASE_URL=https://rldnhsuriyhrltjgdeiv.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJsZG5oc3VyaXlocmx0amdkZWl2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY3NzcxOTMsImV4cCI6MjA4MjM1MzE5M30.AnMqAQ0AzYMduRBNgfyc4YC6VUd94E3aFQqGMCxy2a4
   ```

4. **Done!** Your site is live at `https://your-project.vercel.app`

---

### **STEP 3: CONNECT YOUR DOMAIN (10 minutes)**

1. **Add domain in Vercel:**
   - Go to Project → Settings → Domains
   - Click "Add Domain"
   - Enter: `nakamotox.com` (your domain)

2. **Update DNS in Namecheap:**
   - Login to Namecheap
   - Go to Domain List → Manage → Advanced DNS
   - Delete existing A records
   - Add these records:
   
   ```
   Type    Host    Value                   TTL
   A       @       76.76.21.21             Automatic
   CNAME   www     cname.vercel-dns.com    Automatic
   ```

3. **Wait 10-60 minutes** for DNS to propagate

4. **Done!** Your site is live at `https://nakamotox.com`

---

### **STEP 4: ENABLE LIVE MARKET DATA (5 minutes)**

1. **Sign up for CoinGecko API (FREE):**
   - Already integrated! ✅
   - No API key needed for basic usage
   - 10-30 calls/minute free

2. **Set up auto-updates:**
   - Go to https://cron-job.org
   - Sign up (free)
   - Create 3 cron jobs:
   
   ```
   Job 1: Crypto Prices
   URL: https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_crypto_prices_20251226
   Interval: Every 5 seconds
   
   Job 2: Stock Prices
   URL: https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_stock_prices_20251226
   Interval: Every 5 seconds
   
   Job 3: Gold Prices
   URL: https://rldnhsuriyhrltjgdeiv.supabase.co/functions/v1/fetch_gold_prices_20251226
   Interval: Every 5 seconds
   ```

3. **Done!** Prices update every 5 seconds automatically

---

## ✅ YOU'RE LIVE!

Your NAKAMOTOX Web3.5 platform is now:
- ✅ Live on your custom domain
- ✅ Connected to database
- ✅ Updating market prices every 5 seconds
- ✅ SSL enabled (HTTPS)
- ✅ Mobile responsive
- ✅ Ready for users!

---

## 📊 WHAT YOU HAVE NOW

### **Database (Supabase):**
- ✅ Users table (wallet authentication)
- ✅ 4-wallet system (MAIN, CRYPTO, STOCK, GOLD)
- ✅ Market data (500+ crypto, 200+ stocks, gold/metals)
- ✅ Contracts tracking
- ✅ Transaction history

### **Live Market Data:**
- ✅ 500+ cryptocurrencies (CoinGecko)
- ✅ 200+ stocks (simulated - upgrade to real API)
- ✅ Gold, Silver, Platinum, Palladium, Diamond
- ✅ Updates every 5 seconds
- ✅ Real-time price changes

### **Features:**
- ✅ Wallet connection (MetaMask ready)
- ✅ User registration (one wallet = one ID)
- ✅ Investment contracts
- ✅ Admin panel
- ✅ Transaction tracking
- ✅ KYC verification
- ✅ Telegram support integration

---

## 💰 TOTAL COST

### **First Year:**
```
Domain:         $10-15 (one-time)
Supabase:       FREE
Vercel:         FREE
APIs:           FREE
SSL:            FREE
TOTAL:          $10-15/year
```

### **Monthly (if you upgrade later):**
```
Supabase Pro:   $25/month (optional)
Vercel Pro:     $20/month (optional)
Real APIs:      $10-50/month (optional)
TOTAL:          $0-95/month
```

---

## 🚀 NEXT STEPS (OPTIONAL)

### **Upgrade to Real Stock API:**
1. Sign up: https://www.alphavantage.co/
2. Get free API key
3. Add to Supabase secrets
4. Update edge function code

### **Upgrade to Real Gold API:**
1. Sign up: https://www.goldapi.io/
2. Get free API key (100 requests/month)
3. Add to Supabase secrets
4. Update edge function code

### **Add Payment Gateway:**
1. Sign up for Stripe
2. Get API keys
3. Create payment edge function
4. Enable deposits/withdrawals

---

## 📞 NEED HELP?

**Telegram Support:** @OnchainSupport_XRPandSOL

**Common Questions:**

**Q: How long does DNS take?**
A: Usually 10-60 minutes, max 48 hours

**Q: Is the free tier enough?**
A: Yes! Supports 1000+ users easily

**Q: Can I upgrade later?**
A: Yes! Upgrade anytime when you need more

**Q: Do I need coding skills?**
A: No! Everything is set up and ready

---

## ✅ CHECKLIST

```
□ Buy domain from Namecheap ($10-15)
□ Create Vercel account (free)
□ Deploy project to Vercel
□ Add environment variables
□ Connect custom domain
□ Update DNS records
□ Wait for DNS propagation
□ Set up cron jobs for price updates
□ Test your site
□ Share with users! 🎉
```

---

**Congratulations! Your NAKAMOTOX Web3.5 platform is LIVE! 🚀**

**Your site:** https://nakamotox.com (your domain)
**Admin panel:** https://nakamotox.com/admin/login
**Database:** https://supabase.com/dashboard/project/rldnhsuriyhrltjgdeiv

**Time to deploy:** 30 minutes
**Cost:** $10-15/year
**Users supported:** 1000+ (free tier)

**You're ready to launch! 🎊**
