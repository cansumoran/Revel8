import { useEffect, useState } from 'react';
import { getTransfers, formatMoney } from './api.js';
import AccountSelect from './AccountSelect.jsx';

// Shows the last 50 outgoing transfers of one account, newest first.
export default function TransferHistory({ accounts, onDone }) {
  const [accountId, setAccountId] = useState('');
  const [transfers, setTransfers] = useState([]);

  // Reload when the account changes, and when `accounts` is refreshed after an action.
  useEffect(() => {
    if (!accountId) {
      setTransfers([]);
      return;
    }
    getTransfers(accountId)
      .then(setTransfers)
      .catch((e) => onDone(e.message));
  }, [accountId, accounts]);

  const ownerOf = (id) => accounts.find((account) => account.id === id)?.owner ?? '';

  return (
    <div className="form">
      <label>
        Account
        <AccountSelect accounts={accounts} value={accountId} onChange={setAccountId} />
      </label>

      {accountId && transfers.length === 0 && (
        <p className="empty">No outgoing transfers yet.</p>
      )}

      {transfers.length > 0 && (
        <table className="table">
          <thead>
            <tr>
              <th>To</th>
              <th className="num">Amount</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {transfers.map((t, i) => (
              <tr key={i}>
                <td>#{t.toId} {ownerOf(t.toId)}</td>
                <td className="num">{formatMoney(t.amount)}</td>
                <td>{new Date(t.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
