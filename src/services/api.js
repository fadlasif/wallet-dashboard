const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

async function request(endpoint, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(err.message || 'Request failed');
  }
  return res.json();
}

export const walletService = {
  getBalance: ()     => request('/wallet/balance'),
  deposit:    (data) => request('/wallet/deposit',  { method: 'POST', body: JSON.stringify(data) }),
  withdraw:   (data) => request('/wallet/withdraw', { method: 'POST', body: JSON.stringify(data) }),
};

export const bankService = {
  getAccounts:   ()    => request('/accounts'),
  addAccount:    (data) => request('/accounts',      { method: 'POST',   body: JSON.stringify(data) }),
  deleteAccount: (id)   => request(`/accounts/${id}`, { method: 'DELETE' }),
};

export const transactionService = {
  getHistory: (params = {}) => {
    const qs = new URLSearchParams(params).toString();
    return request(`/transactions${qs ? '?' + qs : ''}`);
  },
};