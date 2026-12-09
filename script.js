
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart");const resetScoresButton = document.getElementById("reset-scores");


const scoreXText = document.getElementById("score-x");
const scoreOText = document.getElementById("score-o");
const drawScoreText = document.getElementById("draw-score");

let scoreX = 0;
let scoreO = 0;
let drawScore = 0;

let currentPlayer = "X";
let gameActive = true;
let gameState = ["", "", "", "", "", "", "", "", ""];


function handleCellClick(event) {
    const clickedCell = event.target;
    const clickedIndex = Array.from(cells).indexOf(clickedCell);

    if (gameState[clickedIndex] !== "" || !gameActive) {
        return;
    }

    
gameState[clickedIndex] = currentPlayer;
clickedCell.textContent = currentPlayer;

checkWinner();

if (!gameActive) {
    return;
}

currentPlayer = currentPlayer === "X" ? "O" : "X";

statusText.textContent = `Player ${currentPlayer}'s turn`;

}

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

function restartGame() {
    currentPlayer = "X";
    gameActive = true;
    gameState = ["", "", "", "", "", "", "", "", ""];

    statusText.textContent = "Player X's turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}

restartButton.addEventListener("click", restartGame);
function endGame(message) {
    gameActive = false;
    statusText.textContent = message;
}


const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];

function checkWinner() {
    for (const condition of winningConditions) {
        const [a, b, c] = condition;

        if (
    gameState[a] !== "" &&
    gameState[a] === gameState[b] &&
    gameState[b] === gameState[c]
) {
    if (gameState[a] === "X") {
        scoreX++;
    } else {
        scoreO++;
    }

    updateScoreboard();

    endGame(`Player ${gameState[a]} wins!`);
    return;
}
    }
}


function updateScoreboard() {
    scoreXText.textContent = scoreX;
    scoreOText.textContent = scoreO;
    drawScoreText.textContent = drawScore;
}

function resetScores() {
    scoreX = 0;
    scoreO = 0;
    drawScore = 0;

    updateScoreboard();
}
resetScoresButton.addEventListener("click", resetScores);