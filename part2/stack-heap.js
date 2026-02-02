// stack(primitive)  heap(nonprimitive)

// stack ==> copy provide
let myname = "sachin"
let another = myname
another = "sunny"

console.log(myname);
console.log(another);


// heap ==> direct location
let userOne = {
    email : "123@456",
    phoneNo : 12345
}

let usertwo = userOne

usertwo.email = "321@456"

console.log(userOne);
console.log(usertwo);
