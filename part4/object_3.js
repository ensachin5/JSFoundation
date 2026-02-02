// destructuring ==> aagar aap koo bada naam nhi lika hai to hum destructure use karaga

const coures = {
    couresname: "js in hindi",
    price: 999,
    couresInstructor: "Hitesh"
}

coures.couresInstructor

const{couresInstructor:Instructor} = coures

console.log(couresInstructor);
console.log(Instructor);


// /react ka con
const navBar = ({company}) => {

}
navBar = (company = "hitesh")

