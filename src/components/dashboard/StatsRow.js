import React from 'react';
import { useWallet } from '../../context/WalletContext';
import { formatCurrency } from '../../utils/formatters';
import './StatsRow.css';

function StatCard({ label, amount, currency, change }) {
  return (
    <div className="stat-card">
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__amount">
        {formatCurrency(amount)} <span className="stat-card__currency">{currency}</span>
      </p>
      <p className="stat-card__change">+{change}% from last month</p>
    </div>
  );
}

export default function StatsRow() {
  const { referral, bonus } = useWallet();
  return (
    <div className="stats-row animate-in" style={{ animationDelay: '0.1s' }}>
      <StatCard label="Referral" {...referral} />
      <StatCard label="Bonus"    {...bonus}    />
    </div>
  );
}