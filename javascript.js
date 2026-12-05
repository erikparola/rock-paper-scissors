
// generare un numero intero casuale tra 0 e 2 
// se esce 0 restituisce rock
// se esce 1 restituisce paper
// se esce 2 restituisce scissors 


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


function getHumanChoice () {
    let choice = prompt("Choose between rock, paper or scissors")
    return choice.toLowerCase()
}


let humanScore = 0;
let computerScore = 0;

function playRound (humanChoice, computerChoice){

    if (humanChoice === computerChoice) {
        console.log ("It's a tie!")
    }
    else if (humanChoice === "paper" && computerChoice === "rock" ){
        console.log( "You win! Paper beats rock" )
        humanScore++
    }
    else if (humanChoice === "scissors" && computerChoice === "paper"){
    console.log( "You win! Scissors beats paper")
        humanScore++
}
    
    else if (humanChoice === "rock" && computerChoice === "scissors"){
        console.log ("You win! Rock beats scissors")
        humanScore++
    }
    else {
        console.log (`You lose! ${computerChoice} beats ${humanChoice}`)
        computerScore++
    }
}
 let humanSelection = getHumanChoice();
 let computerSelection = getComputerChoice();

 console.log(`You chose: ${humanSelection}`)
 console.log(`Computer chose: ${computerSelection}`)
 playRound(humanSelection, computerSelection)