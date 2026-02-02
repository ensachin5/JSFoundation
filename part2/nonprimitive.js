// object

// let
const usernane = {
    firstname : "sachin",
    isLoggedIn : true,
    'mid name' : "Navratan" 
};
usernane.firstname = "Mr. S";
usernane.lastname = "yadav";

console.log(usernane);
console.log(usernane.firstname);
console.log(usernane["mid name"]);
console.log(typeof(usernane));

let today = new Date();
console.log(today);

// array
let heros = ["a","b","c", true, 1]
console.log(heros);
console.log(heros[0]);
console.log(heros[1]);
console.log(heros[2]);
console.log(heros[3]);
console.log(heros[4]);

// function 
const myFuntion = function(){
    console.log("Hello") 
} 

// typecasting
let isValue = "2abc";
console.log(typeof isValue);
console.log(typeof (isValue));

console.log(typeof Number(isValue));

let value = Number(isValue)
console.log(typeof Number(value));
console.log(value);


console.log(Number(null));
console.log(Number(undefined));
console.log(Number(Boolean));
console.log(Number(true));

// "33" => 33
// "33abc" => NaN
// true => 1 ; false => 0

let isPass = 1

let booleanIsPass = Boolean(isPass)
console.log(booleanIsPass)

// 1 => true ; 0 => false
// "" => 0
// "sachin" => 1