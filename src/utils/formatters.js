export function formatCurrency(amount) {
  const abs = Math.abs(amount);
  if (abs >= 1_000_000) return `${(amount / 1_000_000).toFixed(1)}M`;
  if (abs >= 1_000)     return amount.toLocaleString('en-US', { maximumFractionDigits: 0 });
  return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function formatBalance(amount) {
  return amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function getStatusColor(status) {
  switch (status) {
    case 'success': return 'var(--success)';
    case 'pending': return 'var(--pending)';
    case 'failed':  return 'var(--error)';
    default:        return 'var(--text-secondary)';
  }
}

export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}