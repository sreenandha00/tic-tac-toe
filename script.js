
// Get HTML elements
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

// Store the game board
let board = ["", "", "", "", "", "", "", "", ""];

// Starting player
let currentPlayer = "X";

// Track whether the game has ended
let gameActive = true;

// All possible winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


// 1. Handle player moves
function handleCellClick(event) {

    const clickedCell = event.target;

    const index = clickedCell.dataset.index;

    // Prevent selecting an occupied cell
    if (board[index] !== "" || !gameActive) {
        return;
    }

    // Store the player's move
    board[index] = currentPlayer;

    // Display X or O
    clickedCell.textContent = currentPlayer;

    // Add different colors for X and O
    clickedCell.classList.add(
        currentPlayer.toLowerCase()
    );

    // Check whether the player has won
    if (checkWinner()) {
        statusText.textContent =
            "Player " + currentPlayer + " Wins! 🎉";

        gameActive = false;
        return;
    }

    // Check whether the game is a draw
    if (checkDraw()) {
        statusText.textContent = "It's a Draw! 🤝";

        gameActive = false;
        return;
    }

    // Switch to the other player
    switchPlayer();
}


// 2. Check winning combinations
function checkWinner() {

    for (let combination of winningCombinations) {

        const [a, b, c] = combination;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {

            // Highlight the winning cells
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            return true;
        }
    }

    return false;
}


// 3. Check for a draw
function checkDraw() {

    return board.every(cell => cell !== "");

}


// 4. Switch between players
function switchPlayer() {

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
        "Player " + currentPlayer + "'s Turn";
}


// 5. Restart the game
function restartGame() {

    // Clear the board array
    board = ["", "", "", "", "", "", "", "", ""];

    // Reset the starting player
    currentPlayer = "X";

    // Allow players to play again
    gameActive = true;

    // Clear every game cell
    cells.forEach(cell => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });

    // Reset the status message
    statusText.textContent = "Player X's Turn";
}


// 6. Add click event listeners to cells
cells.forEach(cell => {

    cell.addEventListener("click", handleCellClick);

});


// 7. Add click event to restart button
restartBtn.addEventListener("click", restartGame);
