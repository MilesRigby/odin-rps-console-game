let gameLength = 5;

// Track game scores
let humanScore = 0;
let computerScore = 0;

const roundResults = document.querySelector("#round-results");

const scoreDisplay = document.querySelector("#scores");

playGameWebsite();

function playGameWebsite() {
    const rockBtn = document.querySelector("#rock");
    const paperBtn = document.querySelector("#paper");
    const scissorsBtn = document.querySelector("#scissors");

    rockBtn.addEventListener('click', () => buttonRound("rock"));
    paperBtn.addEventListener('click', () => buttonRound("paper"));
    scissorsBtn.addEventListener('click', () => buttonRound("scissors"));
}

function buttonRound(humanChoice){ 
    evaluateRound(humanChoice, getComputerChoice()); 
    if (humanScore >= 5 || computerScore >= 5) { 
        finalOutcome();
        humanScore = 0;
        computerScore = 0;
    }
}

function playGameConsole() {

    // Play for five rounds
    for (let i = 0; i < gameLength; i++) { playRound(); }

    finalOutcome();
    
    // Play a single round of rock-paper-scissors
    function playRound() {
        let roundEnded = false;

        // Continue until there's a round winner
        while (!roundEnded) {

            // Get the player and computer's choices of rock, paper, or scissors.
            let humanChoice = getHumanChoice();
            let computerChoice = getComputerChoice();

            roundEnded = evaluateRound(humanChoice, computerChoice);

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

function evaluateRound(humanChoice, computerChoice) {
    switch(humanChoice) {

        // Handle ties
        case computerChoice:
            displayInfo("Tie! Play again!");
            return false; // breaks out of switch case, but not function - continues current round

        // Human selects rock
        case "rock":
            if (computerChoice == "scissors") {             // Wins against scissors
                displayInfo("You win! Rock beats scissors");
                humanScore += 1;
                updateScores();
            } else {                                         // Loses against paper
                displayInfo("You lose! Paper beats rock");
                computerScore += 1;
                updateScores();
            }
            return true; // Round ends regardless of win or loss

        // Human selects paper
        case "paper":
            if (computerChoice == "rock") {             // Wins against rock
                displayInfo("You win! Paper beats rock");
                humanScore += 1;
                updateScores();
            } else {                                         // Loses against scissors
                displayInfo("You lose! Scissors beats paper");
                computerScore += 1;
                updateScores();
            }
            return true; // Round ends regardless of win or loss

        // Human selects scissors
        case "scissors":
            if (computerChoice == "paper") {             // Wins against paper
                displayInfo("You win! Scissors beats paper");
                humanScore += 1;
                updateScores();
            } else {                                         // Loses against rock
                displayInfo("You lose! Rock beats scissors");
                computerScore += 1;
                updateScores();
            }
            return true; // Round ends regardless of win or loss

        default:
            displayInfo("ERROR: INVALID EVENT IN evaluateRound()")

    }
}

function updateScores() {
    scoreDisplay.textContent = `You: ${humanScore} - Computer: ${computerScore}`;
}

function displayInfo(info){
    const infoItem = document.createElement("span");
    infoItem.textContent = info;
    roundResults.appendChild(infoItem);
}

function finalOutcome(){
    // Tell user final outcome of the game
    if ( humanScore > computerScore ) {displayInfo(`You won the game! Scores: ${humanScore} - ${computerScore}`)}
    else                              {displayInfo(`You lost the game! Scores: ${humanScore} - ${computerScore}`)}
}