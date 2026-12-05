// When we need to do something more than once, but need it to be tailored each time
// We can create a function to contain all the common things between the usages
let firstName = 'Peter';
let lastName = 'Johnson';
let rank = 'Major';
function hello(fName, lName, pos) {
    return `Hello ${pos} ${fName} ${lName}, welcome, and I hope you enjoy your stay.`;
}
console.log(hello(firstName, lastName, rank));
console.log(hello('Isaac', 'Newton', 'Sir'));
// The function may or may not receive one more many arguments inside parentheses
// The functions are executed/'called' by using function name with parameters to be given
// If no parameters, at least empty parentheses must be present.

// We can also assign functions to variables, all the methods below are valid:
function breathe() {
    console.log('Breathing');
}

const move = function () {
    console.log('Reached the destination!');
};

const eat = () => {
    console.log('Eating something...');
};
//This method is relatively new and is a sort of a shorthand way to define a function
breathe();
move();
eat();

// Scope is where we can access a variable. In JS the scope is usually block level
// meaning once the surrounding curly braces are left behind, the variables stop existing
let outerVar = "I'm outside";
function someFunc() {
    console.log(outerVar + ' but logged inside.');
    if (true) {
        let insideIf = "I'm inside if";
    }
    // console.log(insideIf);           => Reference Error
    let innerVar = "I'm inside";
    console.log(innerVar);
}
someFunc();
// console.log(innerVar);               => Reference Error

// Similar applies in for loops:
let outOfLoop = 'B';
for (let i = 0; i < 5; i++) {
    console.log(i);
    outOfLoop += 'o';
}
// console.log(i);                      => Reference Error
console.log(outOfLoop); // This is fine because scope is of where variable is declared

// Also we must define a variable before using it, but an exception is the function
// Functions declared the following way are automatically hoisted by JS to the top:
function exampleFunc() {
    console.log(
        "Other ways to declare function(using variables) aren't hoisted like this"
    );
}
exampleFunc();

// Builtins are functions that are built into the browser with our data
const sentence = 'ThIs Is SpOnGeBoB CaSiNg';
const lowerSentence = sentence.toLowerCase(); // toLowerCase() is a builtin for strings
console.log(lowerSentence);
// or we can just use it directly on string values
const upperOne = 'ThiS wILL be in UPPeR Case'.toUpperCase();
console.log(upperOne);
// We also have other string builtins (aka string methods) like substring
const impInfo = 'xxxxImportant Stuffxxx'.substring(4, 19); // From index 4 to 19
console.log(impInfo);

// We also have builtins for numbers using Math
const number = 3.5;
// round will round it out, floor will round it down, ceil will round it up
console.log(
    'Round: ' +
        Math.round(number) +
        ', Floor: ' +
        Math.floor(number) +
        ', Ceil: ' +
        Math.ceil(number)
);

// To see if one string contains another string, we can use the .include()
console.log('My name is Sheela'.includes('Sheela')); // Obviously True
console.log('A bad day'.includes('good')); // No good in bad eh?

// We can also get the number of milliseconds since Jan 1, 1970 (UNIX Time) using
console.log(Date.now()); // The date Jan 1, 1970 was arbitrarily chosen

// OBJECTS: A collection of data. Represented by enclosing with curly braces
const person = {
    name: 'Angelina Jolie',
    age: 23,
    city: 'Frankfurt',
    // Each of these are called properties.
};
console.log(person); // Logs out all the key-value pairs in the object
console.log(person.name); // This will log out the name property of the object
// We can also instead do:
console.log(person['name']); // This will look for a key 'name' and log its value
// This is useful when we have a property name as a string literal eg.
const propertyNeeded = 'age';
console.log(person[propertyNeeded]);

// Objects can have functions inside them
const dog = {
    name: 'Julie',
    bark() {
        // Same as using bark: function() {}
        console.log('Woof!');
    },
};
dog.bark();

// Here's a potential use for objects:
const person1 = {
    name: 'Bobby',
    age: 12,
};
const person2 = {
    name: 'Stacy',
    age: 24,
};

function canVote(person) {
    if (person.age < 18) {
        console.log('Sorry kid, only people above 18 can vote');
    } else {
        console.log('Go on ahead and vote!');
    }
}
canVote(person1);
canVote(person2);

// An object can also have another object inside it
const me = {
    name: {
        first: 'Brad',
        last: 'Smith',
    },
    age: 28,
    location: {
        country: 'France',
        city: 'Paris',
        street: 'Bordeaux',
        zipCode: '69420',
    },
    getDetails() {
        return `
        ${this.name.first} ${this.name.last}
        ${this.location.zipCode}, ${this.location.street} Street
        ${this.location.city}, ${this.location.country}`;
        // this refers to the context of invocation, in this case the me object
    },
};
console.log(me.location.city); // We can simply access nested objects
console.log(me.getDetails()); // This will log out as expected
// But what if we change the context of the function to be called
const detailsFuncOutside = me.getDetails; // Gets the function out from the object
console.log(detailsFuncOutside()); // All the values here are undefined obviously

// The context outside any objects in the browser is the window
console.log(this); // This logs out the window object
// console.log(window); This is the same thing as above

// Math is also an object inside window, but it can be implied without saying
console.log(window.Math);
// is the same as: console.log(Math); or console.log(this.Math);

// ARRAYS: tidier brother of objects: Ordered collection of data
const exampleList = [
    // Some languages call it list as well
    'First', // We use comma to separate two items, and no need of a key
    'Second',
    '3rd',
    4, // We can mix and match the data types, usually homogenous
    'Fifth', // The last element optionally has a comma, for ease of access
];
console.log(exampleList); // will print out the entire list
console.log(exampleList[0]); // The first element in the array is at index 0
console.log(exampleList[3]); // Similarly the third element

// There are also several builtins that work with array
const primeNumbers = [2, 3, 5, 7, 11, 13, 17, 19];
console.log(primeNumbers.length);
console.log(primeNumbers.join(' | ')); // The elements are joined into a string

// We can also have an array of objects
const bankAccounts = [
    { name: 'Justin Lang', balance: 45000 },
    { name: 'Poor Man', balance: 32 },
    { name: 'Richie Rich', balance: 9999999 },
    { name: 'Jia Jiang', balance: 66500 },
    { name: 'Monica', balance: 18060 },
];
console.log(bankAccounts[2]); // This will return the 3rd element i.e. Richie Rich
console.log(bankAccounts[1].balance); // Balance of the Poor Man

// We can push/pop array elements from the last
console.log(bankAccounts);
console.log(bankAccounts.length);
// Now let's push another person into the array
bankAccounts.push({ name: 'Steven Wares', balance: 66736 });
console.log(bankAccounts.length);

const steve = bankAccounts.pop(); // This brings out the latest addition i.e. Steven
console.log(steve);

// Similar to push and pop, we have shift and unshift for the start of the array
console.log(bankAccounts.length);
const justin = bankAccounts.shift();
console.log(justin);
// Then we can unshift (analogous to push)
console.log(bankAccounts.length);
bankAccounts.unshift(justin);
console.log(bankAccounts); // This is the final one, we now have Justin at the first

// In order to iterate through elements in an array, we can go about multiple ways
const countries = [
    'Andorra',
    'Nigeria',
    'Uzbekistan',
    'Lichenstein',
    'Brunei',
    'Timor Leste',
];

// Method 1: Plain for loop
for (let i = 0; i < countries.length; i++) {
    console.log(i, countries[i]); // Comma works similar to + here
}

// Method 2: Builtin function forEach for arrays
let currentIndex = 0;
countries.forEach(function (country) {
    // Can also be: (country) => {} instead
    console.log(currentIndex, country);
    currentIndex++;
});
// This is part of functional programming, forEach takes a function as a parameter
