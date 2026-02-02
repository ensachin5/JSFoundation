// array

const myArr1 = [0,1,2,3,4,5]
const myHero = ["shaktiman","naagraj"]

const myArr2 = new Array(1,2,3,4,5)
console.log(myArr1[1]);

//  Array method

// myArr1.push(6)
// myArr1.push(7)
// myArr1.pop()

// myArr1.unshift(9)  //Inserts new elements at the start of an array
// myArr1.shift()  //Removes the first element from an array and returns it

console.log(myArr1.includes(9));
console.log(myArr1.indexOf(3));

const newArr = myArr1.join()

console.log(myArr1);
console.log(newArr);
console.log(typeof newArr);

// slice & splice

console.log(" A", myArr1)

const myn1 = myArr1.slice(1,3)
console.log(myn1)
console.log(" B", myArr1)

const myn2 = myArr1.splice(1,3)
console.log(myn2)
console.log(" C", myArr1)


// concat
const marvel_Heros = ["Thor","ironman","spiderman"]
const dc_Heros = ["superman","flash","batman"]

// 1st 
//marvel_Heros.push(dc_Heros)
console.log(marvel_Heros);

// 2nd
const allHeros = marvel_Heros.concat(dc_Heros)
console.log(allHeros);
console.log(allHeros[3]);

// 3rd spread. ==.glass
const all_new_heros = [...marvel_Heros,...dc_Heros]
console.log(all_new_heros)


const arry = [1,2,3,[4,5,6],7,[8,9,[10,11]]]
const real_arry = arry.flat(Infinity)
console.log(real_arry);

console.log(Array.isArray("Sachin"));
console.log(Array.from("Sachin"));
console.log(Array.from({name : "Sachin"}));

const score1 = 100
const score2 = 200
const score3 = 300

console.log(Array.of(score1,score2,score3))
