import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Generate 6-digit user ID
function generateUserId(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Create or get user by wallet address
router.post('/connect', async (req, res) => {
  try {
    const { walletAddress } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ error: 'Wallet address required' });
    }

    // Check if user exists
    let user = await prisma.user.findUnique({
      where: { walletAddress }
    });

    // Create new user if doesn't exist
    if (!user) {
      const userId = generateUserId();
      user = await prisma.user.create({
        data: {
          userId,
          walletAddress,
          mainWalletBalance: 0,
          cryptoWalletBalance: 0,
          stockWalletBalance: 0,
          goldWalletBalance: 0
        }
      });
    }

    res.json(user);
  } catch (error) {
    console.error('Error connecting user:', error);
    res.status(500).json({ error: 'Failed to connect user' });
  }
});

// Get user by wallet address
router.get('/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;

    const user = await prisma.user.findUnique({
      where: { walletAddress },
      include: {
        contracts: {
          orderBy: { createdAt: 'desc' },
          take: 10
        },
        transactions: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Update user balances
router.put('/:userId/balance', async (req, res) => {
  try {
    const { userId } = req.params;
    const { mainWallet, cryptoWallet, stockWallet, goldWallet } = req.body;

    const user = await prisma.user.update({
      where: { userId },
      data: {
        mainWalletBalance: mainWallet,
        cryptoWalletBalance: cryptoWallet,
        stockWalletBalance: stockWallet,
        goldWalletBalance: goldWallet
      }
    });

    res.json(user);
  } catch (error) {
    console.error('Error updating balance:', error);
    res.status(500).json({ error: 'Failed to update balance' });
  }
});

export default router;
