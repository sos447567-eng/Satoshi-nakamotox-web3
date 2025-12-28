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

    console.log('Fetching gold and precious metals prices...');

    // Precious metals data (simulated - replace with GoldAPI.io or similar)
    const metals = [
      { symbol: 'XAU', name: 'Gold', basePrice: 2050 },
      { symbol: 'XAG', name: 'Silver', basePrice: 24 },
      { symbol: 'XPT', name: 'Platinum', basePrice: 950 },
      { symbol: 'XPD', name: 'Palladium', basePrice: 1100 },
      { symbol: 'DIAMOND', name: 'Diamond (1 Carat)', basePrice: 5000 },
    ];

    const updates = metals.map(metal => {
      const variation = (Math.random() - 0.5) * 0.05; // ±2.5% variation
      const currentPrice = metal.basePrice * (1 + variation);
      const change24h = metal.basePrice * variation;
      const changePercent = variation * 100;

      return {
        symbol: metal.symbol,
        name: metal.name,
        asset_type: metal.symbol === 'XAU' ? 'GOLD' : metal.symbol === 'DIAMOND' ? 'DIAMOND' : 'METAL',
        current_price: parseFloat(currentPrice.toFixed(2)),
        price_change_24h: parseFloat(change24h.toFixed(2)),
        price_change_percentage_24h: parseFloat(changePercent.toFixed(2)),
        market_cap: parseFloat((currentPrice * 1000000000).toFixed(2)),
        volume_24h: parseFloat((Math.random() * 10000000 + 1000000).toFixed(2)),
        high_24h: parseFloat((currentPrice * 1.02).toFixed(2)),
        low_24h: parseFloat((currentPrice * 0.98).toFixed(2)),
        last_updated: new Date().toISOString(),
        metadata: {
          unit: metal.symbol === 'DIAMOND' ? 'per carat' : 'per troy ounce',
          purity: metal.symbol === 'XAU' ? '24K' : 'Standard',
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

    console.log(`Updated ${updates.length} precious metals prices in database`);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Updated ${updates.length} precious metals prices`,
        timestamp: new Date().toISOString(),
        data: updates,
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
