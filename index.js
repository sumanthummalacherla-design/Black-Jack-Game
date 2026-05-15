let yourCards = [];
let sumel = document.getElementById("sum-el");
let hasBlackJack = false;
let isAlive = false;
let message = document.getElementById("message-el");
let sum=0

function getRandomNumber() {
  let randomNumber = Math.random() * 11;
  let randomNum = Math.floor(randomNumber)+1;
  return randomNum;
}
function startGame() {
  isAlive = true;
  let firstCard = getRandomNumber();
  let secondCard = getRandomNumber();
  yourCards = [firstCard, secondCard];
  sum = firstCard + secondCard;
  sumel.textContent = "SUM: " + sum;
  message.textContent = "You have " + sum + ". Do you want to draw a new card?";
  renderGame();
}
function renderGame() {
    if (sum <= 20) {
  let yourCardsEl = document.getElementById("your-cards");
  yourCardsEl.textContent = "YOUR CARDS: " + yourCards;
    } else if (sum === 21) {
        message.textContent = "Wohoo! You've got Blackjack!";
        hasBlackJack = true;
    } else {
        message.textContent = "You're out of the game!";
        isAlive = false;
    }
}
function newCard() {
    if(isAlive===true && hasBlackJack===false){
        yourCards.push(getRandomNumber());
        sum+=yourCards[yourCards.length-1];
        sumel.textContent="SUM: "+sum;
        message.textContent="You have " + sum + ". Do you want to draw a new card?";
        renderGame();
        console.log(yourCards);
    }
}