import React from 'react';
import Navbar             from '../components/layout/Navbar';
import TotalBalanceCard   from '../components/dashboard/TotalBalanceCard';
import StatsRow           from '../components/dashboard/StatsRow';
import WalletChart        from '../components/dashboard/WalletChart';
import AccountsSection    from '../components/dashboard/AccountsSection';
import TransactionHistory from '../components/dashboard/TransactionHistory';
import './Dashboard.css';

export default function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar />
      <main className="dashboard__main">
        <div className="dashboard__left">
          <TotalBalanceCard />
          <StatsRow />
          <AccountsSection />
        </div>
        <div className="dashboard__right">
          <WalletChart />
          <TransactionHistory />
        </div>
      </main>
    </div>
  );
}