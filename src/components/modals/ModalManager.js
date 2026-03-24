import React from 'react';
import { useModal, MODALS } from '../../context/ModalContext';
import DepositModal    from './DepositModal';
import WithdrawModal   from './WithdrawModal';
import AddAccountModal from './AddAccountModal';

export default function ModalManager() {
  const { activeModal } = useModal();
  switch (activeModal) {
    case MODALS.DEPOSIT:     return <DepositModal />;
    case MODALS.WITHDRAW:    return <WithdrawModal />;
    case MODALS.ADD_ACCOUNT: return <AddAccountModal />;
    default:                 return null;
  }
}