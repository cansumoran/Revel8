// All communication with the backend lives here, so components stay simple.

async function request(method, url, body) {
  const response = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || `Request failed (${response.status})`);
  }
  // Some responses (e.g. transfer) have no body.
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}

export const getAccounts = () => request('GET', '/api/accounts');
export const createAccount = (owner) => request('POST', '/api/accounts', { owner });
export const deposit = (id, amount) => request('POST', `/api/accounts/${id}/deposit`, { amount });
export const withdraw = (id, amount) => request('POST', `/api/accounts/${id}/withdraw`, { amount });
export const transfer = (fromId, toId, amount) => request('POST', '/api/transfers', { fromId, toId, amount });
export const getTransfers = (id) => request('GET', `/api/accounts/${id}/transfers`);

// The backend stores whole units, so amounts are plain integers.
export const toAmount = (text) => parseInt(text, 10);
export const formatMoney = (amount) => amount.toLocaleString('en-US');
