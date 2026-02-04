const cells = document.querySelectorAll(".cell");
const resetBtn = document.getElementById("reset");
const resetScoreBtn = document.getElementById("resetScore");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let xScore = 0;
let oScore = 0;

const winningPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

// Handle cell click
cells.forEach((cell, index) => {
  cell.addEventListener("click", () => {
    if (board[index] !== "" || !gameActive) return;

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWinner()) return;

    currentPlayer = currentPlayer === "X" ? "O" : "X";
  });
});

// Check winner
function checkWinner() {
  for (let pattern of winningPatterns) {
    const [a, b, c] = pattern;

    if (
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");

      gameActive = false;

      if (board[a] === "X") {
        xScore++;
        document.getElementById("xScore").textContent = xScore;
      } else {
        oScore++;
        document.getElementById("oScore").textContent = oScore;
      }

      return true;
    }
  }
  return false;
}

// Reset game board only
resetBtn.addEventListener("click", () => {
  board = ["", "", "", "", "", "", "", "", ""];
  gameActive = true;
  currentPlayer = "X";

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("winner");
  });
});

// Reset scores only
resetScoreBtn.addEventListener("click", () => {
  xScore = 0;
  oScore = 0;

  document.getElementById("xScore").textContent = xScore;
  document.getElementById("oScore").textContent = oScore;
});
