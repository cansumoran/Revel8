import { useState } from 'react';
import { createAccount } from './api.js';

export default function CreateAccountForm({ onDone }) {
  const [owner, setOwner] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await createAccount(owner);
      setOwner('');
      onDone();
    } catch (e) {
      onDone(e.message);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Owner name
        <input
          placeholder="e.g. Jane Doe"
          value={owner}
          onChange={(e) => setOwner(e.target.value)}
          required
        />
      </label>
      <button type="submit">Create account</button>
    </form>
  );
}
