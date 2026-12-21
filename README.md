# Fast & Reckless Bank

Requires Java 17+, Maven and Node.js.

## Backend

```bash
cd backend
mvn spring-boot:run
```

Runs on http://localhost:8080.

## Frontend

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. Requests to `/api` are forwarded to the backend.

## API

Base URL: `http://localhost:8080/api`. Bodies are JSON. Amounts are positive whole numbers.

| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/accounts` | – | All accounts |
| POST | `/accounts` | `{"owner": "Alice"}` | New account (201) |
| POST | `/accounts/{id}/deposit` | `{"amount": 100}` | Updated account |
| POST | `/accounts/{id}/withdraw` | `{"amount": 50}` | Updated account |
| POST | `/transfers` | `{"fromId": 1, "toId": 2, "amount": 25}` | Empty (200) |
| GET | `/accounts/{id}/transfers` | – | Last 50 outgoing transfers, newest first |

An account looks like `{"id": 1, "owner": "Alice", "balance": 100}`.
A transfer looks like `{"toId": 2, "amount": 25, "timestamp": 1766300000000}` (epoch ms).

Errors: `400` for a missing owner, a non-positive amount, insufficient funds or a transfer to the same account; `404` for an unknown account id.

Example:

```bash
curl -X POST localhost:8080/api/accounts -H 'Content-Type: application/json' -d '{"owner":"Alice"}'
curl -X POST localhost:8080/api/accounts/1/deposit -H 'Content-Type: application/json' -d '{"amount":100}'
curl localhost:8080/api/accounts
```
