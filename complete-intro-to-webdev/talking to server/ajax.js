/* We have been doing everything in the user's browser up until this point
 * But what if we want to get something from the server, and without reloading the page?
 * We create the frontend using HTML, CSS and JS(mostly) but severs use backend programming
 * Backend can link to database, parse, process and deliver information from server to the client
 * This process is called AJAX(Asynchronous JavaScript And XML), though XML is not used for response much anymore
 * We use another format called JSON(JavaScript Object Notation) */

/* Almost all JSON is valid JavaScript except for a few edge cases
 * But not all JS is valid JSON since both key and value in the pair must be strings in a JSON enclosed by ""
 * Using single quotes or backticks is not valid JSON, only double quotes, and no comma after last element
 * JSON can have following values: strings, numbers, objects, arrays, booleans */

const exampleResponse =
    '{"status":"success","data":{"id":123,"name":"John Doe","email":"johndoe@example.com","roles":["admin","editor"],"active":true}}';
// The client and server communicate by sending strings to each other, and it is the job of either to parse
const egResponseObject = JSON.parse(exampleResponse);
console.log(exampleResponse);
console.log(egResponseObject);
// Parsing will basically convert the response string to an object

egResponseObject.data.id = 69;
egResponseObject.data.name = 'Hero Honda';
egResponseObject.data.email = 'hehe@gmail.com';
const egRespStringifiedTogether = JSON.stringify(egResponseObject);
const egRespStringified = JSON.stringify(egResponseObject, null, 4);
// Here the null is in place of a callback function, not required, 4 means 4 spaces of indentation
// This stringifies the response object with all whitespaces and indentations applied, for easy readability
console.log(egRespStringifiedTogether);
console.log(egRespStringified);

/* Application Programming Interface (API)
 * an API is basically a way to communicate with the server, it could also communicate with other's library
 * API can be a word used to describe a lot of external communication, but we use it here to talk to backend
 * The general flow goes like this: User inputs something (query), then we go to a link like api.eg.com/?q=..
 * The part ?q=.. is just a key-value pair called querystring. The server then sends a JSON response to use */

// This is a repo for free API list: https://github.com/toddmotto/public-apis

// We will use the dog.ceo API here for an example
const dogDiv = document.querySelector('.dog-pics');

const fetchDogPic = function () {
    const promise = fetch('https://dog.ceo/api/breeds/image/random');
    // The promise is something we are going to use later when we actually get the thing from the server
    promise
        .then(function (response) {
            // We get a response from the API that is a BLOB(binary language object) which we need to turn to string
            processingResponse = response.text();
            // We can also use response.json() to get a JSON object, which is what we will use mostly
            return processingResponse;
            // This returns a promise which will then be processed by the next .then (promise chaining)
            // The .text() operation may take time so we're passing its promise for the latter part
        })
        .then(function (processedResponse) {
            // Finally the processed response can be used to load up the image
            const dogObject = JSON.parse(processedResponse);
            // This step is not necessary if .json is used above
            const dogImage = document.createElement('img');
            dogImage.src = dogObject.message;
            dogImage.alt = 'Cute dog';
            dogImage.style.height = '400px';

            dogDiv.appendChild(dogImage);
        })
        .catch(function (error) {
            console.log('Oh no there has been an error!');
            // This is if the API gives some form of an error
        });
};

// But using promises like this is confusing. There was a recent addition to JS called async that makes it easy
const catDiv = document.querySelector('.cat-pics');
async function fetchCatPic() {
    const promise = await fetch('https://api.thecatapi.com/v1/images/search');
    // This makes sure the code only progresses once the promise has been fulfilled
    const response = await promise.json();
    const catImg = document.createElement('img');
    catImg.src = response[0].url;
    catImg.alt = 'Cute cat';
    catImg.style.height = '400px';

    catDiv.appendChild(catImg);
}

document.querySelector('.dog-btn').addEventListener('click', fetchDogPic);
document.querySelector('.cat-btn').addEventListener('click', fetchCatPic);

// An async function itself returns a promise
async function returnName(name) {
    return name;
}
console.log(returnName('Brad'));
returnName('Brad').then(function (fulfilledPromise) {
    console.log(fulfilledPromise);
});

// What if we want to return a whole list of responses from an async function?
async function returnManyNames() {
    const nameList = await Promise.all([
        returnName('Emily'),
        returnName('Sheela'),
        returnName('Tyson'),
        returnName('Gabriella'),
    ]);
    return nameList;
}

returnManyNames().then(function (allNames) {
    console.log(allNames);
    // This way we can wait for all the names to be fulfilled before the array is passed onto the log
});

/* GET/POST: We can access an API endpoint in multiple ways
 * GET is used to get something from the API, which may or may not require a querystring
 * POST is used to send something to the API, and maybe get something in return */
const egPost = fetch('https://api.example.com', {
    method: 'POST',
    body: JSON.stringify({ key: 'value' }),
}); // a non working example of a POST request to an API
// We can send headers along with the body, and we also get header back in response corresponding to the response
