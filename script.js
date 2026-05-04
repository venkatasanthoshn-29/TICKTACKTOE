let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameActive = true;

const statusText = document.getElementById("status");
const cells = document.querySelectorAll(".cell");

const winConditions = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell => {
cell.addEventListener("click", cellClick);
});

function cellClick(){

const index = this.dataset.index;

if(board[index] !== "" || !gameActive){
return;
}

board[index] = currentPlayer;
this.innerHTML = currentPlayer;

checkWinner();

}

function checkWinner(){

let roundWon = false;

for(let condition of winConditions){

const a = board[condition[0]];
const b = board[condition[1]];
const c = board[condition[2]];

if(a === "" || b === "" || c === ""){
continue;
}

if(a === b && b === c){
roundWon = true;
break;
}

}

if(roundWon){

statusText.innerHTML = "Player " + currentPlayer + " Wins!";
gameActive = false;
return;

}

if(!board.includes("")){
statusText.innerHTML = "Game Draw!";
gameActive = false;
return;
}

currentPlayer = currentPlayer === "X" ? "O" : "X";
statusText.innerHTML = "Player " + currentPlayer + " Turn";

}

function restartGame(){

board = ["","","","","","","","",""];
gameActive = true;
currentPlayer = "X";

statusText.innerHTML = "Player X Turn";

cells.forEach(cell => cell.innerHTML = "");

}