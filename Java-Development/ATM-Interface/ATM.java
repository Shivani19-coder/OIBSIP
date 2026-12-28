
import java.util.ArrayList;
import java.util.Scanner;

public class ATM {

    private Account account;
    private Bank bank;
    private Scanner sc;
    private ArrayList<Transaction> history;

    public ATM(Account account, Bank bank, Scanner sc) {
        this.account = account;
        this.bank = bank;
        this.sc = sc;
        this.history = new ArrayList<>();
    }

    public void showMenu() {

        boolean running = true;

        while (running) {

            System.out.println("\n========== ATM MENU ==========");
            System.out.println("Welcome, " + account.getAccountHolder());
            System.out.println("1. Transaction History");
            System.out.println("2. Withdraw");
            System.out.println("3. Deposit");
            System.out.println("4. Transfer");
            System.out.println("5. Check Balance");
            System.out.println("6. Quit");
            System.out.print("Enter your choice: ");

            String choice = sc.nextLine();

            switch (choice) {

                case "1":
                    showHistory();
                    break;

                case "2":
                    withdraw();
                    break;

                case "3":
                    deposit();
                    break;

                case "4":
                    transfer();
                    break;

                case "5":
                    System.out.printf("Current Balance: Rs. %.2f%n",
                            account.getBalance());
                    break;

                case "6":
                    running = false;
                    System.out.println("Thank you for using ATM!");
                    break;

                default:
                    System.out.println("Invalid choice!");
            }
        }
    }

    private void showHistory() {

        System.out.println("\n======= TRANSACTION HISTORY =======");

        if (history.isEmpty()) {
            System.out.println("No transactions available.");
            return;
        }

        for (Transaction transaction : history) {
            System.out.println(transaction.getDetails());
        }
    }

    private void withdraw() {

        System.out.print("Enter withdrawal amount: ");

        try {
            double amount = Double.parseDouble(sc.nextLine());

            if (account.withdraw(amount)) {
                history.add(new Transaction("Withdrawal", amount));
                System.out.println("Withdrawal successful!");
                System.out.println("Remaining Balance: Rs. "
                        + account.getBalance());
            } else {
                System.out.println("Invalid amount or insufficient balance.");
            }

        } catch (NumberFormatException e) {
            System.out.println("Please enter a valid amount.");
        }
    }

    private void deposit() {

        System.out.print("Enter deposit amount: ");

        try {
            double amount = Double.parseDouble(sc.nextLine());

            if (amount > 0) {
                account.deposit(amount);
                history.add(new Transaction("Deposit", amount));
                System.out.println("Deposit successful!");
                System.out.println("Updated Balance: Rs. "
                        + account.getBalance());
            } else {
                System.out.println("Amount must be greater than zero.");
            }

        } catch (NumberFormatException e) {
            System.out.println("Please enter a valid amount.");
        }
    }

    private void transfer() {

        System.out.print("Enter receiver User ID: ");
        String receiverId = sc.nextLine();

        Account receiver = bank.findByUserId(receiverId);

        if (receiver == null || receiver == account) {
            System.out.println("Invalid receiver account!");
            return;
        }

        System.out.print("Enter transfer amount: ");

        try {
            double amount = Double.parseDouble(sc.nextLine());

            if (account.transfer(amount, receiver)) {
                history.add(new Transaction("Transfer to " + receiverId, amount));
                System.out.println("Transfer successful!");
                System.out.println("Remaining Balance: Rs. "
                        + account.getBalance());
            } else {
                System.out.println("Invalid amount or insufficient balance.");
            }

        } catch (NumberFormatException e) {
            System.out.println("Please enter a valid amount.");
        }
    }
}
