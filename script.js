let gameLength = 5;
playGame();

function playGame() {

    // Track game scores
    let humanScore = 0;
    let computerScore = 0;

    // Play for five rounds
    for (let i = 0; i < gameLength; i++) { playRound(); }

    // Tell user final outcome of the game
    if ( humanScore > computerScore ) {console.log(`You won the game! Scores: ${humanScore} - ${computerScore}`)}
    else                              {console.log(`You lost the game! Scores: ${humanScore} - ${computerScore}`)}
    
    // Play a single round of rock-paper-scissors
    function playRound() {

        // Continue until there's a round winner
        while (true) {

            // Get the player and computer's choices of rock, paper, or scissors.
            let humanChoice = getHumanChoice();
            let computerChoice = getComputerChoice();

            switch(humanChoice) {

                // Handle ties
                case computerChoice:
                    console.log("Tie! Play again!");
                    break; // breaks out of switch case, but not function - continues current round

                // Human selects rock
                case "rock":
                    if (computerChoice == "scissors") {             // Wins against scissors
                        console.log("You win! Rock beats scissors");
                        humanScore += 1;
                    } else {                                         // Loses against paper
                        console.log("You lose! Paper beats rock");
                        computerScore += 1;
                    }
                    return; // Round ends regardless of win or loss

                    // Human selects paper
                case "paper":
                    if (computerChoice == "rock") {             // Wins against rock
                        console.log("You win! Paper beats rock");
                        humanScore += 1;
                    } else {                                         // Loses against scissors
                        console.log("You lose! Scissors beats paper");
                        computerScore += 1;
                    }
                    return; // Round ends regardless of win or loss

                // Human selects scissors
                case "scissors":
                    if (computerChoice == "paper") {             // Wins against paper
                        console.log("You win! Scissors beats paper");
                        humanScore += 1;
                    } else {                                         // Loses against rock
                        console.log("You lose! Rock beats scissors");
                        computerScore += 1;
                    }
                    return; // Round ends regardless of win or loss

                default:
                    console.log("ERROR: INVALID EVENT IN playRound()");

            }
        }

    }

}

// Randomly return a string from "rock", "paper", and "scissors"
function getComputerChoice() {

    // Generate number from 0 to 2:
    let optionNum = Math.floor(Math.random()*3);

    // Select return value based on number generated - 1: "rock"; 2 - "paper"; 3 - "scissors".
    switch(optionNum) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
        default:
            console.log("ERROR: UNEXPECTED optionNum VALUE IN getComputerChoice()");
            return;
    }
}

// Get human input for choice - must be either "rock", "paper", or "scissors"
function getHumanChoice() {

    // Continue until user inputs valid option
    while (true) {
        let humanChoice = prompt("Enter rock, paper, or scissors: ").toLowerCase();

        // return chosen option if input valid, otherwise continue
        if (humanChoice === "rock" 
         || humanChoice === "paper" 
         || humanChoice === "scissors") 
        {
            return humanChoice;
        }
    }

}