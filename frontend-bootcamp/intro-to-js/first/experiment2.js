// In this file, learning about control flow and looping

// First if statement with boolean
const willRain = true;
if (willRain) {
    console.log("Bring an umbrella please!");
}

// Now for if-else-else-if
const books = 5;
if (books === 0) {
    console.log("Get some books and start studying");
} else if (books <= 4) {
    console.log("Nice going, some more books wouldn't hurt");
} else {
    console.log("Look at you, all nerdy!");
}

// Let's loop now
let people = 0;
/* We also learnt about comments at this point so I'll use a
multiline comment here to mark that achievement, wohoo
Now to work with a loop, first we use while since it has a
similar comparison structure to if else */
while (people < 10) {
    people = people + 1; // Normie way
    people += 1; // Now we're getting at it
    people++; // The preferred way I guess
    ++people; // Works, but cursed vibes
    console.log(`There are now ${people} people in the room.`);
}

// Now for for
// for (control variable declaration, control statement, control variable manipulation)
// I will do the exercise that we had to do, to concatenate and repeat a string
const character = 'c'; // Not SCREAMING_CASE because it is only a constant in this case
const numberOfTimes = 10;
let word = '';

for (let i = 0; i < numberOfTimes; i++) {
// We use let here and not just i=0 because let limits the scope to this block(for)
// var has a function level scope, let has block level but i = 0 would have global scope
    word += character;
}
console.log(word);