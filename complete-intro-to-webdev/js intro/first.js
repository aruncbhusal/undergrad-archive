// JS is single threaded i.e. only one thing is running at a time
const ageToday = 21;
// Variables are declared using var or let, and constants declared with const
const yearOfBirth = 2024 - ageToday;
// The variable names are usually camelCase in JS, and we can't use keywords like const for names
console.log(yearOfBirth);
// We run JS in the browser by linking it to a HTML file using a <script> tag in the body
// We put CSS in the head because we want the styles to load before displaying the page itself
// That way we can avoid FOUC(Flash of Unstyled Content), but scripts can start after all load done

// In the browser console, we can see REPL(Read-Evaluate-Print-Loop) in action
const firstName = 'Arun';
// We can store strings the exact same way, also semicolons are optional
console.log(firstName);
const lastName = 'Bhusal';
// We can use single quotes, double quotes or backticks to demarcate strings
// We can also concatenate strings in different ways
const concatenatedSentence =
    'Hi ' + firstName + ' ' + lastName + ", how are you? It's a lovely day.";
// The \' is an escape character to print ' since we can't just use it directly
// as it would end the string then and there. We can escape \ with a \\
const concWithTemplate = `Hello ${firstName} ${lastName} welcome to this thing!`;
// For concatenation using template, we must use backticks, and variables enclosed by ${ }
// We can have multiline strings with backticks but not with quotes
console.log(concatenatedSentence);
console.log(concWithTemplate);

let isLightOn = true;
// A Boolean type can have a value of either true or false
console.log(isLightOn);

// Numbers in JS are a single type, there is no distinction between an int and a float

// We can evaluate something and check if it is true or not
// Then depending on that, we can choose a block of statements to execute (Control flow)
if (isLightOn) {
    console.log('Light is on.');
} else {
    console.log('Light is off');
}

let children = 4;
// We can also have multiple options of blocks instead of just two
if (children === 0) {
    console.log("You are still childless, let's get some children!");
} else if (children <= 3) {
    console.log('Perfect! Just perfect');
} else {
    console.log('No more children, please!');
}

// Instead of repeating a single statement we can just loop
let ageOfPerson = 10;
while (ageOfPerson < 18) {
    /* A while loop is less commonly used in comparison to a for loop */
    console.log("Happy birthday, you're one year older now!");
    ageOfPerson += 1;
    /* There are multiple ways of adding 1 to a variable
     * ageOfPerson = ageOfPerson + 1 => The more straightforward way
     * ageOfPerson += 1 => Shorthand way that works for add, subtract, multiply, divide, exp
     * ageOfPerson++ => will add 1 after the current statement is evaluated
     * ++ageOfPerson => will add 1 then execute the current statement */
}
console.log(ageOfPerson);

let birthdayCandles = 0;
for (let i = 0; i < 18; i++) {
    // The three statements inside the for are to initialize the counter, set a stop condition
    // and iterate. We can also go from 18 to 0 with i-- for the same result in this case.
    birthdayCandles++;
}
console.log('Number of birthday candles: ' + birthdayCandles);
// If our check condition never becomes false, loop will run infinitely and browser will crash

// Now there was an exercise regarding loop we had to do
// Repeat a character for a specified number of times
let timesToRepeat = 10;
let characterToRepeat = '🥷';
let answer = ''; // empty string to store the result string

for (let i = 0; i < timesToRepeat; i++) {
    answer += characterToRepeat;
}
console.log(answer);
// We also have more ways to do this, like with the builtin function padStart/padEnd
console.log(''.padStart(timesToRepeat, characterToRepeat));
// Doesn't work so well for emojis because maybe they are considered as two characters?
