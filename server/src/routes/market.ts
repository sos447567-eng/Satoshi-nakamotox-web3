import express from 'express';
import { getMarketData } from '../services/marketData';

const router = express.Router();

// Get all market data
router.get('/', async (req, res) => {
  try {
    const data = await getMarketData();
    res.json(data);
  } catch (error) {
    console.error('Error fetching market data:', error);
    res.status(500).json({ error: 'Failed to fetch market data' });
  }
});

// Get specific symbol
router.get('/:symbol', async (req, res) => {
  try {
    const { symbol } = req.params;
    const data = await getMarketData(symbol.toUpperCase());
    
    if (!data) {
      return res.status(404).json({ error: 'Symbol not found' });
    }
    
    res.json(data);
  } catch (error) {
    console.error('Error fetching market data:', error);
    res.status(500).json({ error: 'Failed to fetch market data' });
  }
});

export default router;
