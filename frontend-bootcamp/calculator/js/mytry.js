// I'll first give it a go with whatever I know. Then I will look at the actual course
// After spending a whole day with JS, I must be able to do this right??



const buttonOverlay = document.querySelector('.calc-buttons');
const screen = document.querySelector('.screen');
let lastNumber = 0;
let currentNumber = 0;
let operation = '+';

function operate(a,b,op) {
    if (op === '+'){
        return a+b;
    } else if (op === '−'){
        return a-b;
    } else if (op === '×'){
        return a*b;
    } else if (op === '÷'){
        return round(a/b);
    } else{
        return a;
    }
}

buttonOverlay.addEventListener('click', function(e) { // From ChatGPT: e now refers to the event object
    clickedButton = e.target.innerText;
    
    
    if ("1234567890".includes(clickedButton)) {
        if (lastNumber === 0){
            lastNumber = currentNumber;
            currentNumber = 0;
        }
        currentNumber = currentNumber*10 + parseInt(clickedButton);
    } else if (clickedButton === '←'){
        currentNumber = Math.floor(currentNumber/10);
    } else {
        if (clickedButton === 'C') {
            currentNumber = 0;
            lastNumber = 0;
        } else if (clickedButton === '='){
            currentNumber = operate(lastNumber, currentNumber, operation);
            lastNumber = 0;
            operation = '=';
        }  else {
            if (operation === '=') {
                lastNumber = currentNumber;
                currentNumber = 0;
            } else{
                currentNumber = operate(lastNumber, currentNumber, operation);
                lastNumber = 0;
                operation = clickedButton;
            }
        }
    }
    screen.innerText = currentNumber;
    console.log(clickedButton, lastNumber, currentNumber);
});

// Whatever I give up