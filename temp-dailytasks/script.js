let choices = ["rock", "paper", "scissor"];
let humanScore = 0;
let computerScore = 0;
let tie = 0;
let userInput = prompt("Enter: Rock, Paper, Scissor").toLowerCase();

function computerChoice() {
  let indexNo = Math.floor(Math.random() * 3);
  return choices[indexNo];
}

function playGame() {
  let choice = computerChoice();
  console.log(`User Chooses: ${userInput}`);
  console.log(`Computer Choose: ${choice}`);

  if (
    (userInput === "rock" && choice === "scissor") ||
    (userInput === "Paper" && choice === "rock") ||
    (userInput === "scissor" && choice === "paper")
  ) {
    return `User Wins`;
  } else if (userInput === choice) {
    return `It's a Tie`;
  } else {
    return `You Lose!`;
  }
}

function playRound() {
  for (let i = 0; i < 5; i++) {
    const roundResult = playGame();
    if (roundResult === `User Wins`) {
      humanScore++;
    } else if (roundResult === `You Lose!`) {
      computerScore++;
    } else tie++;
    console.log(`Result: ${roundResult}`);
    console.log(`You: ${humanScore}, Computer: ${computerScore}, Tie: ${tie}`);
    console.log(`-----------------`);
    console.log(`-----------------`);
  }

  if (humanScore > computerScore) console.log("Overall Winner: Rohan!");
  else if (computerScore > humanScore) console.log(`Overall Winner: Computer `);
  else console.log(`Overall: It's a Draw!`);
}

playRound();
