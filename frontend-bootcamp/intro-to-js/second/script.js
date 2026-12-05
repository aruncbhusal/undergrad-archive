// Objects and Arrays? Objects are basically collection of data, key value pairs
const person = {
    name: "Bjorn",
    name: "Luis", // In this case, there are two keys with same name so the latter overrides
    address: "Santa Clara",
    dateOfBirth: "2000/02/05",
    favoriteDrink: "pepsi", // The comma here is optional
}

console.log(person) // Logs out the entire person object

console.log(person.name) // Just the value of name for the person object
console.log(person["name"]) // Both same but the above is preferred for obvious reasons

// We can use the object to do things like:
function findAge(person){
    const age = 2024 - parseInt(person.dateOfBirth.substring(0,4));
    console.log(`${person.name} is ${age} years old!`);
}
findAge(person);

// We can have functions inside objects (called methods) and also object within object
const guy = {
    name: {
        first: "Steve",
        last: "Finch",
        getName(){
            return `${this.first} ${this.last}`
            // Notice the difference between the use of this here and below, here this refers to the object name
            // while in the getInfo function below, it refers to the object "guy"
        }
    },
    address: {
        country: "England",
        city: "Manchester",
    },
    speak(words){ // This is the same as speak: function(words) as can be seen in legacy code
        console.log(words); // In this case console is an object and log is a method
    },

    // Context
    getInfo(){
        return `Name: ${this.name.first} ${this.name.last}, Address: ${this.address.city}, ${this.address.country}`
        // This this case, the this keyword is used to refer to this current object it is in
    }
}

console.log(guy.name.first) // This is how we access nested objects
guy.speak("Hello people!")

console.log(guy.getInfo());
// Even though we have set the object to const, we can change the values inside, just not the object itself
// guy = "Harry" is invalid but
guy.name.first = "Marshall"; // is valid JS
console.log(guy.name.getName())

// Global object: What if we use "this" outside of any object we create?
console.log(this === window) // This is true
// It means that in a browser, window is the global object. It has its own properties, methods and objects
console.log(this.scrollY) // This returns how far through the page we have scrolled, yup it works


// Array is the only implementation of list in JavaScript. It is ordered while an object is not
const daysOfTheWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday"
];
console.log(daysOfTheWeek); // Logging an object may change the order of its properties but not here
console.log(daysOfTheWeek[0]); // Access a single element, first element index 0 as always
// Also the arrays need not be honogenous type, it may have string number boolean all inside the same array

// We have operations that can be performed on arrays
console.log(daysOfTheWeek.length); // Returns number of elements in the array
console.log(daysOfTheWeek.join(" | ")); // Joins all the members with given character in between, default comma

let someList = [
    {name: "Brian", age: 14},
    {name: "Gwen", age: 11},
    {name: "Julia", age: 19},
    {name: "Peterson", age: 24},
    {name: "Lucy", age: 16},
];
someList.push({name: "Max", age: 15});
console.log(someList); // Now Max is a part of the list
// It was showing the array which had already been updated with splice, before even splicing
// So I asked ChatGPT and it asked me to do this:
console.log(JSON.parse(JSON.stringify(someList))); // Logs a deep copy of the array
// or
console.log(someList.slice()); // Logs a shallow copy of the array
// This is apparently because the console only keeps a reference to the object/array and not the actual thing

maxy = someList.pop();
console.log(maxy); // Maxy is now out of the list

// We can also insert in any position using splice(start, length, replace(opt.))
someList.splice(2,2,{name: "Emily"}) // This will remove the objects for Julia and Peterson and add Emily there
// Notice that the newly added Emily doesn't have an age value, it is totally fine since JS doesn't care about type
// TypeScript does though
console.log(someList);
// Apparently both the above and below log out after-splice value of the array, which is odd

// The keys are actually stored as strings. We can check by using
console.log(Object.keys(someList[0])) // This will log "name" and "age"
// we can also just add to the objects like:
someList[0].isStudent = true;
console.log(someList[0]);
// We can also use typeof like
console.log(typeof someList, typeof someList[0], typeof NaN);
// An array has a type of object, and NaN(not a number) is also a number, which is when we try arithmetics wrong


// We can also loop through the elements of an array, obviously. The first way is our trusty for loop
for (let i=0; i<daysOfTheWeek.length; i++) {
    console.log(daysOfTheWeek[i].toUpperCase())
}
// If we increase the length of the array, say push each time we're looping, we end up in an infinite loop
// array[array.length] is undefined, and any operation to it like toUpperCase would result in an error

// Another way is using forEach, but before that, we can pass functions like variables in JS
const someFun = function() {
    console.log("Hiya");
}; // The variable someFun now has a function that logs "Hiya"
const runFun = function(fn) {
    fn();
}; // This variable now can run any function that is passed to it
runFun(someFun);

// Similarly, below, forEach is a function that takes another function as a parameter to it
const allNames = someList.forEach(function(person, index) { // The index is basically the i of for loop
    console.log(person.name, index) // Index is optional parameter
});

// This is a part of paradigm called "Functional programming"
// There's a similar method called map
const description = someList.map(function(person) {
    return `${person.name} is ${person.age} years old.`
});
console.log(description); // It just creates another array from a pre existing one without affecting original

// We have a sort() method in JS that sorts alphabetically
const alphabetSorted = ['f', 'd', 'p', 'G', '-'].sort(); // Symbols, then capitals then lower case
console.log(alphabetSorted);
// We can also use it for numerical sort by guiding it guidelines of sorts
const numberSorted = [43, 87, 1115, 2, 98, 23]
                    .sort(function (num1, num2){
                        if (num1 > num2){
                            return 1;
                        } else if (num2 > num1){
                            return -1;
                        } else {
                            return 0;
                        }
                    });
console.log(numberSorted);
// JS uses merge sort algorithm for sorting

// Shorthand for passing function to something:
someList.map((person) => {return person.name});
// or we can even implicitly return this way:
console.log(someList.map(person => `Implicit ${person.name.toUpperCase()}`)); // Popular in Ruby
// When we only have one parameter, we can even omit the parentheses around it

// To use not equals finally, we will filter out all the 'a' and 'e' from a string
const testString = "Super normal wall of annoying message.".split('')
                    .filter(s => s !== 'a' && s !== 'e')
                    .join('');
// First split to array of individual characters, then filter out the cases where a character is 'a' and join
console.log(testString);
// While using split, we must give a separator, else a single element array with the whole string is returned

// We can also combine and and or operators, using careful parentheses
console.log(false && (true || true)); // is false but
console.log((false && true) || true); // is true
// From ChatGPT: && has higher precedence than || so if we had no parentheses, it would be true