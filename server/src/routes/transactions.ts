import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Create transaction
router.post('/', async (req, res) => {
  try {
    const { userId, type, fromWallet, toWallet, amount, coin } = req.body;

    const transaction = await prisma.transaction.create({
      data: {
        userId,
        type,
        fromWallet,
        toWallet,
        amount: parseFloat(amount),
        coin,
        status: 'PENDING'
      }
    });

    res.json(transaction);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

// Get user transactions
router.get('/user/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const transactions = await prisma.transaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' }
    });

    res.json(transactions);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Get pending transactions (admin)
router.get('/pending', async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { status: 'PENDING' },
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

    res.json(transactions);
  } catch (error) {
    console.error('Error fetching pending transactions:', error);
    res.status(500).json({ error: 'Failed to fetch pending transactions' });
  }
});

// Approve/reject transaction (admin)
router.put('/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const transaction = await prisma.transaction.update({
      where: { id: parseInt(id) },
      data: { status }
    });

    res.json(transaction);
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ error: 'Failed to update transaction' });
  }
});

export default router;
