let userScore = 0; 
let compScore = 0; 
let choices = document.querySelectorAll(".one"); 
let msg = document.querySelector("#msg"); 
let userScorePara = document.querySelector("#user-score"); 
let compScorePara = document.querySelector("#comp-score"); 
let genComputerChoice = () => { 
    let option = ["rock", "paper", "scissors"]; 
    let randIdx = Math.floor(Math.random() * 3); 
    return option[randIdx]; 
}; 
let drawGame = () => { 
    msg.innerHTML = "Game was Draw. Play again."; 
    msg.style.color = "#081b31"; 
}; 
let showWinner = (userWin, userChoice, compChoice) => { 
    if (userWin) { 
        userScore++; 
        userScorePara.innerHTML = userScore; 
        msg.innerHTML = `You win! Your ${userChoice} beats ${compChoice}`; 
        msg.style.color = "green"; 
    } else { 
        compScore++; 
        compScorePara.innerHTML = compScore; 
        msg.innerHTML = `You lost! ${compChoice} beats your ${userChoice}`; 
        msg.style.color = "red"; 
    } 
}; 
let playGame = (userChoice) => { console.log("user choice = ", userChoice); 
    let compChoice = genComputerChoice(); 
    console.log("comp choice = ", compChoice); 
    if (userChoice === compChoice) { 
        drawGame(); 
    } else { 
        let userWin = true; 
        if (userChoice === "rock") { 
            userWin = compChoice === "paper" ? false : true; 
        } 
        else if (userChoice === "paper") { 
            userWin = compChoice === "scissors" ? false : true; 
        } 
        else { 
            userWin = compChoice === "rock" ? false : true; 
        } 
        showWinner(userWin, userChoice, compChoice); 
    } 
}; 
choices.forEach((choice) => { 
    choice.addEventListener("click", () => { 
        let id = choice.getAttribute("id"); 
        let userChoice; 
        if (id === "aa") { 
            userChoice = "rock"; 
        } 
        else if (id === "cc") { 
            userChoice = "paper"; 
        } 
        else if (id === "bb") {
             userChoice = "scissors"; 
            } playGame(userChoice); 
        }); 
    });