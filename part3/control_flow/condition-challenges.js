// cheching the no is greater than other no

let num1 = 5;
let num2 = 8;

console.log("I am upper code");

if (num1 > num2){
    console.log("num1 is greater than num2");
} else{
    console.log("num1 is smaller than num2");
}
console.log("I am lower code");

// cheching the string is same or not

let usernane = "chai";
let anotherusernane = "chai";

if(usernane == anotherusernane){
    console.log("pick another username");
}else{
    console.log("you can pick this username");
}

//  checking a variable is number or not

let score = 41;

if(typeof(score) === 'number'){
    console.log("yeap,this is a number");
}else{
    console.log("this is a not number");
}

// cheaking a boolean value is true or false

let TeaisReady = false;

if(TeaisReady){
    console.log("Tea is ready");
}else{
    console.log("Tea is not ready");
}

// checking a array is empty or not

let iteam = [];

console.log(iteam.length);

if(iteam == 0){
    console.log("array is empty");
}else
    console.log("array is not empty");