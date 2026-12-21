import { useEffect, useState } from 'react';
import { getAccounts } from './api.js';
import AccountTable from './AccountTable.jsx';
import CreateAccountForm from './CreateAccountForm.jsx';
import MoneyForm from './MoneyForm.jsx';
import TransferForm from './TransferForm.jsx';
import TransferHistory from './TransferHistory.jsx';

export default function App() {
  const [accounts, setAccounts] = useState([]);
  const [error, setError] = useState('');

  async function refresh() {
    try {
      setAccounts(await getAccounts());
      setError('');
    } catch (e) {
      setError(e.message);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  // Children call this after a successful action, or with an error message.
  async function onDone(errorMessage) {
    if (errorMessage) {
      setError(errorMessage);
    } else {
      await refresh();
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>Fast and Reckless Bank</h1>
          <p>
            {accounts.length} {accounts.length === 1 ? 'account' : 'accounts'}
          </p>
        </div>
      </header>

      {error && (
        <div className="error">
          <span>{error}</span>
          <button onClick={() => setError('')} aria-label="Dismiss">×</button>
        </div>
      )}

      <section className="card">
        <h2>Accounts</h2>
        <AccountTable accounts={accounts} />
      </section>

      <div className="grid">
        <section className="card">
          <h2>New account</h2>
          <CreateAccountForm onDone={onDone} />
        </section>

        <section className="card">
          <h2>Deposit / Withdraw</h2>
          <MoneyForm accounts={accounts} onDone={onDone} />
        </section>

        <section className="card">
          <h2>Transfer</h2>
          <TransferForm accounts={accounts} onDone={onDone} />
        </section>
      </div>

      <section className="card">
        <h2>Recent transfers (last 50 outgoing)</h2>
        <TransferHistory accounts={accounts} onDone={onDone} />
      </section>
    </div>
  );
}
