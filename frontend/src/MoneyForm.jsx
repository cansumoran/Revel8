import { useState } from 'react';
import { deposit, withdraw, toAmount } from './api.js';
import AccountSelect from './AccountSelect.jsx';

export default function MoneyForm({ accounts, onDone }) {
  const [accountId, setAccountId] = useState('');
  const [amount, setAmount] = useState('');

  // Both buttons submit the form; the clicked button's value picks the action.
  // Using a form means the browser validates the inputs (required, whole numbers).
  async function handleSubmit(event) {
    event.preventDefault();
    const action = event.nativeEvent.submitter?.value === 'withdraw' ? withdraw : deposit;
    try {
      await action(accountId, toAmount(amount));
      setAmount('');
      onDone();
    } catch (e) {
      onDone(e.message);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Account
        <AccountSelect accounts={accounts} value={accountId} onChange={setAccountId} />
      </label>
      <label>
        Amount
        <input
          type="number"
          min="1"
          step="1"
          placeholder="0"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
      </label>
      <div className="row">
        <button type="submit" value="deposit">Deposit</button>
        <button type="submit" value="withdraw" className="secondary">Withdraw</button>
      </div>
    </form>
  );
}
