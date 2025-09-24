const gameBoard = document.getElementById("gameBoard");
const statusText = document.getElementById("statusText");
const restartBtn = document.getElementById("restartBtn");

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

const winningConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

initGame();

function initGame() {
  gameBoard.innerHTML = "";
  options = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
  running = true;

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement("div");
    cell.classList.add("cell");
    cell.setAttribute("data-index", i);
    cell.addEventListener("click", cellClicked);
    gameBoard.appendChild(cell);
  }

  restartBtn.addEventListener("click", initGame);
}

function cellClicked() {
  const index = this.getAttribute("data-index");

  if (options[index] !== "" || !running) return;

  updateCell(this, index);
  checkWinner();
}

function updateCell(cell, index) {
  options[index] = currentPlayer;
  cell.textContent = currentPlayer;
}

function changePlayer() {
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s Turn`;
}

function checkWinner() {
  let roundWon = false;

  for (let i = 0; i < winningConditions.length; i++) {
    const [a, b, c] = winningConditions[i];
    if (options[a] && options[a] === options[b] && options[a] === options[c]) {
      roundWon = true;
      break;
    }
  }

  if (roundWon) {
    statusText.textContent = `Player ${currentPlayer} Wins!`;
    running = false;
  } else if (!options.includes("")) {
    statusText.textContent = "It's a Draw!";
    running = false;
  } else {
    changePlayer();
  }
}
