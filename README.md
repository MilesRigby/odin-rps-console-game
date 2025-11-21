# odin-rps-console-game; webpage version (see repo history for console game version)
A simple webpage-based rock-paper-scissors simulator

Provides user three options for rock, paper, or scissors, then randoml generates a computer turn.
Compares the player and computer choices according to the standard rules of Rock Paper Scissors.
Each win earns the player a point, with losses granting the computer a point.
The game continues until either the player or computer scores 5 points, and a winner is declared. Scores are then reset for the next game with a full record of past games displayed on the page.

Also contains legacy code from the main branch (console game) allowing the use of alerts to play a single game to a TOTAL of five points (rather than until one player hits five).

The main flaw is the code is non-extensible - new rules for larger rps-style games must be hardcoded.

Game can be played through GitHub Pages at: https://milesrigby.github.io/odin-rps-console-game/index.html
