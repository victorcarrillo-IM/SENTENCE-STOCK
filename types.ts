export interface Team {
  id: number;
  name: string;
  balance: number;
}

export enum StockType {
  GOOD = 'GOOD',
  BAD = 'BAD',
}

export interface Stock {
  id: number;
  sentence: string;
  type: StockType;
  explanation: string;
  correction?: string;
}

export type GamePhase = 'SETUP' | 'PLAYING' | 'SUMMARY';