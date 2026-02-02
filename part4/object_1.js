// singleton => construter / single object 
// object.create ==> construter method

// object literals

const mySym = Symbol("key1")

const JsUser = {
    name: "Sachin",
    "full-name" : "Sachin Yadav",
    [mySym] : "myKey1",  // this is the way to declared a symbol
    age: 18,
    email : "sachin@gamil.com",
    location: "pune",
    isLoggedIn : false,
    lastLoginDays: ["Monday","Saturaday"]
}

// val access ham " . "  sa kar ta hai

console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser["full-name"]);
console.log(JsUser[mySym]);

JsUser.email = "sachin@chatgpt.com" // change
// Object.freeze(JsUser)  // to freeze the obj 
JsUser.email = "sachin@mircosoft.com" // this will not change
console.log(JsUser);

JsUser.greeting = function(){
    console.log("Hello Js user !")
}
JsUser.greetingTwo = function(){
    console.log(`Hello Js user, ${this.name}`)  //this is called string intipulation. this => same obj lo reference karna hai
}

console.log(JsUser.greeting);
console.log(JsUser.greetingTwo);
console.log(JsUser.greeting());
console.log(JsUser.greetingTwo());
