// For DRY(Don't Repeat Yourself) instead of WET(Write Every Time)
// A function call pushes its reference to the call stack then pop back once returned
// If a function keeps calling itself, it will cause infinite calls and a stack overflow
// So we should have a return somewhere to prevent that from happening (set up base condition)
// If the base criteria is met, the chain of function calls is broken and it starts to return

function callMe() {
    callMe();
    console.log("Hi");
}
// The above function would never reach the second line inside the function since it would just
// call itself over and over again, and keep adding to the call stack, until it crashes

// To add a base condition we can do:
function countToN(n) {
    if (n === 1) {
        console.log(n);
        return 1;
    }
    console.log(n--);
    return countToN(n);
}
console.log("Descending order counter");
countToN(10);

// This one does it in ascending order:
let count = 1;
function countToNAsc(n) {
    if (count === n) {
        console.log(count);
        return count;
    }
    console.log(count++);
    return countToNAsc(n);
    // We need to return this function call as well since when returning subsequently from the call stack
    // We would lose our value that we return in the base condition, and it would just return undefined
}
console.log("\nAscending order counter");
countToNAsc(10);

// Since recursion is basically loops on steroids, we can emulate a loop
const loopNTimes = (n) => {
    n--;
    if (n === 0){
        console.log('done');
        return;  // or we can just return 'done' then log it in the first call below
    }
    console.log(n,' more times left');
    loopNTimes(n); // if we returned the string, we would need to return here as well
};

console.log("\nLoop n times");
loopNTimes(4); // Since we have returned nothing(undefined), we need not log this for this case


// Now let's implement factorial using loops
const factorialLoop = (n) => {
    let result = 1;
    for (let i = 1; i <= n; i++) {
        let temp = result;
        result *= i;
        console.log(`Factorial of ${i}: ${temp} x ${i} = ${result}`);
        // Keep multiplying 1x2x3x4x...xn
    };
    return result;
}
console.log("\nFactorial of 6 using loop: ");
console.log(factorialLoop(6));

// Same thing now with recursion (I had written the looped version but course showed recursive first)
const factorialRecursive = (n) => {
    if (n == 1 || n == 0) {
        return 1;
    }
    let factorialSoFar = factorialRecursive(n-1);
    console.log(`Factorial of ${n-1}: ${factorialSoFar}`);
    return n * factorialSoFar;
}
console.log("\nRecursive approach factorial of 6: ");
console.log(factorialRecursive(6));


// To log out all the numbers from a starting number to an ending number using recursion:
const recurse = (start, end) => {
    if (start <= end) {
        console.log(start);
        recurse(start + 1, end);
    }
};
// This is an example of an accumulating method of implementing recursion

recurse(3,9); // This will log out all the numbers from 3 to 9

// The main reason for using factorial instead of loop is due to ease, not performance benefit
// Sometimes when a loop becomes deeply nested, it is better to implement as a recursive function
// JS ES6 instroduced TCO(Tail cost optimization) where we can recursively call without call stack
// ES6 also brought the shorthand implied way of returning from an arrow function without braces
// like const someFunction = (arg) => arg*10 would define someFunction that multiplies by 10

// We can also implement recursion using a wrapper function the following way:
function wrapperFunction(start, end) {
    function recurse(i) {
        console.log('i is now ',i);
        if (i < end){
            recurse(i + 1);
        }
    }
    recurse(start); // This is a closure, not every closure has to be returned
}
wrapperFunction(12,18) // This will log out from 12 to 18


// An accumulator method to join the given strings into a single string
function joinStrings(arrayToJoin, joinerString) {
    function joinAtIndex(index, stringSoFar) {
        // Function inside function is very common in JS
        stringSoFar += arrayToJoin[index];
        if (index < arrayToJoin.length - 1) {
            return joinAtIndex(index + 1, stringSoFar + joinerString);
        }
        // The last element would not have a joinerString after it
        return stringSoFar; // Here the recursive case it set, the base case is anything out of it
        // I could do it both way, start with index 1 in the call below and the first one already added
    }
    return joinAtIndex(0, ''); // Start with an empty string and build up on it gradually
}
console.log("\nRecursively Joined string:",joinStrings(['P', 'BBL', 'S ', 'AT', 'N'], 'E'));

// Coding Exercise: Convert this recursive join function into an interative one
function joinIteratively(arrayToJoin, joinerString) {
    let stringSoFar = ''; // Reusing the same name to make it relatable
    for (let i = 0; i < arrayToJoin.length - 1; i++){
        stringSoFar += (arrayToJoin[i] + joinerString);
        }
        return stringSoFar + arrayToJoin[arrayToJoin.length - 1];
}
console.log("\nIteratively Joined string:",joinIteratively(['P', 'BBL', 'S ', 'AT', 'N'], 'E'));


// Recursive memoized factorial
const memo = (cb) => {
    // Rewriting that memo function earlier
    cache = {};
    return (...args) => { // I tried to use args but it didn't work quite well
        // Maybe arrays can't be keys for objects
        n = args[0];
        if (n in cache) {
            console.log("Oh I saw this in the cache ", n,'=>', cache[n]);
            return cache[n];
        }
        let result = cb(n);
        cache[n] = result;
        return result;
    };
};

const memoFactorial = memo(factorialRecursive);
console.log("\nJust memoizing the results: ");
console.log("Factorial of 5: ", memoFactorial(5),'\n');
console.log("Factorial of 5: ", memoFactorial(5));
// This implementation only memoizes when we pass in the same argument, not an argument that
// can yield the same argument in its process because we're not referencing the cache inside the process

const memoFactorialStep = memo( (n) => {
    if (n == 1) {
        cache[1] = 1;
        return 1;
    };
    let result = n*memoFactorialStep(n-1);
    console.log(`Factorial of ${n-1}: ${result/n}`);
    cache[n] = result;
    return result;
});
console.log("\nMemoizing all the steps as well: ");
console.log("Factorial of 5: ", memoFactorialStep(5),'\n');
console.log("Factorial of 6: ", memoFactorialStep(6));
