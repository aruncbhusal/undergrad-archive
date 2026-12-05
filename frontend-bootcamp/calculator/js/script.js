// We have to keep track of what was there before
let runningTotal = 0;
// The buffer is what is displayed on the screen
let buffer = "0";
// We need to keep track of the last operation
let previousOperator;

const screen = document.querySelector('.screen');

function buttonClick(value) {
    //get rid of console logs when you don't want them anymore
    if (isNaN(value)){
        // If it is not a number it is true
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

// We can use debugger; statement to enter the browser debugger
// We can see step by step code execution that way

function handleSymbol(symbol) {
    // console.log(value);
    // We will be using switch instead of if-else
    switch(symbol) {
        case 'C':
            buffer = "0";
            runningTotal = 0;
            break;
        case '=':
            if (previousOperator === null){
                return
            }
            flushOperation(parseInt(buffer));
            previousOperator = null;
            buffer = runningTotal;
            runningTotal=0;
            break;
        case '←':
            if (buffer.length === 1) {
                buffer = "0";
            } else {
                buffer = buffer.substring(0, buffer.length -1);
            };
            break;
        case '+':
        case '−':
        case '×':
        case '÷':
            handleMath(symbol);
            break;
        // Beauty of case, handle multiple cases the same way
    }
}

function handleMath(symbol) {
    if (buffer === "0") {
        // do nothing
        return;
    }

    intBuffer = parseInt(buffer); // Can use +buffer instead
    if (runningTotal === 0) {
        runningTotal = intBuffer;
    } else {
        flushOperation(intBuffer);
    }

    previousOperator = symbol;
    buffer = "0";
}

function flushOperation(intBuffer) {
    switch (previousOperator) {
        case '+':
            runningTotal += intBuffer;
            break;
        case '−':
            runningTotal -= intBuffer;
            break;
        case '×':
            runningTotal *= intBuffer;
            break;
        case '÷':
            runningTotal = Math.round(runningTotal/intBuffer);
            break;
    }
    
}

function handleNumber(stringNumber) {
    if (buffer === "0") {
        buffer = stringNumber;
    } else {
        buffer += stringNumber;
    };
}

function init() { // nice to have something called once
document.querySelector('.calc-buttons')
        .addEventListener('click', 
            function(event) {
                buttonClick(event.target.innerText);
            }
        )
}

init();