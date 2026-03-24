import React, { createContext, useContext, useReducer, useCallback } from 'react';

const WalletContext = createContext(null);

const initialState = {
  totalBalance: 45231.89,
  currency: 'INR',
  percentChange: 20.1,
  referral: { amount: 2362, currency: 'INR', change: 20.1 },
  bonus:    { amount: 2362, currency: 'INR', change: 20.1 },
  bankAccounts: [
    { id: 1, name: 'Canara Bank',  balance: 50230, change: 125,  selected: false },
    { id: 2, name: 'Federal Bank', balance: 120353,  change: 125,  selected: false  },
    { id: 3, name: 'HDFC Bank',    balance: 110353,  change: 125,  selected: false },
    { id: 4, name: 'Axis Bank',    balance: 110353,  change: 1222, selected: false },
  ],
  walletAccounts: [
    { id: 1, name: 'Wallet A',     balance: 10000, change: 125 },
    { id: 2, name: 'Wallet B',     balance: 5000,  change: 125 },
    { id: 3, name: 'Wallet C',     balance: 5000,  change: 125 },
    { id: 4, name: 'Canara Bank',  balance: 5000,  change: 125 },
  ],
  transactions: [
    { id: 1, type: 'deposit',    label: 'Added to Wallet 1', amount: 21282,  currency: 'INR', date: 'May 22, 2023 · 6:35pm',   status: 'success' },
    { id: 2, type: 'withdrawal', label: 'Withdrawn',          amount: -15750, currency: 'INR', date: 'June 10, 2023 · 2:15pm',  status: 'success' },
    { id: 3, type: 'deposit',    label: 'Added to Wallet 2', amount: 7500,   currency: 'INR', date: 'July 5, 2023 · 11:45am',  status: 'success' },
    { id: 4, type: 'withdrawal', label: 'Withdrawn',          amount: -3200,  currency: 'INR', date: 'July 8, 2023 · 9:20am',   status: 'pending' },
    { id: 5, type: 'deposit',    label: 'Added to Wallet 1', amount: 9800,   currency: 'INR', date: 'July 12, 2023 · 3:00pm',  status: 'success' },
  ],
  chartData: [
    { date: 'Apr 9',  value: 18000 }, { date: 'Apr 15', value: 22000 },
    { date: 'Apr 19', value: 15000 }, { date: 'Apr 25', value: 28000 },
    { date: 'Apr 29', value: 19000 }, { date: 'May 5',  value: 32000 },
    { date: 'May 9',  value: 24000 }, { date: 'May 15', value: 38000 },
    { date: 'May 19', value: 29000 }, { date: 'May 22', value: 42000 },
    { date: 'May 26', value: 35000 }, { date: 'May 30', value: 45000 },
    { date: 'Jun 5',  value: 39000 }, { date: 'Jun 9',  value: 48000 },
    { date: 'Jun 15', value: 41000 }, { date: 'Jun 19', value: 52000 },
    { date: 'Jun 25', value: 44000 }, { date: 'Jun 30', value: 58000 },
  ],
};

function walletReducer(state, action) {
  switch (action.type) {
    case 'DEPOSIT':
      return {
        ...state,
        totalBalance: state.totalBalance + action.payload.amount,
        transactions: [
          {
            id: Date.now(),
            type: 'deposit',
            label: `Added to ${action.payload.wallet}`,
            amount: action.payload.amount,
            currency: 'INR',
            date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }),
            status: 'success',
          },
          ...state.transactions,
        ],
      };
    case 'WITHDRAW':
      return {
        ...state,
        totalBalance: state.totalBalance - action.payload.amount,
        transactions: [
          {
            id: Date.now(),
            type: 'withdrawal',
            label: 'Withdrawn',
            amount: -action.payload.amount,
            currency: 'INR',
            date: new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }),
            status: 'success',
          },
          ...state.transactions,
        ],
      };
    case 'ADD_BANK_ACCOUNT':
      return {
        ...state,
        bankAccounts: [
          ...state.bankAccounts,
          { id: Date.now(), ...action.payload, change: 0, selected: false },
        ],
      };
    default:
      return state;
  }
}

export function WalletProvider({ children }) {
  const [state, dispatch] = useReducer(walletReducer, initialState);
  const deposit        = useCallback((data) => dispatch({ type: 'DEPOSIT',          payload: data }), []);
  const withdraw       = useCallback((data) => dispatch({ type: 'WITHDRAW',         payload: data }), []);
  const addBankAccount = useCallback((data) => dispatch({ type: 'ADD_BANK_ACCOUNT', payload: data }), []);
  return (
    <WalletContext.Provider value={{ ...state, deposit, withdraw, addBankAccount }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const ctx = useContext(WalletContext);
  if (!ctx) throw new Error('useWallet must be used within WalletProvider');
  return ctx;
}