const username = []  // or h@hitesh.ai

if (username) {
    console.log("got user name");
}else{
    console.log('dont have user name');
}

// falsy value
// false, 0, -0, BigInt 0n, "" => empty string, null, undefined, NaN

// truthy value
// , " ", {}, [], function(){}, "0", "false"

// console inspect
// false == 0
// output true

// false == ''
// output true

// 0 == ''
// output true

if(username.length === 0){
    console.log("Array is empty");
}

const emptyobj = {}
if(Object.keys(emptyobj).length === 0){
    console.log("Object is empty");
}
