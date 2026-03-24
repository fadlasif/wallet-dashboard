import React, { useState } from 'react';
import Modal from '../ui/Modal';
import FormField, { Input, Select, SubmitButton } from '../ui/FormField';
import { useModal } from '../../context/ModalContext';
import { useWallet } from '../../context/WalletContext';
import './ModalForms.css';

const CURRENCIES = [
  { value: 'USD', label: 'USD – US Dollar' },
  { value: 'GBP', label: 'GBP – British Pound' },
  { value: 'EUR', label: 'EUR – Euro' },
  { value: 'INR', label: 'INR – Indian Rupee' },
];

export default function WithdrawModal() {
  const { closeModal } = useModal();
  const { withdraw, totalBalance, bankAccounts } = useWallet();
  const bankOptions = bankAccounts.map(b => ({ value: String(b.id), label: b.name }));
  const [form, setForm] = useState({ amount: '', currency: 'USD', bankId: bankOptions[0]?.value || '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    const errs = {};
    const amt = Number(form.amount);
    if (!form.amount || isNaN(amt) || amt <= 0) errs.amount = 'Enter a valid positive amount.';
    if (amt > totalBalance) errs.amount = 'Amount exceeds your total balance.';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    withdraw({ amount: amt, currency: form.currency });
    setLoading(false); setSuccess(true);
    setTimeout(closeModal, 1200);
  };

  return (
    <Modal title="Withdraw Funds" onClose={closeModal}>
      {success ? (
        <div className="modal-success">
          <div className="modal-success__icon">✓</div>
          <p className="modal-success__text">Withdrawal initiated!</p>
        </div>
      ) : (
        <>
          <div className="modal-balance-preview">
            <span className="modal-balance-preview__label">Available Balance</span>
            <span className="modal-balance-preview__value">${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
          </div>
          <FormField label="Amount" error={errors.amount}>
            <Input type="number" placeholder="0.00" value={form.amount} onChange={e => set('amount', e.target.value)} min="0" step="0.01" />
          </FormField>
          <FormField label="Currency">
            <Select options={CURRENCIES} value={form.currency} onChange={e => set('currency', e.target.value)} />
          </FormField>
          <FormField label="To Bank Account">
            <Select options={bankOptions} value={form.bankId} onChange={e => set('bankId', e.target.value)} />
          </FormField>
          <SubmitButton loading={loading} onClick={handleSubmit}>
            {loading ? 'Processing…' : `Withdraw ${form.currency} ${form.amount || '0.00'}`}
          </SubmitButton>
        </>
      )}
    </Modal>
  );
}