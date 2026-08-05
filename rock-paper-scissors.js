// Player chooses 
let player = 0;
if (player === 0){
    console.log("Player picked:      Rock");
} 
else if (player === 1){
    console.log("Player picked:      Paper");
}
else {
    console.log("Player picked:      Scissors");
}

// PC elige piedra papel o tijera

let Computer = Math.floor(Math.random() * 3)

if (Computer === 0){
    console.log("Player picked:      Rock");
}

else if(Computer === 1){
    console.log("Player picked:      Paper");
}

else {
    console.log("Player picked:      Scissors");
}

//The final decision!!

if (player === Computer) {
    console.log("Draw");
}

else if (player === 0 && Computer === 1){
    console.log("The player lost!");
}

else if (player === 0 && Computer === 2){
    console.log("The player won!");
}

else if (player === 1 && Computer === 0){
    console.log("The player won!");
}
else if (player === 1 && Computer === 2){
    console.log("The player lost!");
}

else if (player === 2 && Computer === 1){
    console.log("The player won!");
}

else if (player === 2 && Computer === 0){
    console.log("The player lost!");
}
