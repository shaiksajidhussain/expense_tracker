
export enum Category {
  FOOD = 'Food & Dining',
  RENT = 'Rent & Bills',
  TRAVEL = 'Travel & Commute',
  SHOPPING = 'Shopping',
  EMI = 'Loan EMIs',
  INVESTMENT = 'Investments',
  SUBSCRIPTIONS = 'Subscriptions',
  MISC = 'Miscellaneous'
}

export interface Transaction {
  id: string;
  date: string;
  amount: number;
  description: string;
  category: Category;
  source: 'HDFC Bank' | 'SBI' | 'Paytm' | 'Google Pay' | 'Manual';
}

export interface Asset {
  id: string;
  name: string;
  type: 'Stock' | 'Mutual Fund' | 'FD' | 'Crypto' | 'Gold';
  currentValue: number;
  investedValue: number;
  changePercent: number;
  broker?: string;
}

export interface AIInsight {
  title: string;
  description: string;
  impact: 'High' | 'Medium' | 'Low';
  actionLabel: string;
  category: 'Saving' | 'Investment' | 'Alert';
}

export interface AppState {
  transactions: Transaction[];
  assets: Asset[];
  netWorth: number;
  monthlySpend: number;
  portfolioReturn: number;
  budgetGoal: number;
}
