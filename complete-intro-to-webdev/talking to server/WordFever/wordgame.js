let todayWord;
let currentGuess = [];
let currentRowNo = 1;
let currentBoxNo = 1;
let isLoading = false;
const ANSWER_LENGTH = 5;
const MAX_GUESSES = 6;

// Let's start first by getting the words from the API, and validating input
async function getWord() {
    const response = await fetch(
        'https://words.dev-apis.com/word-of-the-day?random=1'
    );
    // This link gets a new word each day, we can add random=1 as querystring to get one each time
    const data = await response.json();
    return data.word;
    // I could instead just use const { word } = await response.json() to get just the word itself
}

// isLetter function that returns true if passed character is a letter, using Regexp
function isLetter(character) {
    return /^[a-zA-Z]$/.test(character);
}

// Why would I create each box myself when I can just use JS to do that for me
const loadingInfo = document.createElement('h3');
function setScreenUp() {
    // loadingInfo.innerText = '(The word is being loaded...)';
    loadingInfo.innerText = '💫';
    // The course used a spinning loader so let me do something similar too
    loadingInfo.classList.add('loading-info');
    document.querySelector('.main-body').appendChild(loadingInfo);
    for (let i = 1; i <= MAX_GUESSES; i++) {
        const row = document.createElement('div');
        row.classList.add('box-row');
        const currentRow = `row${i}`;
        row.id = currentRow;
        document.querySelector('.main-body').appendChild(row);
        for (let j = 1; j <= ANSWER_LENGTH; j++) {
            const box = document.createElement('div');
            box.classList.add('char-box');
            const currentBox = `box${j}`;
            box.id = currentRow + currentBox;
            document.getElementById(currentRow).appendChild(box);
        }
    }
}

function loading(toLoad) {
    loadingInfo.classList.toggle('hide', !toLoad);
}

// After setting up the input, we need the things to do when Enter is pressed
async function isValidWord() {
    isLoading = true;
    const body = {
        word: `${currentGuess.join('').toLowerCase()}`,
    };
    const promise = await fetch('https://words.dev-apis.com/validate-word', {
        method: 'POST',
        body: JSON.stringify(body),
    });
    const response = await promise.json();
    isLoading = false;
    return response.validWord;
}

async function sleep(time) {
    return new Promise((resolve) => setTimeout(resolve, time));
}

async function invalidSequence(row) {
    const boxes = document.querySelectorAll(`#row${row} div`);
    boxes.forEach((box) => {
        box.classList.add('vibrate');
    });
    await sleep(800);
    // In the course, the usage of setTimeout was direct, and we didn't need to have a new sleep function
    boxes.forEach((box) => {
        box.classList.remove('vibrate');
    });
}

function countChar(iter, letter) {
    // In Brian's solution, he made a map of count of each characters and subtracted one
    // each time a correct one was found, for each guess
    let count = 0;
    iter.forEach((element) => {
        if (element === letter) {
            count++;
        }
    });
    return count;
}

function neutralize(letter, word) {
    let i = 0;
    while (word[i] !== letter) {
        i++;
    }
    word[i] = null;
    return word;
}

async function flipAnswerSequence(rowNo) {
    const boxes = document.querySelectorAll(`#row${rowNo} div`);
    let word = todayWord.toUpperCase().split('');
    for (let idx = 0; idx < ANSWER_LENGTH; idx++) {
        const box = boxes[idx];
        if (box.innerText === word[idx]) {
            box.classList.add('correct-box');
            word[idx] = null;
            // I have to remove this word from being counted later while marking semicorrect
            // I had letter count comparison but that introduced undesirable consequences sooo
        } else if (
            word.includes(box.innerText) &&
            countChar(word, box.innerText) > 0
        ) {
            box.classList.add('semicorrect-box');
            word = neutralize(box.innerText, word);
            // If there's some other same letter in the guess but not in word, it needs to be incorrect right?
        } else {
            box.classList.add('incorrect-box');
        }
        await sleep(500);
    }
}

function correctAnswerSequence() {
    const body = document.querySelector('.main-body');
    const winText = document.createElement('h2');
    const tries = currentRowNo === 1 ? 'try' : 'tries';
    // Whatever I'll use the ternary operator
    winText.innerText = `Congratulations! You have found the correct word in ${currentRowNo} ${tries}. Tune in tomorrow to play again.`;
    winText.classList.add('result');
    winText.classList.add('win');
    body.appendChild(winText);
    document
        .querySelector('.container')
        .removeEventListener('keydown', inputHandler);
}

function gameOverSequence() {
    const body = document.querySelector('.main-body');
    const loseText = document.createElement('h2');
    loseText.innerText = `Welp, you didn't quite manage to guess it yet. You can refresh the page and try again.`;
    loseText.classList.add('result');
    loseText.classList.add('lose');
    body.appendChild(loseText);
    document
        .querySelector('.container')
        .removeEventListener('keydown', inputHandler);
    // Brian used a done, and a loading flag to disable the event listener in case of win, lose or loading.
    // My approach instead only starts event listener once loaded, then removes it once game finished
}

// The most important part, actually taking inputs from the user
// This is in a separate function because I want it to happen once word loaded

async function inputHandler(event) {
    if (
        !isLetter(event.key) &&
        event.key != 'Enter' &&
        event.key != 'Backspace'
    ) {
        return;
        // Could also use event.preventDefault();
    } else if (event.key === 'Enter') {
        if (isLoading) {
            return;
        }
        if (currentGuess.length < ANSWER_LENGTH) {
            return;
        }

        if (!(await isValidWord())) {
            invalidSequence(currentRowNo);
            return;
        }

        await flipAnswerSequence(currentRowNo);

        if (currentGuess.join('') === todayWord.toUpperCase()) {
            correctAnswerSequence(currentRowNo);
            return;
        }

        if (currentRowNo < MAX_GUESSES) {
            currentRowNo++;
            currentBoxNo = 1;
            currentGuess = [];
        } else {
            gameOverSequence();
        }
    } else if (event.key === 'Backspace') {
        currentGuess.pop();
        if (currentBoxNo === 1) {
            return;
        }
        currentBoxNo--;
        const boxID = `row${currentRowNo}box${currentBoxNo}`;
        const box = document.getElementById(boxID);
        box.innerText = '';
    } else {
        if (currentGuess.length < ANSWER_LENGTH) {
            currentGuess.push(event.key.toUpperCase());
            const boxID = `row${currentRowNo}box${currentBoxNo}`;
            const box = document.getElementById(boxID);
            box.innerText = event.key.toUpperCase();
            currentBoxNo++;
        } else if (currentGuess.length === ANSWER_LENGTH) {
            // My initial code didn't have this, but his had the last char overriding feature
            const box = document.getElementById(
                `row${currentRowNo}box${ANSWER_LENGTH}`
            );
            box.innerText = event.key.toUpperCase();
        }
    }
}

async function init() {
    setScreenUp();
    try {
        todayWord = await getWord();
        // Using await instead of .then because then is only asynchronous inside it
        // but await pauses the execution until the word is loaded, both have their uses
        // document.querySelector('.main-body').removeChild(loadingInfo);
        loading(false);
    } catch (error) {
        console.log('Error while getting the word', error);
    }
    const container = document.querySelector('.container');
    container.addEventListener('keydown', inputHandler);
    // In the course, he added the eventlistener to the whole DOM (document.addEventListener)
}

init();

// We can prevent something from being typed in by using:
document
    .querySelector('.test-input')
    .addEventListener('keydown', function (event) {
        if (!isLetter(event.key)) {
            event.preventDefault();
            // This will not let the character appear in the input field
        }
    });
// ABOVE CODE IS NOT IN USE
