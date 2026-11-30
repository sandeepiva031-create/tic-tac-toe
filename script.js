let turn = "X";
let gameOver = false;

let boxes = document.getElementsByClassName("box");
let winText = document.getElementById("winner");

for (let i = 0; i < boxes.length; i++) {
    boxes[i].addEventListener("click", function() {
        if (boxes[i].innerText == "" && gameOver == false) {
            boxes[i].innerText = turn;
            checkWin();
            if (turn == "X") {
                turn = "O";
            } else {
                turn = "X";
            }
        }
    });
}

function checkWin() {
    let b0 = document.getElementById("0").innerText;
    let b1 = document.getElementById("1").innerText;
    let b2 = document.getElementById("2").innerText;
    let b3 = document.getElementById("3").innerText;
    let b4 = document.getElementById("4").innerText;
    let b5 = document.getElementById("5").innerText;
    let b6 = document.getElementById("6").innerText;
    let b7 = document.getElementById("7").innerText;
    let b8 = document.getElementById("8").innerText;

    if (b0 != "" && b0 == b1 && b1 == b2) {
        winText.innerText = b0 + " wins!";
        gameOver = true;
    } else if (b3 != "" && b3 == b4 && b4 == b5) {
        winText.innerText = b3 + " wins!";
        gameOver = true;
    } else if (b6 != "" && b6 == b7 && b7 == b8) {
        winText.innerText = b6 + " wins!";
        gameOver = true;
    } else if (b0 != "" && b0 == b3 && b3 == b6) {
        winText.innerText = b0 + " wins!";
        gameOver = true;
    } else if (b1 != "" && b1 == b4 && b4 == b7) {
        winText.innerText = b1 + " wins!";
        gameOver = true;
    } else if (b2 != "" && b2 == b5 && b5 == b8) {
        winText.innerText = b2 + " wins!";
        gameOver = true;
    } else if (b0 != "" && b0 == b4 && b4 == b8) {
        winText.innerText = b0 + " wins!";
        gameOver = true;
    } else if (b2 != "" && b2 == b4 && b4 == b6) {
        winText.innerText = b2 + " wins!";
        gameOver = true;
    } else if (b0 != "" && b1 != "" && b2 != "" && b3 != "" && b4 != "" && b5 != "" && b6 != "" && b7 != "" && b8 != "") {
        winText.innerText = "Match Draw!";
        gameOver = true;
    }
}

function resetGame() {
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].innerText = "";
    }
    winText.innerText = "";
    turn = "X";
    gameOver = false;
}