let score = 102;
let bonus = 25;

let totalScore = score + bonus;

//normal

let addition = 4 + 5;
let subtract = 9 - 3;
let mult = 3 * 5;
let divi = 8 / 2;
let reminder = 9 % 2;
let expo = 2 ** 3;

// inc/dec

let myscore = 110;
myscore++;

let credits = 56;
credits--;

// Comparion operation

console.log(2 > 1)
console.log(2 >= 1)
console.log(2 < 1)
console.log(2 == 1)
console.log(2 != 1)

console.log("2" > 1)
console.log("02" > 1)

console.log(null > 0)
console.log(null >= 0)
console.log(null == 0)

console.log(undefined > 0)
console.log(undefined >= 0) 
console.log(undefined == 0)

console.log("2" === 2);

// logical operation

// && -> and
// || -> or
// ! -> reverse

let isLoggedin = true;
let ispaid = true;

console.log(isLoggedin && ispaid);

let isEmailuser = true;
let isGoogleuser = false;

console.log(isEmailuser || isGoogleuser);


console.log(num1 == num2); //true
console.log(num1 != num3); // true
console.log(num1 > num3); // true
console.log(num1 < num3); // true

// precedence operator

let precedence = ((2 * (3 + 2)) - 1);
console.log(precedence);

// assingnment operator

let ass= 10 + 11;
let value = 10;
// value = value + 5
value += 5;
console.log(value);
