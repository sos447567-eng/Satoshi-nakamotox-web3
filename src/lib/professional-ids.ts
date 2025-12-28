// Professional ID Generation System for NAKAMOTOX WEB 3.5

export class ProfessionalIdGenerator {
  // Generate 24-character Contract ID: CT-XXXXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXX
  static generateContractId(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random1 = Math.random().toString(36).substr(2, 4).toUpperCase();
    const random2 = Math.random().toString(36).substr(2, 4).toUpperCase();
    const random3 = Math.random().toString(36).substr(2, 4).toUpperCase();
    const random4 = Math.random().toString(36).substr(2, 10).toUpperCase();
    return `CT-${timestamp}-${random1}-${random2}-${random3}-${random4}`;
  }

  // Generate 28-character Trade ID: TR-XXXXXX-XXXX-XXXX-XXXX-XXXXXXXXXXXXXX
  static generateTradeId(userId: string): string {
    const userPart = userId.padStart(6, '0');
    const timestamp = Date.now().toString(36).substr(-4).toUpperCase();
    const random1 = Math.random().toString(36).substr(2, 4).toUpperCase();
    const random2 = Math.random().toString(36).substr(2, 4).toUpperCase();
    const random3 = Math.random().toString(36).substr(2, 14).toUpperCase();
    return `TR-${userPart}-${timestamp}-${random1}-${random2}-${random3}`;
  }

  // Generate 12-character Request ID: REQ-XXXXXX-XXXX
  static generateRequestId(): string {
    const timestamp = Date.now().toString(36).substr(-6).toUpperCase();
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `REQ-${timestamp}-${random}`;
  }

  // Generate 16-character Session ID: SESS-XXXXXX-XXXX-XXXX
  static generateSessionId(userId: string): string {
    const userPart = userId.substr(-6).padStart(6, '0');
    const timestamp = Date.now().toString(36).substr(-4).toUpperCase();
    const random = Math.random().toString(36).substr(2, 4).toUpperCase();
    return `SESS-${userPart}-${timestamp}-${random}`;
  }

  // Generate 10-character HID: HID-XXXXXX
  static generateHID(): string {
    const random = Math.random().toString(36).substr(2, 6).toUpperCase();
    return `HID-${random}`;
  }

  // Generate all IDs for a new contract
  static generateAllIds(userId: string) {
    return {
      contractId: this.generateContractId(),
      tradeId: this.generateTradeId(userId),
      requestId: this.generateRequestId(),
      sessionId: this.generateSessionId(userId),
      hid: this.generateHID(),
      timestamp: new Date().toISOString(),
    };
  }
}

// Contract Status Types
export type ContractStatus = 
  | 'WAITING_FOR_ADMIN'
  | 'ADMIN_APPROVED'
  | 'ADMIN_REJECTED'
  | 'COMPLETED_WIN'
  | 'COMPLETED_LOSS'
  | 'COMPLETED_DRAW'
  | 'PROCESSING'
  | 'CANCELLED';

// Contract Outcome Types
export type ContractOutcome = 'win' | 'loss' | 'draw';

// Wallet Types
export type WalletType = 'main' | 'crypto' | 'stock' | 'gold';

// Investment Types
export type InvestmentType = 
  | 'crypto_trading'
  | 'crypto_mining'
  | 'crypto_holding'
  | 'stock_buying'
  | 'stock_options'
  | 'stock_etf'
  | 'gold_spot'
  | 'gold_futures'
  | 'silver_spot'
  | 'platinum_spot'
  | 'diamond_investment';

// Contract Interface
export interface Contract {
  // Professional IDs
  contractId: string;
  tradeId: string;
  requestId: string;
  sessionId: string;
  hid: string;
  
  // User Info
  userId: string;
  walletAddress: string;
  
  // Contract Details
  investmentType: InvestmentType;
  asset: string; // BTC, AAPL, XAU, etc.
  amount: number;
  direction?: 'up' | 'down';
  duration?: string;
  
  // Status
  status: ContractStatus;
  
  // Admin Decision
  adminDecision: ContractOutcome | null;
  profitLoss: number;
  gasFee: number;
  
  // Timestamps
  createdAt: Date;
  openTime: Date | null;
  closeTime: Date | null;
  decidedAt: Date | null;
  
  // Additional Data
  metadata?: Record<string, any>;
}

// Create a new contract
export function createContract(
  userId: string,
  walletAddress: string,
  investmentType: InvestmentType,
  asset: string,
  amount: number,
  options?: {
    direction?: 'up' | 'down';
    duration?: string;
    metadata?: Record<string, any>;
  }
): Contract {
  const ids = ProfessionalIdGenerator.generateAllIds(userId);
  
  return {
    ...ids,
    userId,
    walletAddress,
    investmentType,
    asset,
    amount,
    direction: options?.direction,
    duration: options?.duration,
    status: 'WAITING_FOR_ADMIN',
    adminDecision: null,
    profitLoss: 0,
    gasFee: 0,
    createdAt: new Date(),
    openTime: null,
    closeTime: null,
    decidedAt: null,
    metadata: options?.metadata,
  };
}
