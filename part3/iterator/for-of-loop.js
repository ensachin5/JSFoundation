// for-of-loop => for arrary

//[" ", " ", " "]
//[{},{},{}]

const arr = [1,2,3,4,5]
for (const num of arr) {
    console.log(num);
}

console.log();

const greeting = "Hello World!"
for (const greet of greeting) {
    console.log(`each char is ${greet}`);
}

// Map => key & value pair main rekh ta hai & value ko repeate nh hona data

const map = new Map()
map.set('IN', 'INDIA')
map.set('IN', 'INDIA')
map.set('USA', 'UNITED STATE OF AMERICA')
map.set('FR', 'FRANCE')

console.log(map);

for (const [key, value] of map) {
    console.log(key,':-',value);
}

// object cannot be iterate
const myObject = {
    'game1': 'NFS',
    'game2': 'spider-man'
}
for (const [key,value] of myObject) {
    console.log(key,':-',value);
    
}