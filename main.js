let button = document.querySelector("button");
let container = document.querySelector(".container");
let iconOne = document.querySelector("#icon-one");
let iconTwo = document.querySelector("#icon-two");
let h1 = document.querySelector("h1");

let icons = [
  "","fa-solid fa-dice-one","fa-solid fa-dice-two", "fa-solid fa-dice-three","fa-solid fa-dice-four","fa-solid fa-dice-five","fa-solid fa-dice-six",
];


let wins = 0;
let losses = 0;
let totalRolls = 0;


let winsText = document.querySelector("#wins");
let lossesText = document.querySelector("#losses");
let rollsText = document.querySelector("#rolls");


const generateRandomNumber = () => {
  return Math.floor(Math.random() * 6) + 1;
};


const playGame = () => {

  totalRolls++;
  rollsText.innerText = totalRolls;

  let numberOne = generateRandomNumber();
  let numberTwo = generateRandomNumber();

  let total = numberOne + numberTwo;


  iconOne.className = icons[numberOne];
  iconTwo.className = icons[numberTwo];


  iconOne.style.transform = "rotate(220deg)";
  iconTwo.style.transform = "rotate(220deg)";

  setTimeout(() => {
    iconOne.style.transform = "rotate(0deg)";
    iconTwo.style.transform = "rotate(0deg)";
  }, 300);

  
  if (total === 2 || total === 4 || total === 6) {
    wins++;
    winsText.innerText = wins;

    container.style.backgroundColor = "green";
    h1.innerText = "Winner";
  } else if (total === 3 || total === 5 || total === 7) {
    losses++;
    lossesText.innerText = losses;

    container.style.backgroundColor = "red";
    h1.innerText = "Loser";
  } else {
    container.style.backgroundColor = "#FF6700";
    h1.innerText = "Roll Again";
  }


  if (wins >= 5) {
    h1.innerText = " You Won The Match!";
    button.innerText = "Game Over";
  }

  if (losses >= 5) {
    h1.innerText = " You Lost The Match!";
    button.innerText = "Game Over";
  }
};


button.addEventListener("click", playGame);


