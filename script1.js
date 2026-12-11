// 1. Select HTML Elements

let cells = document.querySelectorAll(".cell");
let status = document.querySelector("#status");
let resetBtn = document.querySelector("#reset");


// 2. Create Variables

let turnX = true;
let count = 0;
let gameOver = false;


// 3. Winning Patterns

let winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]
];


// 4. Check Winner Function

function checkWinner() {

    for (let pattern of winPatterns) {

        let pos1 = cells[pattern[0]].innerText;
        let pos2 = cells[pattern[1]].innerText;
        let pos3 = cells[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {

            status.innerText = "Player " + pos1 + " Wins!";

            gameOver = true;

            cells.forEach((cell) => {
                cell.disabled = true;
            });

            return true;
        }
    }

    return false;
}


// 5. Click Event

cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        if (gameOver) return;

        if (turnX) {

            cell.innerText = "X";
            turnX = false;

            status.innerText = "Player O's Turn";

        } else {

            cell.innerText = "O";
            turnX = true;

            status.innerText = "Player X's Turn";
        }

        cell.disabled = true;

        count++;

        let winner = checkWinner();


        // Check Draw

        if (!winner && count === 9) {

            status.innerText = "It's a Draw!";

            gameOver = true;
        }

    });

});


// 6. Reset Game

resetBtn.addEventListener("click", () => {

    cells.forEach((cell) => {

        cell.innerText = "";

        cell.disabled = false;

    });

    turnX = true;

    count = 0;

    gameOver = false;

    status.innerText = "Player X's Turn";

});