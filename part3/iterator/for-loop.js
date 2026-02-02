// for loop

for (let i = 0; i <= 10; i++) {
    const element = i;
    if(element == 5){
        console.log("5 is best no")
    }
    console.log(element);
}

for(let i = 1; i <= 10; i++){
    console.log(`Outer loop is ${i}`);
    for (let j = 0; j <= 10; j++) {
        // console.log(`Inner loop is ${j} and inner loop is ${i}`);
        // console.log(i+ "*" +j+ "=" +i*j )
        console.log(`${i} * ${j} = ${i*j} `);   
    }
}

 //Array 
let myArray = ["flash","superman","batman"]
console.log(myArray.length);
for (let index = 0; index < myArray.length; index++) {
    const element = myArray[index];
    console.log(element);
}


// break and contiune

// break => the loop will stop what the condition is given
for (let index = 0; index <= 20; index++) {
    if(index == 5 ){
        console.log("Detected 5");
        break
    }
    console.log(`value of index is ${index}`);
}

// contiune => the loop will skip the particular value what the condition is given
for (let index = 0; index <= 20; index++) {
    if(index == 5 ){
        console.log("Detected 5");
        continue
    }
    console.log(`value of index is ${index}`);
}