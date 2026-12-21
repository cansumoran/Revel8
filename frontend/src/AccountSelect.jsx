// A reusable dropdown of accounts, used by both forms.
export default function AccountSelect({ accounts, value, onChange }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)} required>
      <option value="">Select…</option>
      {accounts.map((account) => (
        <option key={account.id} value={account.id}>
          #{account.id} {account.owner}
        </option>
      ))}
    </select>
  );
}
