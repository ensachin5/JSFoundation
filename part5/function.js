function sayMyName() {
    console.log("s");
    console.log("a");
    console.log("c");
    console.log("h");
    console.log("i");
    console.log("n");
}

sayMyName() 


// function addTwoNo(num1,num2){
//     console.log(num1+num2);
// }

function addTwoNo(num1,num2){
    // let result = num1+num2;
    // return result
    return num1 + num2
}

addTwoNo()
addTwoNo(3,4)
addTwoNo(3,"4")
addTwoNo(3,"a")
addTwoNo(3,null)

const result = addTwoNo(3,5)
console.log("Result : ",result); //undefined


function loginUserMessage(username){    // aap username ko phela hi kuch name de sakta hai jasa username = "sam"
    if(!username){   // username === undefined
        console.log("Please enter username");
        return
    }
    return `${username} just logged in`
}

loginUserMessage("hitesh")
console.log(loginUserMessage())  //undefined
console.log(loginUserMessage("sachin"))



// aag aapka pas bhoot number ho to hum "..." ko use karta hai
function calculateCardPrice(val1,val2,...num1){
    return num1
}
console.log(calculateCardPrice(200,400,500,100));


// function with object
const user = {
    username: "hitesh",
    price: 99
}

function handleObject(anyObject){
    console.log(`usernname is ${anyObject.username} and price is ${anyObject.price}`);
}
handleObject(user);
handleObject({
    username: "hitesh",
    price: 99
})

// function with oarray
const myNewArray = [200,400,100,600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200,400,100,600]));
