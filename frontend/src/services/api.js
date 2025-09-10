import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const atmAPI = {
  // Login to get token
  login: (accountNumber, pin) => 
    api.post('/auth/login', { accountNumber, pin }),

  // Get account balance
  getBalance: (token) => 
    api.get('/account/balance', { params: { token } }),

  // Deposit money
  deposit: (token, amount) => 
    api.post('/account/deposit', { token, amount }),

  // Withdraw money
  withdraw: (token, amount) => 
    api.post('/account/withdraw', { token, amount }),

  // Transfer money
  transfer: (token, toAccountNumber, amount) => 
    api.post('/account/transfer', { token, toAccountNumber, amount }),

  // Get transaction history
  getTransactions: (token) => 
    api.get('/account/transactions', { params: { token } }),

  // Register new account
  register: (ownerName, accountNumber, pin, initialDeposit) => 
    api.post('/auth/register', { ownerName, accountNumber, pin, initialDeposit })
};

export default atmAPI;
