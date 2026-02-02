// immediately invoked function expressions (IIFE)

// function chai(){
//     console.log(`DB CONNETED`);
// }
// chai()

// iife
// name iife
(function chai(){
    console.log(`DB CONNETED`);
})();

// ()()  => first one is function defination and second one is exceution   


// array function
// simple iife
( (name) => {
    console.log(`DB CONNETED ${name}`)
} )('hitesh')