import React from 'react';
import './index.css';
import './App.css';
import { WalletProvider } from './context/WalletContext';
import { ModalProvider } from './context/ModalContext';
import Dashboard from './pages/Dashboard';
import ModalManager from './components/modals/ModalManager';

function App() {
  return (
    <WalletProvider>
      <ModalProvider>
        <div className="app-root">
          <Dashboard />
          <ModalManager />
        </div>
      </ModalProvider>
    </WalletProvider>
  );
}

export default App;