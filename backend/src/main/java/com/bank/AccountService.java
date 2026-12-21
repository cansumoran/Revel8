package com.bank;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.util.Collection;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicLong;

@Service
public class AccountService {

    // JDK-only in-memory storage, safe for concurrent access.
    private final Map<Long, Account> accounts = new ConcurrentHashMap<>();
    private final AtomicLong nextId = new AtomicLong(1);

    public Collection<Account> getAll() {
        return accounts.values();
    }

    public Account create(String owner) {
        if (owner == null || owner.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Owner is required");
        }
        Account account = new Account(nextId.getAndIncrement(), owner.trim());
        accounts.put(account.getId(), account);
        return account;
    }

    public Account deposit(long id, long amount) {
        checkAmount(amount);
        Account account = find(id);
        account.deposit(amount);
        return account;
    }

    public Account withdraw(long id, long amount) {
        checkAmount(amount);
        Account account = find(id);
        if (!account.withdraw(amount)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Insufficient funds");
        }
        return account;
    }

    public void transfer(long fromId, long toId, long amount) {
        checkAmount(amount);
        if (fromId == toId) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Cannot transfer to the same account");
        }
        Account from = find(fromId);
        Account to = find(toId);

        // Always lock the account with the lower id first. If two transfers run
        // in opposite directions at the same time, they lock in the same order,
        // so they can never deadlock.
        Account first = fromId < toId ? from : to;
        Account second = fromId < toId ? to : from;

        synchronized (first) {
            synchronized (second) {
                if (!from.withdraw(amount)) {
                    throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Insufficient funds");
                }
                to.deposit(amount);
                from.recordOutgoingTransfer(toId, amount, System.currentTimeMillis());
            }
        }
    }

    public List<Account.Transfer> getRecentTransfers(long id) {
        return find(id).recentTransfers();
    }

    private Account find(long id) {
        Account account = accounts.get(id);
        if (account == null) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Account " + id + " not found");
        }
        return account;
    }

    private void checkAmount(long amount) {
        if (amount <= 0) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Amount must be positive");
        }
    }
}
