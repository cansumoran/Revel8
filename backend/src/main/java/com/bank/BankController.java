package com.bank;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;
import java.util.List;

@RestController
@RequestMapping("/api")
public class BankController {

    public record CreateAccountRequest(String owner) {}
    public record AmountRequest(long amount) {}
    public record TransferRequest(long fromId, long toId, long amount) {}

    private final AccountService service;

    public BankController(AccountService service) {
        this.service = service;
    }

    @GetMapping("/accounts")
    public Collection<Account> getAccounts() {
        return service.getAll();
    }

    @PostMapping("/accounts")
    @ResponseStatus(HttpStatus.CREATED)
    public Account createAccount(@RequestBody CreateAccountRequest request) {
        return service.create(request.owner());
    }

    @PostMapping("/accounts/{id}/deposit")
    public Account deposit(@PathVariable long id, @RequestBody AmountRequest request) {
        return service.deposit(id, request.amount());
    }

    @PostMapping("/accounts/{id}/withdraw")
    public Account withdraw(@PathVariable long id, @RequestBody AmountRequest request) {
        return service.withdraw(id, request.amount());
    }

    @GetMapping("/accounts/{id}/transfers")
    public List<Account.Transfer> getTransfers(@PathVariable long id) {
        return service.getRecentTransfers(id);
    }

    @PostMapping("/transfers")
    public void transfer(@RequestBody TransferRequest request) {
        service.transfer(request.fromId(), request.toId(), request.amount());
    }
}
