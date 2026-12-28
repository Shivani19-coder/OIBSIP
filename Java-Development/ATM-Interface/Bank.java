import java.util.ArrayList;

public class Bank {

    private ArrayList<Account> accounts;

    public Bank() {
        accounts = new ArrayList<>();

        // Demo accounts
        accounts.add(new Account("user101", "1234", "Rahul", 10000));
        accounts.add(new Account("user102", "5678", "Aman", 8000));
    }

    public Account findAccount(String userId) {
        for (Account account : accounts) {
            if (account.validateLogin(userId, getPinForSearch(userId))) {
                return account;
            }
        }
        return null;
    }

    private String getPinForSearch(String userId) {
        // Account lookup is handled separately in authenticate().
        return "";
    }

    public Account authenticate(String userId, String pin) {
        for (Account account : accounts) {
            if (account.validateLogin(userId, pin)) {
                return account;
            }
        }
        return null;
    }

    public Account findByUserId(String userId) {
    for (Account account : accounts) {
        if (account.getUserId().equals(userId)) {
            return account;
        }
    }
    return null;
}

    public ArrayList<Account> getAccounts() {
        return accounts;
    }
}
