// This file doesn't have any code for the acutal game, just the things that were brought up
// before starting to work on the game, and might be useful, so that I have a sense of how they work

let randomNumber = Math.random();
// Now randomNumber is a random number between 0 and 1
// To get a number between 2 and 20, we can do:
let someNumber = Math.floor(randomNumber * 18) + 2
console.log(someNumber);

const millis = Date.now();
// This gives us the current time in milliseconds since Jan 1, 1970 i.e. UNIX time
// We can use this to compare current time with past time

// To do something after a certain time, we can do:
setTimeout(function() {
    console.log('I have waited 5 seconds for this!');
}, 5000);

// Now to do something every certain amount of time, we can instead use:
let num = 0;
const interval = setInterval(function() {
    num++;
    console.log('setInterval: ',num);
}, 100);

// To stop the interval, we can use clearInterval, let's do it after 15 seconds prolly
setTimeout(function() {
    clearInterval(interval);
}, 15000); // we can also do this for timeout with clearInterval

// Instead of using setInterval which doesn't care what we are doing and just runs the function
// we can instead use requestAnimationFrame which can pause whenever we are idle/busy
// The implementation is a bit more verbose, but this is how it is done

let rafCounter = 0;
let runAgainAt = Date.now();
function rafAction() {
    if (Date.now() > runAgainAt) {
        rafCounter++;
        console.log('Request Animation Frame: ',rafCounter);
        
        runAgainAt = Date.now() + 100;
    }
    raf = requestAnimationFrame(rafAction);
}
let raf = requestAnimationFrame(rafAction);

// To cancel animation frame we can use:
setTimeout(function(){
    cancelAnimationFrame(raf);
}, 15000)