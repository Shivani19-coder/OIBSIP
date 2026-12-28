
public class Account {

    private String userId;
    private String pin;
    private String accountHolder;
    private double balance;

    public Account(String userId, String pin,
                   String accountHolder, double balance) {
        this.userId = userId;
        this.pin = pin;
        this.accountHolder = accountHolder;
        this.balance = balance;
    }

    public boolean validateLogin(String enteredId, String enteredPin) {
        return userId.equals(enteredId) && pin.equals(enteredPin);
    }

    public String getAccountHolder() {
        return accountHolder;
    }
    public String getUserId() {
    return userId;
}

    public double getBalance() {
        return balance;
    }

    public void deposit(double amount) {
        if (amount > 0) {
            balance += amount;
        }
    }

    public boolean withdraw(double amount) {
        if (amount > 0 && amount <= balance) {
            balance -= amount;
            return true;
        }
        return false;
    }

    public boolean transfer(double amount, Account receiver) {
        if (amount > 0 && amount <= balance && receiver != null) {
            balance -= amount;
            receiver.deposit(amount);
            return true;
        }
        return false;
    }
}

