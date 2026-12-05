/* How does a website work on a browser?
 * First the code is hosted on a server. If locally then file system acts as server
 * User browser sends request to server and server sends index.html
 * If any css or js files in index, browser requests them with server and receives
 * Then applies the css, executes js etc before moving on to the next request
 */

/* Document Object Model (DOM)
 * The DOM is what allows JavaScript to affect the HTML and CSS. window is a DOM element
 * We can modify html and css using JavaScript document object methods
 */

// What if I want to change the color of the purple box to orange
const orangeBox = document.querySelector('.orange-box');
orangeBox.style.backgroundColor = '#f05640';
// Notice the style is camelCase and not kebab-case
// This is because variables are not kebab-case'd in JS

// We can also select elements using an older way:
const sameOrangeBox = document.getElementsByClassName('orange-box');
// Here we don't need the dot and just need the name of the class
// but this returns a type of a list, not single element so
sameOrangeBox[0].style.width = '300px';
/* querySelector returns the first element that meets the selector
but this returns all the elements which have the specified class */

// But what if we actually want to access more than one elements
const conqueredElements = document.querySelectorAll('.to-change');
// Since this contains a kind of a list, we can iterate through
for (let i = 0; i < conqueredElements.length; i++) {
    conqueredElements[i].innerText = 'Conquered by JavaScript';
    conqueredElements[i].style.color = 'red';
}

// Instead of just text inside elements, we can just insert new HTML too
const linkHtml = document.querySelector('.to-add-link');
console.log(linkHtml);
linkHtml.innerHTML = "<a href='https://google.com'>Some link here</a>";

// Inside the dev console, we can use $0 to refer to the currently selected element

// Events and Listeners
/* Whatever we've been doing so far is 'synchronous' JS
i.e. they happen one after another all together, but it is not what makes JS special
JS is made special by 'asynchronous' JS which means we can dictate when a piece of code is executed
Events and their listeners are a way to implement asynchronous JS */

const eventButton = document.querySelector('.event-btn');
eventButton.addEventListener('click', function () {
    alert('Thanks for clicking!');
    // This is the least liked thing tbh. No one wants unsolicited alerts
});
// The function that is passed is called the 'callback function'
// which means it is called back whenever the event occurs

// We can also have some other form of interaction, like taking text from input and using somewhere else
const inputToCopy = document.querySelector('.text-to-copy');
const toCopyTo = document.querySelector('.copied-text');
inputToCopy.addEventListener('keyup', function () {
    toCopyTo.innerText = inputToCopy.value;
    // innerHTML is possible too, but it introduces security vulnerabilities, so we don't prefer it
});
// Keyup is an event that is triggered whenever something is typed
// keydown is similar but it occurs when key is down so it is one character behind (shown when next typed)

// We can also make stuff change color
const colorChanger = document.querySelector('.color-change-experiment');
const colorInput = document.querySelector('.color-changer-input');
colorInput.addEventListener('change', function () {
    colorChanger.style.backgroundColor = colorInput.value;
});
// The change event is triggered when something has changed its value and out of focus

/* Event Delegation/ Bubbling
 * The events can be captured anywhere, from where the event actually happened, to its parents
 * The event will "bubble up" until it reaches the html and ignored if uncaught
 * We can use it to capture events of multiple targets together */
const buttons = document.querySelector('.button-container');
buttons.addEventListener('click', function (event) {
    // The event parameter here refers to the click event, it can be named anything to refer to it later
    if (event.target.tagName === 'BUTTON') {
        // this check had to be done to ensure the alert is triggered when a button is pressed
        // else a press between the buttons (still inside container) would trigger the alert too
        // The tag name is in all caps by ancient JS standard
        alert(`You pressed button number ${event.target.innerText}`);
    }
});
// A single node(element) can have multiple event listeners
