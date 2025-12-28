import express from 'express';
import { PrismaClient } from '@prisma/client';

const router = express.Router();
const prisma = new PrismaClient();

// Admin login
router.post('/login', async (req, res) => {
  try {
    const { password1, password2 } = req.body;

    const ADMIN_PASSWORD_1 = process.env.ADMIN_PASSWORD_1 || 'satoshi2008';
    const ADMIN_PASSWORD_2 = process.env.ADMIN_PASSWORD_2 || 'wy8times1@gmail.com';

    if (password1 === ADMIN_PASSWORD_1 && password2 === ADMIN_PASSWORD_2) {
      res.json({ success: true, message: 'Admin login successful' });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Error in admin login:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Get admin stats
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const pendingContracts = await prisma.contract.count({
      where: { status: 'WAITING' }
    });
    const pendingTransactions = await prisma.transaction.count({
      where: { status: 'PENDING' }
    });

    // Calculate total balances
    const users = await prisma.user.findMany();
    const totalInCirculation = users.reduce((sum, user) => {
      return sum + 
        user.mainWalletBalance.toNumber() +
        user.cryptoWalletBalance.toNumber() +
        user.stockWalletBalance.toNumber() +
        user.goldWalletBalance.toNumber();
    }, 0);

    const adminVault = 99999999999 - totalInCirculation;

    res.json({
      totalUsers,
      pendingContracts,
      pendingTransactions,
      adminVault,
      inCirculation: totalInCirculation
    });
  } catch (error) {
    console.error('Error fetching admin stats:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

// Update user credit score
router.put('/users/:userId/credit-score', async (req, res) => {
  try {
    const { userId } = req.params;
    const { creditScore } = req.body;

    const user = await prisma.user.update({
      where: { userId },
      data: { creditScore: parseInt(creditScore) }
    });

    res.json(user);
  } catch (error) {
    console.error('Error updating credit score:', error);
    res.status(500).json({ error: 'Failed to update credit score' });
  }
});

// Update user security score
router.put('/users/:userId/security-score', async (req, res) => {
  try {
    const { userId } = req.params;
    const { securityScore } = req.body;

    const user = await prisma.user.update({
      where: { userId },
      data: { securityScore: parseInt(securityScore) }
    });

    res.json(user);
  } catch (error) {
    console.error('Error updating security score:', error);
    res.status(500).json({ error: 'Failed to update security score' });
  }
});

export default router;
