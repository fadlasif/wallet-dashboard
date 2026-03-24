import React, { useState } from 'react';
import Modal from '../ui/Modal';
import FormField, { Input, Select, SubmitButton } from '../ui/FormField';
import { useModal } from '../../context/ModalContext';
import { useWallet } from '../../context/WalletContext';
import './ModalForms.css';

const ACCOUNT_TYPES = [
  { value: 'savings',  label: 'Savings Account'  },
  { value: 'checking', label: 'Checking Account' },
  { value: 'business', label: 'Business Account' },
];
const BANKS = [
  { value: 'Citi Bank',     label: 'Citi Bank'     },
  { value: 'Barclays Bank', label: 'Barclays Bank' },
  { value: 'Axis Bank',     label: 'Axis Bank'     },
  { value: 'HDFC Bank',     label: 'HDFC Bank'     },
  { value: 'Chase Bank',    label: 'Chase Bank'    },
  { value: 'Other',         label: 'Other'         },
];

export default function AddAccountModal() {
  const { closeModal } = useModal();
  const { addBankAccount } = useWallet();
  const [form, setForm] = useState({ name: 'Citi Bank', accountNumber: '', accountType: 'savings', balance: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    const errs = {};
    if (!form.accountNumber.trim() || form.accountNumber.trim().length < 8)
      errs.accountNumber = 'Account number must be at least 8 digits.';
    if (form.balance && isNaN(Number(form.balance))) errs.balance = 'Enter a valid balance.';
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    addBankAccount({ name: form.name, balance: Number(form.balance) || 0, accountType: form.accountType });
    setLoading(false); setSuccess(true);
    setTimeout(closeModal, 1200);
  };

  return (
    <Modal title="Add Bank Account" onClose={closeModal}>
      {success ? (
        <div className="modal-success">
          <div className="modal-success__icon">✓</div>
          <p className="modal-success__text">Account added successfully!</p>
        </div>
      ) : (
        <>
          <FormField label="Bank Name">
            <Select options={BANKS} value={form.name} onChange={e => set('name', e.target.value)} />
          </FormField>
          <FormField label="Account Number" error={errors.accountNumber}>
            <Input type="text" placeholder="e.g. 12345678" value={form.accountNumber} onChange={e => set('accountNumber', e.target.value)} maxLength={20} />
          </FormField>
          <FormField label="Account Type">
            <Select options={ACCOUNT_TYPES} value={form.accountType} onChange={e => set('accountType', e.target.value)} />
          </FormField>
          <FormField label="Initial Balance (optional)" error={errors.balance}>
            <Input type="number" placeholder="0.00" value={form.balance} onChange={e => set('balance', e.target.value)} min="0" step="0.01" />
          </FormField>
          <SubmitButton loading={loading} onClick={handleSubmit}>
            {loading ? 'Adding Account…' : 'Add Bank Account'}
          </SubmitButton>
        </>
      )}
    </Modal>
  );
}