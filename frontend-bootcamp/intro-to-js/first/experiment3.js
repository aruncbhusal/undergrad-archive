// Functions and more!

// First the simplest type of function, no extra sauce
function sayHi(){
    console.log("Hi!");
}

// That was boring, how about adding parameters or something
function sumOf(a,b){
    console.log(a+b);
}

// To get something out from the function rather than just using it, we return a value
function getPrices(name, age, salary){
    price = (90-age)*salary;
    return `Hi ${name} you have to pay ${price}`;
}

// Now let's call these functions
sayHi(); // Don't forget the parentheses
console.log(sayHi); // This will just return the function itself since we didn't call the function
console.log(sayHi()); // This will just return undefined since nothing is returned i.e. undefined
// In this case, since sayHi() is executed first it will log out "Hi" but then returns undefined

sumOf(5,6);

info = getPrices("Kent", 45, 36000); // The order of parameters must be kept in mind
console.log(info);
// if we don't pass variables while calling they go as undefined

// Scope now
function demo(){
    const var1 = "I am inside the function";
    console.log(var1); // We can access here just fine
    console.log(var2); // I can definitely access something defined outside the function scope
    
    // console.log(var3);
    // Uncaught ReferenceError since we used it before it was initialized
}

const var2 = "I am outside the function";
demo();
const var3 = "Am I?";

// console.log(var1);
// The variable has a scope limited within the function so it will give error
// When we try to access a variable that doesn't exist or not in scope, we get ReferenceError

console.log(var2); // Obviously available

// Functions aren't the only stuff with scope
for (let i=0; i<10; i++) {
    console.log(i); // Definitely works
    const hoo = "What"; // Create and destroy in each iteration
}
// console.log(i);
// This wouldn't work since i is only valid for the scope of for

let greeting
if (2+2 === 4){
    greeting = "Hiya fella";
    console.log(greeting);
}
console.log(greeting);
// It works both inside and outside since it was declared with a scope outside the if statement

// Finally let's see a final case
let someVar = "First one";
if (true) {
    let someVar = "Second one";
    console.log(someVar);
}
console.log(someVar);
// Since a variable with the same name as an existing higher scope variable was created inside if
// It will take over (override) that variable for the scope of the block, then newly created is destroyed
// When the if is out of scope, the previous variable is in scope with previous value

// JavaScript has BuiltIn functions as well, which save us from having to write code from scratch
let sentence = "ThIs HaS WEIrd caSING";
console.log(sentence.toLowerCase); // The entire sentence is now lower case
// We can learn about these and other JS stuff on MDN(Mozilla Developer Network) site which maintains JS
// https://developer.mozilla.org

// There are Math functions as well
console.log(Math.round(5.6)); // Rounds the decimals
console.log(Math.floor(9.8)); // Largest integer smaller than the passed number
console.log(Math.ceil(2.1)); // Smallest integer larger than the passed number
console.log(Math.max(34,654,3534,5,3253)); // Returns the maximum number

const secret = "Imp: Secret Thing";
console.log(secret.substring(5, 17)) // Returns 5th to 16th characters of the string
// In the course, we were shown substr which took start index and a length but it is deprecated now