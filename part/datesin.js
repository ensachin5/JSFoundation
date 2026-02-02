//Dates 

const myDates = new Date();
console.log(myDates.getTime());
console.log(myDates.getFullYear());
console.log(myDates.toDateString());
console.log(myDates.toISOString());
console.log(myDates.toLocaleDateString());
console.log(myDates.toLocaleString());
console.log(myDates.toTimeString());
console.log(typeof myDates);

console.log()

// let myCreatedDate = new Date(1, 10, 25);
// let myCreatedDate = new Date(1, 10, 25,5, 3);
let myCreatedDate = new Date("2025-11-1");
console.log(myCreatedDate);
console.log(myCreatedDate.toLocaleString());

let myTimeStamp = Date.now();

console.log(myTimeStamp);
console.log(myCreatedDate.getTime());
console.log(Math.floor(Date.now()/1000));


const newDate = new Date();
console.log(newDate);
console.log(newDate.getMonth() + 1);
console.log(newDate.getDay);

// '${newDate.getDay()} and the time is '

newDate.toLocaleString('default',{
    weekday: "long",
    
})


