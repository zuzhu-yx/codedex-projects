let mathRandom = Math.random()
let answer = Math.floor(mathRandom * 9);

console.log(mathRandom);
console.log(answer);

const question = "Am I going to find work this week?";
console.log("Question:       " + question)

if (answer === 0){
    console.log("Answer:   Yes - definitely.");
} 

else if (answer === 1){
    console.log("Answer:   It is decidedly so.");
} 

else if (answer === 2){
    console.log("Answer:   Without a doubt.");
} 

else if (answer === 3){
    console.log("Reply hazy, try again.");
} 

else if (answer === 4){
    console.log("Answer:   Ask again later.");
} 

else if (answer === 5){
    console.log("Better not tell you now.");
} 

else if (answer === 6){
    console.log("Answer:   My sources say no.");
} 

else if (answer === 7){
    console.log("Answer:   Outlook not so good.");
} 

else {
    console.log("Answer:   Very doubtful.");
} 