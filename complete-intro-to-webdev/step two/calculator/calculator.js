// Let's start by setting up the initial values then enter into the functions

// Step 1: Set up screen and make use of the button clicks
const screen = document.querySelector('.result');
const buttons = document.querySelector('.buttons');
// Benefit of using button tag is that we can tab to select a button, which makes it good for accessibility
// The initialization and event listener was inside an 'init' function in Brian's solution
// Also he used event listener directly to buttons without a variable

//Step 2: Allow the button clicks to appear in the screen and clear screen + backspace
let currentNumber = '0';
let lastNumber = '0';
let lastOperator = '+';
// to make sure the first operation does nothing else

//Step 3: Perform the arithmetic operations on the numbers
// Didn't have to make serparate function for each operation but well
function divide(a, b) {
    return Math.round(a / b);
    // Only assuming integer operations here
}
function multiply(a, b) {
    return a * b;
}
function add(a, b) {
    return a + b;
}
const subtract = (a, b) => a - b;
// Had to do it at least once

function performOperation(op) {
    console.log(lastNumber, lastOperator, currentNumber, op);
    // I wanted to set the operator to appear on the screen but seems that will take time
    // So I'll just have it be 0 instead
    last = parseInt(lastNumber);
    current = parseInt(currentNumber);
    // We can just use +string to convert to number from string instead
    switch (lastOperator) {
        case '÷':
            current = divide(last, current);
            break;
        case '×':
            current = multiply(last, current);
            break;
        case '-':
            current = subtract(last, current);
            break;
        case '+':
            current = add(last, current);
            break;
        case '=':
            lastNumber = '0';
            screen.innerText = currentNumber;
            lastOperator = '+';
    }
    lastNumber = `${current}`;
    // Another way is to do ""+current
    currentNumber = '0';
    lastOperator = op;

    if (op == '=') {
        currentNumber = lastNumber;
        lastNumber = '0';
    }
}

const handleClick = function (event) {
    const clickedThing = event.target.innerText;
    console.log(clickedThing);

    // Brian followed the same approach as mine (I mean maybe I was subconsciously inspired when I did it last time)
    // But the use of switch and the problem solving chronology is basically same
    switch (clickedThing) {
        case 'C':
            currentNumber = '0';
            lastNumber = '0';
            lastOperator = '+';
            break;
        case '←':
            if (currentNumber.length > 1) {
                currentNumber = currentNumber.slice(
                    0,
                    currentNumber.length - 1
                );
                // The course uses substring instead of slice but both work
                // Difference is that substring treats negative as 0 and flips if start<end
                // But slice treats negative as starting from last and return empty string if start<end
            } else {
                currentNumber = '0';
            }
            break;
        case '÷':
        case '×':
        case '-':
        case '+':
        case '=':
            performOperation(clickedThing);
            break;
        default:
            if (currentNumber === '0') {
                currentNumber = clickedThing;
            } else {
                currentNumber += clickedThing;
            }
            break;
        // Instead of handling numbers this way, we can use parseInt and it gives NaN if not a number
        // we can use isNaN(parseInt(clickedThing)) which is false for numbers, true for symbols
        // Then we can have separate functions to handle numbers and symbols
    }

    screen.innerText = currentNumber;
};
buttons.addEventListener('click', handleClick);
