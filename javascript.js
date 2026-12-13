function getRandomInt(max) {
    return Math.floor(Math.random() * max)
}

function getComputerChoice(){
    let choice = getRandomInt(3)
    if( choice === 0){
        return "rock"
    }
    else if (choice === 1){
        return "paper"
    }

    else {
        return "scissors"
    }
}






 
    let humanScore = 0;
let computerScore = 0;

function playRound (humanChoice, computerChoice){

    if (humanChoice === computerChoice) {
        risultati.textContent = "It's a tie!"
    }
    else if (humanChoice === "paper" && computerChoice === "rock" ){
        risultati.textContent = "You win! Paper beats rock" 
        humanScore++
    }
    else if (humanChoice === "scissors" && computerChoice === "paper"){
    risultati.textContent = "You win! Scissors beats paper"
        humanScore++
}
    
    else if (humanChoice === "rock" && computerChoice === "scissors"){
        risultati.textContent = "You win! Rock beats scissors"
        humanScore++
    }
    else {
        risultati.textContent = `You lose! ${computerChoice} beats ${humanChoice}`
        computerScore++
    }
    punteggioUmano.textContent = humanScore
    punteggiocomputer.textContent = computerScore

    if (humanScore === 5){
        risultati.textContent = "You won the game!"
    }
    if (computerScore === 5) {
        risultati.textContent = "You lost the game!"
    }
    if (humanScore === 5 || computerScore === 5){
        rockButton.disabled = true
        paperButton.disabled = true
        scissorsButton.disabled = true
    }
}
    

const rockButton = document.querySelector("#rock")
const paperButton = document.querySelector("#paper")
const scissorsButton = document.querySelector("#scissors")

rockButton.addEventListener("click", function(){
    playRound("rock", getComputerChoice())
})

paperButton.addEventListener("click", function(){
    playRound("paper", getComputerChoice())
})
scissorsButton.addEventListener("click", function(){
    playRound("scissors", getComputerChoice())
})

const risultati = document.querySelector("#results")

const punteggioUmano = document.querySelector("#human-score")
const punteggiocomputer = document.querySelector("#computer-score")

