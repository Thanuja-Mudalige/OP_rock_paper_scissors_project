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



function playRound(humanChoice){
   if (humanScore >= 5 || computerScore >= 5) {
        return;
    }
    
let computerChoice=getComputerChoice();
let resaultdisplay=document.querySelector('.resault');

if(humanChoice=='paper'&& computerChoice=='scissors'){
    resaultdisplay.innerText='You loose,Scissor beats paper.';
    computerScore++;
}
else if(humanChoice=='rock'&& computerChoice=='scissors'){
    resaultdisplay.innerText='You Win,rock beats scissors.';
    humanScore++;
}
else if(humanChoice=='paper'&& computerChoice=='rock'){
    resaultdisplay.innerText='You Win,paper beats rock.';
    humanScore++;
}
else if(humanChoice=='scissors'&& computerChoice=='rock'){
    resaultdisplay.innerText='You Loose,rock beats Scissors.';
    computerScore++;
}

else if(humanChoice=='scissors'&& computerChoice=='paper'){
    resaultdisplay.innerText='You Win, Scissors beats paper.';
    humanScore++;
}
else if(humanChoice=='rock'&& computerChoice=='paper'){
    resaultdisplay.innerText='You Loose,Paper beats rock.';
    computerScore++;
}

else{
    resaultdisplay.innerText='It\'s a Tie';
}
document.querySelector('.score').innerText=`Human Score :${humanScore} | Computer Score :${computerScore}`;
console.log(humanScore, computerScore);
document.querySelector('.winner').innerText=playGame(humanScore,computerScore);
}


function playGame(humanScore,computerScore){
    if(humanScore>=5 || computerScore>=5){
        if(humanScore>=5){
            return `Winner : User`;
        }
        else
            return `Winner: Computer`;
    }
    return '';
}

let rpsButtons=document.querySelector('.buttons');
rpsButtons.addEventListener('click',(e)=>{
    let target=e.target;
switch(target.id){
    case 'rock':
        playRound('rock');
        break;
    case 'paper':
        playRound('paper');
        break;
    case 'scissor':
        playRound('scissors');
        break;
}
    
})







