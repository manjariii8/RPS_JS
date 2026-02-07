let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const genCompChoice = () => {
    const options = ["rock","paper", "scissors"];
    const randomIdx = Math.floor(Math.random() * 3); //want random number range of 0 to 2 , so multiply by 3 (just greater than last range)
    return options[randomIdx]; //compChoice
}
const playGame = (userChoice) => {
    //Generate computer choice
    const compChoice = genCompChoice();

    if(userChoice === compChoice) {
        //Draw Game
        drawGame();
    }else {
        let userWin = true;
        if(userChoice === "rock") {
            //(compChoice)=>scissors, paper
            userWin = compChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            //(compChoice)=>rock, scissors
            userWin = compChoice === "scissors" ? false : true;
        }else {
            //(compChoice)=>rock, paper 
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin,userChoice,compChoice);
    }
};

const drawGame = () => {
    msg.innerText = "Game Draw! Play again.";
}
const showWinner = (userWin,userChoice,compChoice) => {
    if(userWin) {
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText = `Yes, You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "#6E8772";
    }else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `Shit, You lose. ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "#A37A74";
    }
};
choices.forEach((choice)=>{
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});