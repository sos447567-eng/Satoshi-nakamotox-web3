import express from 'express';
import cors from 'cors';
import { createServer } from 'http';
import { Server } from 'socket.io';
import dotenv from 'dotenv';
import userRoutes from './routes/users';
import contractRoutes from './routes/contracts';
import transactionRoutes from './routes/transactions';
import marketRoutes from './routes/market';
import adminRoutes from './routes/admin';
import { startMarketDataUpdates } from './services/marketData';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || '*',
    methods: ['GET', 'POST']
  }
});

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', userRoutes);
app.use('/api/contracts', contractRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/market', marketRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'NAKAMOTOX Backend Server Running' });
});

// WebSocket connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  
  socket.on('disconnect', () => {
    console.log('Client disconnected:', socket.id);
  });
});

// Start market data updates
startMarketDataUpdates(io);

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`🚀 NAKAMOTOX Backend Server running on port ${PORT}`);
  console.log(`📊 Live market data updates enabled`);
  console.log(`🔌 WebSocket server ready`);
});

export { io };
