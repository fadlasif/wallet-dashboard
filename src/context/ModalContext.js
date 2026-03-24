import React, { createContext, useContext, useState, useCallback } from 'react';

const ModalContext = createContext(null);

export const MODALS = {
  DEPOSIT:     'DEPOSIT',
  WITHDRAW:    'WITHDRAW',
  ADD_ACCOUNT: 'ADD_ACCOUNT',
};

export function ModalProvider({ children }) {
  const [activeModal, setActiveModal] = useState(null);
  const [modalData,   setModalData]   = useState(null);

  const openModal  = useCallback((name, data = null) => { setActiveModal(name); setModalData(data); }, []);
  const closeModal = useCallback(() => { setActiveModal(null); setModalData(null); }, []);

  return (
    <ModalContext.Provider value={{ activeModal, modalData, openModal, closeModal }}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used within ModalProvider');
  return ctx;
}