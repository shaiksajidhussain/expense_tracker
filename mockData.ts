
import { Transaction, Asset, Category } from './types';

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: '1', date: '2023-11-20', amount: 450, description: 'Zomato - Burger King', category: Category.FOOD, source: 'Paytm' },
  { id: '2', date: '2023-11-19', amount: 12000, description: 'Society Maintenance', category: Category.RENT, source: 'HDFC Bank' },
  { id: '3', date: '2023-11-18', amount: 800, description: 'Uber Trip', category: Category.TRAVEL, source: 'Google Pay' },
  { id: '4', date: '2023-11-15', amount: 2500, description: 'Amazon.in - Electronics', category: Category.SHOPPING, source: 'SBI' },
  { id: '5', date: '2023-11-14', amount: 15000, description: 'HDFC Personal Loan EMI', category: Category.EMI, source: 'HDFC Bank' },
  { id: '6', date: '2023-11-12', amount: 5000, description: 'SIP - Quant Small Cap Fund', category: Category.INVESTMENT, source: 'HDFC Bank' },
  { id: '7', date: '2023-11-10', amount: 199, description: 'Netflix Subscription', category: Category.SUBSCRIPTIONS, source: 'Google Pay' },
  { id: '8', date: '2023-11-08', amount: 220, description: 'Chai Point', category: Category.FOOD, source: 'Paytm' },
  { id: '9', date: '2023-11-05', amount: 3500, description: 'Shell Petrol Pump', category: Category.TRAVEL, source: 'HDFC Bank' },
  { id: '10', date: '2023-11-01', amount: 25000, description: 'House Rent Transfer', category: Category.RENT, source: 'HDFC Bank' },
];

export const MOCK_ASSETS: Asset[] = [
  { id: 'a1', name: 'Reliance Industries', type: 'Stock', investedValue: 45000, currentValue: 52000, changePercent: 15.5, broker: 'Zerodha' },
  { id: 'a2', name: 'HDFC Bank Ltd', type: 'Stock', investedValue: 30000, currentValue: 28500, changePercent: -5.0, broker: 'Angel One' },
  { id: 'a3', name: 'Quant Small Cap MF', type: 'Mutual Fund', investedValue: 120000, currentValue: 145000, changePercent: 20.83, broker: 'Groww' },
  { id: 'a4', name: 'Parag Parikh Flexi Cap', type: 'Mutual Fund', investedValue: 80000, currentValue: 92000, changePercent: 15.0, broker: 'Groww' },
  { id: 'a5', name: 'Bitcoin', type: 'Crypto', investedValue: 25000, currentValue: 38000, changePercent: 52.0, broker: 'WazirX' },
  { id: 'a6', name: 'SBI Fixed Deposit', type: 'FD', investedValue: 200000, currentValue: 214000, changePercent: 7.0, broker: 'SBI' },
];
