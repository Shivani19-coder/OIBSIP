
import java.util.Scanner;

public class Main {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        Bank bank = new Bank();

        System.out.println("================================");
        System.out.println("       WELCOME TO ATM");
        System.out.println("================================");

        int attempts = 0;
        Account account = null;

        while (attempts < 3) {

            System.out.print("\nEnter User ID: ");
            String userId = sc.nextLine();

            System.out.print("Enter PIN: ");
            String pin = sc.nextLine();

            account = bank.authenticate(userId, pin);

            if (account != null) {
                System.out.println("\nLogin successful!");
                break;
            }

            attempts++;
            System.out.println("Invalid User ID or PIN!");
            System.out.println("Attempts remaining: " + (3 - attempts));
        }

        if (account != null) {

            ATM atm = new ATM(account, bank, sc);
            atm.showMenu();

        } else {
            System.out.println("\nMaximum login attempts reached.");
            System.out.println("Please try again later.");
        }

        sc.close();
    }
}
