// const tinderUser = new Object()   // this is also declaring an object in a singleton manner
const tinderUser = {}   // normal way to declare an object

tinderUser.id = "123@456"
tinderUser.name = "Jhon"
tinderUser.isLoggedIn = false

console.log(tinderUser);

// object ka andar object(nested object)

const regularUser = {
    email : "some@gmail.com",
    fullname : {
        userfullname : {
            firstname : "sachin",
            lastname : "yadav"
        }
    }
}

console.log(regularUser);
console.log(regularUser.fullname);
console.log(regularUser.fullname.userfullname);
console.log(regularUser.fullname.userfullname.firstname);


// object ko merge ka sa kara (2-3 type sa)
const obj1 = {1: "a" , 2: "b"}
const obj2 = {3: "c" , 4: "d"}
const obj3 = {5: "e" , 6: "f"}

// type1
// const obj4 = {obj1,obj2,obj3} // ek problem hai ki theen noo individual hai

// type2
// const obj4 = Object.assign({},obj1,obj2,obj3) // good ones

// type3
const obj4 = {...obj1,...obj2,...obj3} // spread glass
console.log(obj4)

// database sa value array sa value aati hai

const user = [
    {
        id: 1,
        email: "h@gmail.con",
    },
    {
        id: 2,
        email: "h@gmail.con",
    },
    {
        id: 3,
        email: "h@gmail.con",
    }
    
]

user[1].email
console.log(tinderUser);
 

// bhoot imp hai aapna object ko ek array ma kar liya hai aap aabh is mai sara array ka chija kar sakta ho
console.log(Object.keys(tinderUser));
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));  // sara key and value ko ek array mai karna

console.log(tinderUser.hasOwnProperty('isLoggedIn'));
console.log(tinderUser.hasOwnProperty('isLogged'));
