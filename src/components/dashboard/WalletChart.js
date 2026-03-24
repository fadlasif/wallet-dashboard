import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useWallet } from '../../context/WalletContext';
import './WalletChart.css';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      <p className="chart-tooltip__value">${payload[0].value.toLocaleString()}</p>
    </div>
  );
};

export default function WalletChart() {
  const { chartData } = useWallet();
  return (
    <div className="wallet-chart animate-in" style={{ animationDelay: '0.1s' }}>
      <div className="wallet-chart__header">
        <div>
          <h2 className="wallet-chart__title">Overall Wallet Chart</h2>
          <p className="wallet-chart__subtitle">Showing your wallet balances over time</p>
        </div>
        <button className="wallet-chart__menu">···</button>
      </div>
      <div className="wallet-chart__graph">
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} barSize={14} barGap={2}>
            <XAxis dataKey="date" axisLine={false} tickLine={false}
              tick={{ fill: '#555', fontSize: 11, fontFamily: 'DM Mono' }} interval={2} />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
            <Bar dataKey="value" radius={[3, 3, 0, 0]}>
              {chartData.map((_, i) => (
                <Cell key={i}
                  fill={i === chartData.length - 1
                    ? '#00e676'
                    : `rgba(0,230,118,${0.3 + (i / chartData.length) * 0.5})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}