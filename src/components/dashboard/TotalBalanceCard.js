import React from 'react';
import { useWallet } from '../../context/WalletContext';
import { useModal, MODALS } from '../../context/ModalContext';
import { formatBalance } from '../../utils/formatters';
import './TotalBalanceCard.css';

export default function TotalBalanceCard() {
  const { totalBalance, percentChange } = useWallet();
  const { openModal } = useModal();

  return (
    <div className="balance-card animate-in">
      <p className="balance-card__label">Total Balance</p>
      <h1 className="balance-card__amount">${formatBalance(totalBalance)}</h1>
      <p className="balance-card__change">
        <span>↑</span> +{percentChange}% from last month
      </p>
      <div className="balance-card__actions">
        <button className="balance-card__btn balance-card__btn--primary" onClick={() => openModal(MODALS.DEPOSIT)}>
          Add to wallet
        </button>
        <button className="balance-card__btn balance-card__btn--ghost" onClick={() => openModal(MODALS.WITHDRAW)}>
          Withdraw
        </button>
        <button className="balance-card__btn balance-card__btn--ghost" onClick={() => openModal(MODALS.ADD_ACCOUNT)}>
          Add New Account
        </button>
      </div>
    </div>
  );
}