const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const restartBtn = document.getElementById('restart');
const heading = document.getElementById("heading");
const originalHeadingText = heading.textContent;

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const winConditions = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function handleCellClick(e) {
  const index = e.target.getAttribute("data-index");
  if (board[index] !== "" || !gameActive) return;

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  const winningCombo = checkWinner();
  if (winningCombo) {
    statusText.textContent = `Player ${currentPlayer} wins!`;
    heading.textContent = `Player ${currentPlayer} wins!`;
    gameActive = false;

    winningCombo.forEach(i => {
      cells[i].classList.add("win-line");
    });

  } else if (board.includes("")) {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s turn`;
  } else {
    statusText.textContent = "It's a draw!";
    heading.textContent = "It's a draw!";
    gameActive = false;
  }
}

function checkWinner() {
  for (let condition of winConditions) {
    const [a, b, c] = condition;
    if (board[a] && board[a] === board[b] && board[b] === board[c]) {
      return condition; 
    }
  }
  return null;
}

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = `Player X's turn`;
  heading.textContent = originalHeadingText;
  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("win-line");
  });
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
restartBtn.addEventListener("click", restartGame);

restartBtn.addEventListener("mouseenter", () => {
  restartBtn.style.transform = "scale(1.2)";
});

restartBtn.addEventListener("mouseleave", () => {
  restartBtn.style.transform = "scale(1)";
});
