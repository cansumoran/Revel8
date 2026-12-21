import { useState } from 'react';
import { transfer, toAmount } from './api.js';
import AccountSelect from './AccountSelect.jsx';

export default function TransferForm({ accounts, onDone }) {
  const [fromId, setFromId] = useState('');
  const [toId, setToId] = useState('');
  const [amount, setAmount] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await transfer(Number(fromId), Number(toId), toAmount(amount));
      setAmount('');
      onDone();
    } catch (e) {
      onDone(e.message);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="row">
        <label>
          From
          <AccountSelect accounts={accounts} value={fromId} onChange={setFromId} />
        </label>
        <label>
          To
          <AccountSelect accounts={accounts} value={toId} onChange={setToId} />
        </label>
      </div>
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
      <button type="submit">Transfer</button>
    </form>
  );
}
