import { formatMoney } from './api.js';

export default function AccountTable({ accounts }) {
  if (accounts.length === 0) {
    return <p className="empty">No accounts yet. Create one below.</p>;
  }

  return (
    <table className="table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Owner</th>
          <th className="num">Balance</th>
        </tr>
      </thead>
      <tbody>
        {accounts.map((account) => (
          <tr key={account.id}>
            <td className="id">#{account.id}</td>
            <td>
              <div className="owner">
                <span className="avatar">{account.owner.charAt(0).toUpperCase()}</span>
                {account.owner}
              </div>
            </td>
            <td className="num">{formatMoney(account.balance)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
