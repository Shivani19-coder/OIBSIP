
import java.util.Random;
import java.util.Scanner;

public class NumberGuessingGame {

    public static void main(String[] args) {

        Scanner sc = new Scanner(System.in);
        Random random = new Random();

        int totalRounds = 0;
        int wins = 0;
        int losses = 0;

        System.out.println("================================");
        System.out.println("     NUMBER GUESSING GAME");
        System.out.println("================================");

        boolean playAgain = true;

        while (playAgain) {

            int secretNumber = random.nextInt(100) + 1;
            int attempts = 0;
            boolean guessedCorrectly = false;

            System.out.println("\nGuess a number between 1 and 100.");
            System.out.println("You have maximum 7 attempts.");

            while (attempts < 7) {

                System.out.print("\nEnter your guess: ");
                String input = sc.nextLine();

                int guess;

                try {
                    guess = Integer.parseInt(input);
                } catch (NumberFormatException e) {
                    System.out.println("Please enter a valid number!");
                    continue;
                }

                if (guess < 1 || guess > 100) {
                    System.out.println("Enter a number between 1 and 100.");
                    continue;
                }

                attempts++;

                if (guess == secretNumber) {
                    System.out.println("Correct! You guessed the number.");
                    System.out.println("Attempts used: " + attempts);
                    guessedCorrectly = true;
                    wins++;
                    break;
                } else if (guess < secretNumber) {
                    System.out.println("Too low! Try a higher number.");
                } else {
                    System.out.println("Too high! Try a lower number.");
                }

                System.out.println("Attempts remaining: " + (7 - attempts));
            }

            if (!guessedCorrectly) {
                System.out.println("\nGame over!");
                System.out.println("The correct number was: " + secretNumber);
                losses++;
            }

            totalRounds++;

            System.out.print("\nDo you want to play again? (yes/no): ");
            String answer = sc.nextLine().trim();

            playAgain = answer.equalsIgnoreCase("yes");
        }

        System.out.println("\n========== FINAL SCORE ==========");
        System.out.println("Total Rounds: " + totalRounds);
        System.out.println("Wins: " + wins);
        System.out.println("Losses: " + losses);
        System.out.println("Thanks for playing!");

        sc.close();
    }
}
