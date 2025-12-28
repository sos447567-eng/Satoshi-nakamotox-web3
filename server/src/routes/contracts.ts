import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Generate contract ID
function generateContractId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'CT-';
  for (let i = 0; i < 24; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
    if ([4, 9, 14, 19].includes(i)) id += '-';
  }
  return id;
}

// Generate trade ID
function generateTradeId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let id = 'TR-' + Date.now() + '-';
  for (let i = 0; i < 16; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
    if ([4, 9].includes(i)) id += '-';
  }
  return id;
}

// Create new contract
router.post('/', async (req, res) => {
  try {
    const { userId, type, asset, direction, amount, duration } = req.body;

    const contract = await prisma.contract.create({
      data: {
        contractId: generateContractId(),
        tradeId: generateTradeId(),
        userId,
        type,
        asset,
        direction,
        amount: parseFloat(amount),
        duration,
        status: 'WAITING'
      }
    });

    res.json(contract);
  } catch (error) {
    console.error('Error creating contract:', error);
    res.status(500).json({ error: 'Failed to create contract' });
  }
});

// Get all contracts for a user
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const contracts = await prisma.contract.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json(contracts);
  } catch (error) {
    console.error('Error fetching contracts:', error);
    res.status(500).json({ error: 'Failed to fetch contracts' });
  }
});

// Get all pending contracts (for admin)
router.get('/pending', async (req, res) => {
  try {
    const contracts = await prisma.contract.findMany({
      where: { status: 'WAITING' },
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            userId: true,
            walletAddress: true
          }
        }
      }
    });

    res.json(contracts);
  } catch (error) {
    console.error('Error fetching pending contracts:', error);
    res.status(500).json({ error: 'Failed to fetch pending contracts' });
  }
});

// Update contract decision (admin)
router.put('/:contractId/decide', async (req, res) => {
  try {
    const { contractId } = req.params;
    const { status, profitLoss, gasFee } = req.body;

    const contract = await prisma.contract.update({
      where: { contractId },
      data: {
        status,
        profitLoss: parseFloat(profitLoss || 0),
        gasFee: parseFloat(gasFee || 0),
        decidedAt: new Date()
      }
    });

    // Update user balance based on decision
    if (status === 'WIN') {
      const user = await prisma.user.findUnique({
        where: { userId: contract.userId }
      });

      if (user) {
        const profit = parseFloat(profitLoss || 0);
        await prisma.user.update({
          where: { userId: contract.userId },
          data: {
            mainWalletBalance: user.mainWalletBalance.toNumber() + profit
          }
        });
      }
    }

    res.json(contract);
  } catch (error) {
    console.error('Error updating contract:', error);
    res.status(500).json({ error: 'Failed to update contract' });
  }
});

export default router;
