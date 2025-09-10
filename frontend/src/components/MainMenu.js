import React, { useState, useEffect } from 'react';
import { atmAPI } from '../services/api';

const MainMenu = ({ userInfo, onLogout }) => {
  const [currentView, setCurrentView] = useState('menu');
  const [balance, setBalance] = useState(0);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBalance();
  }, []);

  const fetchBalance = async () => {
    try {
      const response = await atmAPI.getBalance(userInfo.token);
      setBalance(response.data.balance);
    } catch (err) {
      setError('Failed to fetch balance');
    }
  };

  const showMessage = (msg, isError = false) => {
    if (isError) {
      setError(msg);
      setMessage('');
    } else {
      setMessage(msg);
      setError('');
    }
    setTimeout(() => {
      setMessage('');
      setError('');
    }, 3000);
  };

  const renderMenu = () => (
    <div className="atm-screen">
      <h2 className="atm-title">Account: {userInfo.accountNumber}</h2>
      
      <div className="balance-display">
        <div>Current Balance</div>
        <div className="balance-amount">${balance?.toFixed(2)}</div>
      </div>

      {message && <div className="success-message">{message}</div>}
      {error && <div className="error-message">{error}</div>}

      <div className="menu-grid">
        <button 
          className="btn btn-primary"
          onClick={() => setCurrentView('deposit')}
        >
          Deposit
        </button>
        <button 
          className="btn btn-primary"
          onClick={() => setCurrentView('withdraw')}
        >
          Withdraw
        </button>
        <button 
          className="btn btn-primary"
          onClick={() => setCurrentView('transfer')}
        >
          Transfer
        </button>
        <button 
          className="btn btn-primary"
          onClick={() => setCurrentView('history')}
        >
          History
        </button>
      </div>

      <button 
        className="btn btn-danger"
        onClick={onLogout}
        style={{ marginTop: '20px' }}
      >
        Logout
      </button>
    </div>
  );

  return (
    <>
      {currentView === 'menu' && renderMenu()}
      {currentView === 'deposit' && (
        <DepositScreen 
          token={userInfo.token}
          onBack={() => setCurrentView('menu')}
          onSuccess={(amount) => {
            setBalance(prev => prev + amount);
            showMessage(`Successfully deposited $${amount.toFixed(2)}`);
            setCurrentView('menu');
          }}
          onError={(msg) => showMessage(msg, true)}
        />
      )}
      {currentView === 'withdraw' && (
        <WithdrawScreen 
          token={userInfo.token}
          currentBalance={balance}
          onBack={() => setCurrentView('menu')}
          onSuccess={(amount) => {
            setBalance(prev => prev - amount);
            showMessage(`Successfully withdrew $${amount.toFixed(2)}`);
            setCurrentView('menu');
          }}
          onError={(msg) => showMessage(msg, true)}
        />
      )}
      {currentView === 'transfer' && (
        <TransferScreen 
          token={userInfo.token}
          currentBalance={balance}
          onBack={() => setCurrentView('menu')}
          onSuccess={(amount) => {
            setBalance(prev => prev - amount);
            showMessage(`Successfully transferred $${amount.toFixed(2)}`);
            setCurrentView('menu');
          }}
          onError={(msg) => showMessage(msg, true)}
        />
      )}
      {currentView === 'history' && (
        <TransactionHistory 
          token={userInfo.token}
          onBack={() => setCurrentView('menu')}
        />
      )}
    </>
  );
};

const DepositScreen = ({ token, onBack, onSuccess, onError }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDeposit = async (e) => {
    e.preventDefault();
    const depositAmount = parseFloat(amount);
    
    if (!depositAmount || depositAmount <= 0) {
      onError('Please enter a valid amount');
      return;
    }

    setLoading(true);
    try {
      await atmAPI.deposit(token, depositAmount);
      onSuccess(depositAmount);
    } catch (err) {
      onError('Deposit failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="atm-screen">
      <h2 className="atm-title">Deposit Money</h2>
      
      <form onSubmit={handleDeposit}>
        <div className="form-group">
          <label>Amount to Deposit</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            disabled={loading}
          />
        </div>
        
        <button 
          type="submit" 
          className="btn btn-success"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Deposit'}
        </button>
        
        <button 
          type="button" 
          className="btn btn-secondary"
          onClick={onBack}
          disabled={loading}
        >
          Back to Menu
        </button>
      </form>
    </div>
  );
};

const WithdrawScreen = ({ token, currentBalance, onBack, onSuccess, onError }) => {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleWithdraw = async (e) => {
    e.preventDefault();
    const withdrawAmount = parseFloat(amount);
    
    if (!withdrawAmount || withdrawAmount <= 0) {
      onError('Please enter a valid amount');
      return;
    }

    if (withdrawAmount > currentBalance) {
      onError('Insufficient funds');
      return;
    }

    setLoading(true);
    try {
      await atmAPI.withdraw(token, withdrawAmount);
      onSuccess(withdrawAmount);
    } catch (err) {
      onError('Withdrawal failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [20, 50, 100, 200];

  return (
    <div className="atm-screen">
      <h2 className="atm-title">Withdraw Money</h2>
      <p style={{ textAlign: 'center', marginBottom: '20px' }}>
        Available Balance: ${currentBalance?.toFixed(2)}
      </p>
      
      <form onSubmit={handleWithdraw}>
        <div className="form-group">
          <label>Amount to Withdraw</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            disabled={loading}
          />
        </div>

        <div className="menu-grid" style={{ marginBottom: '20px' }}>
          {quickAmounts.map(quickAmount => (
            <button
              key={quickAmount}
              type="button"
              className="btn btn-secondary"
              onClick={() => setAmount(quickAmount.toString())}
              disabled={loading || quickAmount > currentBalance}
            >
              ${quickAmount}
            </button>
          ))}
        </div>
        
        <button 
          type="submit" 
          className="btn btn-success"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Withdraw'}
        </button>
        
        <button 
          type="button" 
          className="btn btn-secondary"
          onClick={onBack}
          disabled={loading}
        >
          Back to Menu
        </button>
      </form>
    </div>
  );
};

const TransferScreen = ({ token, currentBalance, onBack, onSuccess, onError }) => {
  const [toAccount, setToAccount] = useState('');
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTransfer = async (e) => {
    e.preventDefault();
    const transferAmount = parseFloat(amount);
    
    if (!toAccount || !transferAmount || transferAmount <= 0) {
      onError('Please enter valid account number and amount');
      return;
    }

    if (transferAmount > currentBalance) {
      onError('Insufficient funds');
      return;
    }

    setLoading(true);
    try {
      await atmAPI.transfer(token, toAccount, transferAmount);
      onSuccess(transferAmount);
    } catch (err) {
      onError('Transfer failed. Please check the recipient account number.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="atm-screen">
      <h2 className="atm-title">Transfer Money</h2>
      <p style={{ textAlign: 'center', marginBottom: '20px' }}>
        Available Balance: ${currentBalance?.toFixed(2)}
      </p>
      
      <form onSubmit={handleTransfer}>
        <div className="form-group">
          <label>To Account Number</label>
          <input
            type="text"
            value={toAccount}
            onChange={(e) => setToAccount(e.target.value)}
            placeholder="Enter recipient account number"
            disabled={loading}
          />
        </div>

        <div className="form-group">
          <label>Amount to Transfer</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount"
            disabled={loading}
          />
        </div>
        
        <button 
          type="submit" 
          className="btn btn-success"
          disabled={loading}
        >
          {loading ? 'Processing...' : 'Transfer'}
        </button>
        
        <button 
          type="button" 
          className="btn btn-secondary"
          onClick={onBack}
          disabled={loading}
        >
          Back to Menu
        </button>
      </form>
    </div>
  );
};

const TransactionHistory = ({ token, onBack }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const response = await atmAPI.getTransactions(token);
      setTransactions(response.data);
    } catch (err) {
      console.error('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getTransactionColor = (type) => {
    switch (type.toLowerCase()) {
      case 'deposit': return '#27ae60';
      case 'withdraw': return '#e74c3c';
      case 'transfer': return '#f39c12';
      default: return '#3498db';
    }
  };

  return (
    <div className="atm-screen">
      <h2 className="atm-title">Transaction History</h2>
      
      {loading ? (
        <div className="loading">Loading transactions...</div>
      ) : (
        <div className="transaction-history">
          {transactions.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#bdc3c7' }}>
              No transactions found
            </p>
          ) : (
            transactions.map((transaction, index) => (
              <div key={index} className="transaction-item">
                <div 
                  className="transaction-type"
                  style={{ color: getTransactionColor(transaction.type) }}
                >
                  {transaction.type}
                </div>
                <div className="transaction-amount">
                  ${transaction.amount.toFixed(2)}
                </div>
                {transaction.remarks && (
                  <div style={{ color: '#bdc3c7', fontSize: '14px' }}>
                    {transaction.remarks}
                  </div>
                )}
                <div className="transaction-date">
                  {formatDate(transaction.timestamp)}
                </div>
              </div>
            ))
          )}
        </div>
      )}
      
      <button 
        className="btn btn-secondary"
        onClick={onBack}
        style={{ marginTop: '20px' }}
      >
        Back to Menu
      </button>
    </div>
  );
};

export default MainMenu;
