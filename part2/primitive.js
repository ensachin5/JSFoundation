//primitive data type 
// number

let balance = 120;
let anotherBalance = new Number(120);

console.log(balance);
console.log(anotherBalance);
console.log(anotherBalance.valueOf());  //valueofbvcxzxszax => Returns the primitive value of the specified object.

console.log(typeof balance);  //Number
console.log(typeof anotherBalance);  //object

// boolean

let isActive = true;
let isReallyActive = new Boolean(true);
console.log(+true); // 1
console.log(+""); // 0



// null and undefined

let firstname = null;
let lastname = undefined;
console.log(firstname);
console.log(lastname);

// string

let myString = "Hola";
let myStringOne = 'hello';
let username = 'sachin';
let oldGreet = username + " " + "hitesh"
let greetMessage = `Hello ${username}`;
let value = `value is ${2 * 2}`;
console.log(oldGreet);
console.log(greetMessage);
console.log(value);

 const getname = new String("Hitesh-sc");

 console.log(getname[0]);
 console.log(getname.__proto__);
 
 console.log(getname.length);
 console.log(getname.toUpperCase());
 console.log(getname.charAt(2));
 console.log(getname.indexOf(2));

 const newString = getname.substring(0, 4);
 console.log(newString)
 
 const antherString = getname.slice(-8 , 4);
 console.log(antherString)
 
 const newStringOne = "     hitesh     ";
 console.log(newStringOne)
 console.log(newStringOne.trim())

 const url = "https://hitesh.com/hitesh20%choudhary";
 console.log(url.replace('20%', '-'))
 
 console.log(url.includes("hitesh"))
//  console.log(url.includes("sachin"))

 console.log(getname.split('-'));


 

// symbol
let sm1 = Symbol()
let sm2 = Symbol("sachin")
let sm3 = Symbol("sachin")
console.log(sm1);
console.log(sm2);
console.log(sm3);

console.log(sm2 == sm3);

// bigint
let bigNumber = 23456765432345678n


