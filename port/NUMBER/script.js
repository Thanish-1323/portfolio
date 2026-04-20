// Generate random number
let randomNumber = Math.floor(Math.random() * 100) + 1;

// Array to store guesses
let guesses = [];

let input = document.getElementById("guessInput");
let button = document.getElementById("guessBtn");
let message = document.getElementById("message");
let attempts = document.getElementById("attempts");

button.addEventListener("click", checkGuess);

function checkGuess(){

let userGuess = Number(input.value);

// validation
if(userGuess < 1 || userGuess > 100 || isNaN(userGuess)){
message.textContent = "⚠ Enter a number between 1 and 100";
return;
}

// store guess
guesses.push(userGuess);

if(userGuess === randomNumber){

message.textContent = "🎉 Correct! You guessed it in " + guesses.length + " attempts.";

setTimeout(resetGame,2000);

}

else if(userGuess > randomNumber){

message.textContent = "📉 Too high! Try again.";

}

else{

message.textContent = "📈 Too low! Try again.";

}

// show attempts
attempts.textContent = "Guesses: " + guesses.join(", ");

input.value = "";
}

function resetGame(){

randomNumber = Math.floor(Math.random() * 100) + 1;
guesses = [];

message.textContent = "🔄 New Game Started!";
attempts.textContent = "";
}