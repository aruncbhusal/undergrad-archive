// Task 1: Write a function, times10, that takes an argument, n, and multiples ntimes 10
// a simple multiplication fn
const times10 = (n) => (n* 10);

console.log('^^^^^^^^^TASK 1^^^^^^^^^');
console.log('times10 returns:', times10 (9));

// Task 2: Use an object to cache the results of your times10 function.
// protip 1: Create a function that checks if the value for n has been calculatedbefore.
// protip 2: If the value for n has not been calculated, calculate and then savethe result in the cache object.
console.log('\n^^^^^^^^^TASK 2^^^^^^^^^');
const cache = {};
const memoTimes10 = (n) => {
    if (n in cache) { // I was foolishly doing (cache[n] !== undefined) 
        console.log('Cached data found!');
        return cache[n];
    } else {
        let result = times10(n)
        cache[n] = result;
        return result; // I had cache[n] here and no result variable, but this is more efficient I think
    }
}
console.log('Memoization times10: ', memoTimes10(9));
console.log('This time Memoization times10: ', memoTimes10(9));


// Memoization closure
// const times10 = (n) => (n ✶ 10);
// Already defined above

// S Task 3: Clean up your global scope by moving your cache inside your function.
// protip: Use a closure to return a function that you can call later.
const memoizedClosureTimesM = (m) => { // This used to be memoizdedClosureTimes10 with no argument
    const cache = {};

    return (n) => {
        if (n in cache){
            console.log('Found in cache');
            return cache[n];
        } else {
            let result = n * m;
            cache[n] = result;
            return result;
        };
    };
};
const memoClosureTimes10 = memoizedClosureTimesM(10);
// Here, memoClosureTimes10 receives a function returned from memoizedClosureTimes10
// And it can access the cache object from memoizedClosureTimes10 even after going out of scope

// We can also pass some value to the parent function and customize the returned function
// That way we can use more than one caches and can have more than one functions stemming from the same
// This is the base of dynamic programming paradigm
const memoClosureTimes5 = memoizedClosureTimesM(5);
// Now this can give me times 5

console.log('~TASK 3~~~~~~~');
try {
console.log('Task 3 calculated value:', memoClosureTimes10 (9)); // calculated
console.log('Task 3 cached value:', memoClosureTimes10 (9)); // cached
}catch(e) {
console.error('Task 3:', e);
};


// Final memoization task: generic memo function (already seen before a bit)
// const times10 = (n) => (n * 10);

// Task 4: Make your memo function generic and accept the times 10 function as a callback
// rather than defining the n * 10 logic inside the if/else or pulling it in from the global scope.
// protip: Take advantage of the fact that parameters are saved in the closure as well,
// just like the cache from the previous example.
const memoize = (cb) => {
    const cache = {};
    return (n) => {
        // We can also pass multiple arguments using ...args then they become an array of args
        if (n in cache) {
            console.log("I saw it in the cache!");
            return cache[n];
        } else {
            let result = cb(n);
            // We can access the callback function passed while creating this function
            cache[n] = result;
            return result;
        };
    };
};

// returned function from memoizedAdd
const memoizedTimes10 = memoize (times10);
console.log('- ~TASK 4~~ ~');
try {
console.log('Task 4 calculated value:', memoizedTimes10 (9)); // calculated
console.log('Task 4 cached value:', memoizedTimes10(9)); // cached
} catch(e) {
console.error('Task 4:', e)
}

// Optimize by Hash Table: Convert into constant time, in JS a Hash Table is just an object