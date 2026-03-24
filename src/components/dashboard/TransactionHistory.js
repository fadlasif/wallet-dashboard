import React from 'react';
import { useWallet } from '../../context/WalletContext';
import { getStatusColor, capitalize } from '../../utils/formatters';
import './TransactionHistory.css';

function TransactionItem({ type, label, amount, currency, date, status }) {
  const isDeposit = type === 'deposit';
  return (
    <div className="txn-item">
      <div className="txn-item__left">
        <div className={`txn-item__icon txn-item__icon--${type}`}>
          {isDeposit ? '↓' : '↑'}
        </div>
        <div className="txn-item__info">
          <p className="txn-item__label">{label}</p>
          <p className={`txn-item__amount txn-item__amount--${type}`}>
            {isDeposit ? '+' : ''}{Math.abs(amount).toLocaleString()} {currency}
          </p>
          <p className="txn-item__date">{date}</p>
        </div>
      </div>
      <span className="txn-item__status" style={{ color: getStatusColor(status) }}>
        {capitalize(status)}
      </span>
    </div>
  );
}

export default function TransactionHistory() {
  const { transactions } = useWallet();
  return (
    <div className="txn-history animate-in" style={{ animationDelay: '0.15s' }}>
      <div className="txn-history__header">
        <h2 className="txn-history__title">Transaction History</h2>
        <button className="txn-history__menu">···</button>
      </div>
      <div className="txn-history__list">
        {transactions.length === 0
          ? <p className="txn-history__empty">No transactions yet.</p>
          : transactions.map(txn => <TransactionItem key={txn.id} {...txn} />)
        }
      </div>
    </div>
  );
}