let computerChoice;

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

