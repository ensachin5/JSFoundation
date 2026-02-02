const user = {
    username: "hitest",
    price: 999,

    welcomeMessage: function(){
        console.log(`${this.username} , welcome to website`);   // this => current object ka context ko refer karta hai
        console.log(this);
    }
}

user.welcomeMessage()
user.username = "sam"
user.welcomeMessage()

console.log(this);

// function chai(){
//     let username = "hitesh"
//     console.log(this.username)  // undefined
// }

// chai()

// const chai = function(){
//     let username = "hitesh"
//     console.log(this.username)  // undefined
// }  
// chai()


// array function

const chai = () => {
    let username = "hitesh"
    console.log(this);
    console.log(this.username)  // undefined
}

chai()

// const addTwo = (num1,num2) => {
//     return num1 + num2;
// }

// console.log(addTwo(3,4))


// implecite return => mai na main liya ki aaya asa hi return karaga
// const addTwo = (num1,num2) => num1 + num2;

// const addTwo = (num1,num2) => (num1 + num2);
const addTwo = (num1,num2) => ({username: "hitesh"});

console.log(addTwo(3,4))

// const myArr = [1,2,3,4,5]

// myArr.forEach(function() {})
// myArr.forEach( () => {} )
// myArr.forEach( () => () )