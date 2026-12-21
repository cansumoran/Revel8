package com.bank;

import java.util.ArrayList;
import java.util.List;

/**
 * One bank account.
 *
 * Thread safety: every method that reads or changes state is synchronized on
 * the account itself. A transfer locks both accounts (see AccountService).
 */
public class Account {

    private static final int MAX_TRANSFERS = 50;

    public record Transfer(long toId, long amount, long timestamp) {}

    private final long id;
    private final String owner;
    private long balance;

    // Last 50 outgoing transfers, kept in a ring buffer made of primitive arrays.
    // Primitive arrays avoid one object per transfer, so memory use stays small
    // and fixed. They are only allocated on the first outgoing transfer.
    private long[] transferTo;
    private long[] transferAmount;
    private long[] transferTime;
    private int next;   // index the next transfer is written to
    private int count;  // how many slots are filled (max 50)

    public Account(long id, String owner) {
        this.id = id;
        this.owner = owner;
    }

    public long getId() {
        return id;
    }

    public String getOwner() {
        return owner;
    }

    public synchronized long getBalance() {
        return balance;
    }

    synchronized void deposit(long amount) {
        balance += amount;
    }

    synchronized boolean withdraw(long amount) {
        if (balance < amount) {
            return false;
        }
        balance -= amount;
        return true;
    }

    /** Caller must hold this account's lock. */
    void recordOutgoingTransfer(long toId, long amount, long timestamp) {
        if (transferTo == null) {
            transferTo = new long[MAX_TRANSFERS];
            transferAmount = new long[MAX_TRANSFERS];
            transferTime = new long[MAX_TRANSFERS];
        }
        transferTo[next] = toId;
        transferAmount[next] = amount;
        transferTime[next] = timestamp;
        next = (next + 1) % MAX_TRANSFERS; // overwrite the oldest when full
        if (count < MAX_TRANSFERS) {
            count++;
        }
    }

    /** Last outgoing transfers, newest first. Not a getter, so it stays out of the account JSON. */
    synchronized List<Transfer> recentTransfers() {
        List<Transfer> result = new ArrayList<>(count);
        for (int i = 1; i <= count; i++) {
            int index = (next - i + MAX_TRANSFERS) % MAX_TRANSFERS;
            result.add(new Transfer(transferTo[index], transferAmount[index], transferTime[index]));
        }
        return result;
    }
}
