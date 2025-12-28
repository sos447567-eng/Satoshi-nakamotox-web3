// User ID Generation System - ONE WALLET = ONE ID
import { createHash } from 'crypto';

export function generateUserId(walletAddress: string): string {
  // Create hash from wallet address
  const hash = createHash('sha256').update(walletAddress.toLowerCase()).digest('hex');
  
  // Take first 6 characters and convert to number
  const hexPart = hash.substring(0, 6);
  const decimal = parseInt(hexPart, 16);
  
  // Ensure 6-digit number (000001 to 999999)
  const sixDigitId = ((decimal % 999999) + 1).toString().padStart(6, '0');
  
  return sixDigitId;
}

export function generateTradeId(): string {
  // Generate 24-digit trade ID
  const timestamp = Date.now().toString();
  const random = Math.floor(Math.random() * 1000000000000).toString().padStart(12, '0');
  return (timestamp + random).substring(0, 24);
}

export function generateHID(): string {
  // Generate 10-digit HID
  return Math.floor(Math.random() * 10000000000).toString().padStart(10, '0');
}
