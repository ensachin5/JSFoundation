// ---------------------  number --------------------
const score = 400;
console.log(score);

const balance = new Number(100)
console.log(balance);

console.log(balance.toString.length);
console.log(balance.toFixed(2));

const otherNumber = 123.45678
console.log(otherNumber.toPrecision(3));
console.log(otherNumber.toPrecision(4));

const hunderds = 1000000
console.log(hunderds.toLocaleString());
console.log(hunderds.toLocaleString('en-IN'));

console.log();


// ---------------------  Maths --------------------

console.log(Math)
console.log(Math.abs(-4))     // 4
console.log(Math.round(2.5))   // 3
console.log(Math.round(2.4))   // 2
console.log(Math.round(2.6))   // 3
console.log(Math.ceil(3.1))    // 4
console.log(Math.floor(3.9))   //3 
console.log(Math.min(2,4,6,8,10))
console.log(Math.max(2,4,6,8,10))


console.log(Math.random()); // 0 - 1 ka bich ma value rehati ha
console.log((Math.random() * 10) + 1);
console.log(Math.floor((Math.random() * 10) + 1));

const min = 10;
const max = 20;

console.log(Math.floor(Math.random() * (max - min + 1)) +min)