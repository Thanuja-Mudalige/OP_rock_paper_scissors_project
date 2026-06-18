let humanScore=0;
let computerScore=0;

function getComputerChoice(){
 let ComputerNumber=(Math.random().toFixed(2))*100;

 if(ComputerNumber>=0 && ComputerNumber<=33){
    return 'rock';
 }
 else if(ComputerNumber>=34 && ComputerNumber<=66){
    return 'paper';
 }
 else{
    return 'scissors'
 }
}

function getHumanChoice(){
    let humanChoice=prompt("What is your choice?").toLowerCase();
    return humanChoice;
}

function playRound(){
let computerChoice=getComputerChoice();
let humanChoice=getHumanChoice();

if(humanChoice=='paper'&& computerChoice=='scissors'){
    console.log('You loose,Scissor beats paper.');
    computerScore++;
}
else if(humanChoice=='rock'&& computerChoice=='scissors'){
    console.log('You Win,rock beats scissors.');
    humanScore++;
}
else if(humanChoice=='paper'&& computerChoice=='rock'){
    console.log('You Win,paper beats rock.');
    humanScore++;
}
else if(humanChoice=='scissors'&& computerChoice=='rock'){
    console.log('You Loose,rock beats Scissors.');
    computerScore++;
}

else if(humanChoice=='scissors'&& computerChoice=='paper'){
    console.log('You Win, Scissors beats paper.');
    humanScore++;
}
else if(humanChoice=='rock'&& computerChoice=='paper'){
    console.log('You Loose,Paper beats rock.');
    computerScore++;
}

else{
    console.log('It\'s a Tie');
}

}


function playGame(){
    playRound();
    playRound();
    playRound();
    playRound();
    playRound();
    if(humanScore<computerScore)
        console.log('Winner : Computer')
    else
        console.log('Winner : User')

}



playGame();

