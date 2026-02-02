// {}   => yahi scope hai


var c = 300   // globle scope  
let a = 300
if(true){   // local/block scope
    let a = 10
    const b = 20
    var c = 30
    console.log("inner: ",a);
    
}

console.log(a); // not print because of scope local(block)
// console.log(b); // not print because of scope local(block)
console.log(c); //because of this we while not using var scope 


// in node file and window file scope will perform in diff manner


function one(){
    const username = "hitesh"

    function two(){
        const website = "youtube"
        console.log(username);
    }
    // console.log(website);

    two()
}
one()


if(true){
    const username = "hitesh"
    if(username === "hitesh"){
        const website = " youtube"
        console.log(username + website);
    }
    // console.log(website);
}
// console.log(username);


// ++++++++++++ interesting   ++++++++++++++
console.log(addone(5))
function addone(num){
    return num + 1
}
console.log(addone(5))


// hoisting exeqution constext
console.log(addTwo(5))
const addTwo = function(num){
    return num +2
}
console.log(addTwo(5))