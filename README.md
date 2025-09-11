# odin-rps-console-game
A simple console-based rock-paper-scissors simulator

Takes in a user turn, ensuring a valid option is selected, and randomly generates a computer turn.
Compares the resulting strings according to the standard rules of Rock Paper Scissors.
Each win earns the player a point, with lossess granting the computer a point.
The game continues until five total points are scored, and a winner is declared with final scores displayed.

The main flaw is the code is non-extensible - new rules for larger rps-style games must be hardcoded.