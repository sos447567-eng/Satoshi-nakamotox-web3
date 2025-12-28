import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, X-Client-Info, apikey, Content-Type, X-Application-Name',
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    console.log('Fetching stock prices...');

    // Top 200 stocks (simulated data - replace with real API in production)
    const stockSymbols = [
      { symbol: 'AAPL', name: 'Apple Inc.' },
      { symbol: 'MSFT', name: 'Microsoft Corporation' },
      { symbol: 'GOOGL', name: 'Alphabet Inc.' },
      { symbol: 'AMZN', name: 'Amazon.com Inc.' },
      { symbol: 'NVDA', name: 'NVIDIA Corporation' },
      { symbol: 'META', name: 'Meta Platforms Inc.' },
      { symbol: 'TSLA', name: 'Tesla Inc.' },
      { symbol: 'BRK.B', name: 'Berkshire Hathaway Inc.' },
      { symbol: 'JPM', name: 'JPMorgan Chase & Co.' },
      { symbol: 'V', name: 'Visa Inc.' },
      { symbol: 'WMT', name: 'Walmart Inc.' },
      { symbol: 'MA', name: 'Mastercard Inc.' },
      { symbol: 'PG', name: 'Procter & Gamble Co.' },
      { symbol: 'JNJ', name: 'Johnson & Johnson' },
      { symbol: 'HD', name: 'The Home Depot Inc.' },
      { symbol: 'BAC', name: 'Bank of America Corp.' },
      { symbol: 'XOM', name: 'Exxon Mobil Corporation' },
      { symbol: 'CVX', name: 'Chevron Corporation' },
      { symbol: 'KO', name: 'The Coca-Cola Company' },
      { symbol: 'PEP', name: 'PepsiCo Inc.' },
    ];

    // Generate realistic stock prices (replace with real API)
    const updates = stockSymbols.map(stock => {
      const basePrice = Math.random() * 500 + 50; // $50-$550
      const change24h = (Math.random() - 0.5) * 20; // -$10 to +$10
      const changePercent = (change24h / basePrice) * 100;

      return {
        symbol: stock.symbol,
        name: stock.name,
        asset_type: 'STOCK',
        current_price: parseFloat(basePrice.toFixed(2)),
        price_change_24h: parseFloat(change24h.toFixed(2)),
        price_change_percentage_24h: parseFloat(changePercent.toFixed(2)),
        market_cap: parseFloat((basePrice * (Math.random() * 1000000000 + 100000000)).toFixed(2)),
        volume_24h: parseFloat((Math.random() * 100000000 + 10000000).toFixed(2)),
        high_24h: parseFloat((basePrice + Math.abs(change24h)).toFixed(2)),
        low_24h: parseFloat((basePrice - Math.abs(change24h)).toFixed(2)),
        last_updated: new Date().toISOString(),
        metadata: {
          exchange: 'NASDAQ',
          sector: 'Technology',
        },
      };
    });

    // Upsert to database
    const { data, error } = await supabase
      .from('market_data_20251226')
      .upsert(updates, { 
        onConflict: 'symbol,asset_type',
        ignoreDuplicates: false 
      });

    if (error) {
      console.error('Database error:', error);
      throw error;
    }

    console.log(`Updated ${updates.length} stock prices in database`);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Updated ${updates.length} stock prices`,
        timestamp: new Date().toISOString(),
        data: updates.slice(0, 10),
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );
  } catch (error) {
    console.error('Error:', error);
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});
