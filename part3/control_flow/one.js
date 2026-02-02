// comparision 
// <, >, <=, >=, ==, !=, ===, !==

// if statement => only true than print
if(2 != 3){
    console.log("executed");
}
console.log("always executed");

// if-else statement
const temp = 40;
if (temp == 40) {
    console.log("is less than 50");
}else{
    console.log("is greater than 50");
}

// block scope
const score = 200
if(score > 100){
    let power = "fly"
    console.log(`user power: ${power}`);
}
// console.log(`user power: ${power}`);

// implicet scope 
const balance = 1000
if(balance > 500) console.log("test"), console.log("test2");


// nested if-else statement
if (balance < 500) {
    console.log("balance is less than 500");
} else if(balance < 750){
    console.log("balance is less than 750");
}else if(balance < 900){
    console.log("balance is less than 900");
}else{
    console.log("balance is less than 1200")
}

// operator if else 
const userloggedIn = true
const debitCard = true
const loggingFromGoogle = false
const loggingFromEmail = true


// && => if all true than print 
if(userloggedIn && debitCard && 2==2){
    console.log("Allow to buy the course");
}

// || =>  aag ek bhi true hai than print 
if(loggingFromEmail || loggingFromGoogle || true){
    console.log("user logged in");   
}

// Nullist coslescing operator (??): null undefined

let var1;
var1 = 5 ?? 10;  // output 5
var1 = null ?? 10;  // output 10
var1 = undefined ?? 20;  // output 20
var1 = null ?? 10 ?? 20;  // output 10


console.log(var1);


// terniary operater
// syntax
// condition ? true : false

const icetea = 100
icetea <= 80 ? console.log("less than 80") : console.log("more than 80");

