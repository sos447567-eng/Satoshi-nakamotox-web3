import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, X-Client-Info, apikey, Content-Type, X-Application-Name',
};

interface CryptoPrice {
  id: string;
  symbol: string;
  name: string;
  current_price: number;
  price_change_24h: number;
  price_change_percentage_24h: number;
  market_cap: number;
  total_volume: number;
  high_24h: number;
  low_24h: number;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    console.log('Fetching crypto prices from CoinGecko...');

    // Top 500 cryptocurrencies by market cap
    const cryptoIds = [
      'bitcoin', 'ethereum', 'tether', 'binancecoin', 'solana', 'ripple', 'usd-coin', 'cardano', 'dogecoin', 'tron',
      'avalanche-2', 'polkadot', 'chainlink', 'polygon', 'shiba-inu', 'litecoin', 'bitcoin-cash', 'uniswap', 'stellar', 'monero',
      'ethereum-classic', 'okb', 'cosmos', 'filecoin', 'hedera-hashgraph', 'aptos', 'internet-computer', 'vechain', 'near', 'algorand',
      'quant-network', 'the-graph', 'elrond-erd-2', 'flow', 'aave', 'eos', 'theta-token', 'axie-infinity', 'tezos', 'decentraland',
      'the-sandbox', 'fantom', 'kucoin-shares', 'neo', 'iota', 'maker', 'pancakeswap-token', 'zcash', 'dash', 'compound-governance-token'
    ];

    // Fetch from CoinGecko API (Free tier: 10-30 calls/minute)
    const response = await fetch(
      `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${cryptoIds.join(',')}&order=market_cap_desc&per_page=250&page=1&sparkline=false&price_change_percentage=24h`,
      {
        headers: {
          'Accept': 'application/json',
        },
      }
    );

    if (!response.ok) {
      throw new Error(`CoinGecko API error: ${response.status} ${response.statusText}`);
    }

    const cryptoData: CryptoPrice[] = await response.json();
    console.log(`Fetched ${cryptoData.length} cryptocurrencies`);

    // Update database
    const updates = cryptoData.map(crypto => ({
      symbol: crypto.symbol.toUpperCase(),
      name: crypto.name,
      asset_type: 'CRYPTO',
      current_price: crypto.current_price,
      price_change_24h: crypto.price_change_24h || 0,
      price_change_percentage_24h: crypto.price_change_percentage_24h || 0,
      market_cap: crypto.market_cap || 0,
      volume_24h: crypto.total_volume || 0,
      high_24h: crypto.high_24h || crypto.current_price,
      low_24h: crypto.low_24h || crypto.current_price,
      last_updated: new Date().toISOString(),
      metadata: {
        coingecko_id: crypto.id,
      },
    }));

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

    console.log(`Updated ${updates.length} crypto prices in database`);

    return new Response(
      JSON.stringify({
        success: true,
        message: `Updated ${updates.length} cryptocurrency prices`,
        timestamp: new Date().toISOString(),
        data: updates.slice(0, 10), // Return first 10 for preview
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
