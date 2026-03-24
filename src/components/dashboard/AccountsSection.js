import React from 'react';
import { useWallet } from '../../context/WalletContext';
import { useModal, MODALS } from '../../context/ModalContext';
import { formatCurrency } from '../../utils/formatters';
import './AccountsSection.css';

function AccountCard({ name, balance, change, selected }) {
  return (
    <div className={`account-card ${selected ? 'account-card--selected' : ''}`}>
      <div className="account-card__header">
        <span className="account-card__name">{name}</span>
        <button className="account-card__menu">⋮</button>
      </div>
      <p className="account-card__balance">{formatCurrency(balance)}</p>
      <p className="account-card__change">+{change} since last hour</p>
    </div>
  );
}

export default function AccountsSection() {
  const { bankAccounts, walletAccounts } = useWallet();
  const { openModal } = useModal();

  return (
    <div className="accounts-section animate-in" style={{ animationDelay: '0.2s' }}>
      <div className="accounts-group">
        <div className="accounts-group__header">
          <h3 className="accounts-group__title">Associated Bank Accounts</h3>
          <div className="accounts-group__actions">
            <button className="accounts-group__add" onClick={() => openModal(MODALS.ADD_ACCOUNT)}>+ Add</button>
            <button className="accounts-group__menu">···</button>
          </div>
        </div>
        <div className="accounts-grid">
          {bankAccounts.map(acc => <AccountCard key={acc.id} {...acc} />)}
        </div>
      </div>

      <div className="accounts-group">
        <div className="accounts-group__header">
          <h3 className="accounts-group__title">Wallet Accounts</h3>
          <button className="accounts-group__menu">···</button>
        </div>
        <div className="accounts-grid">
          {walletAccounts.map(acc => <AccountCard key={acc.id} {...acc} />)}
        </div>
      </div>
    </div>
  );
}