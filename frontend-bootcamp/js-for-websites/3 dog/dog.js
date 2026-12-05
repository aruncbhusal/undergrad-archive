// // We will be working with AJAX (Asynchronous Javascrypt and XML) and JSON(JavaScript Object Notation)
// // We will use the dog.ceo API to get pictures of a dog and show to the user
// // HTML is actually a subset of XML, previously servers sent XML responses to client requests

// const PICS_API = "https://dog.ceo/api/breeds/image/random";

// function addDog(){
//     fetch(PICS_API) // fetch returns a promise
//         .then(function(response) {
//             return response.json();
//         })
//         .then(function(data) {
//             const img = document.createElement('img');
//             img.src = data.message;
//             img.alt = "Dog pic";
//             // Just creating an element is not enough, we must place it somewhere i.e. append it

//             document.querySelector('.dog').appendChild(img);
//         }); // This is the async part of AJAX, where things happen one after another
    
//     // console.log('This line runs before the picture is loaded');
// }

// document.querySelector('.dog-adder').addEventListener('click', addDog);
// // Now each time it is pressed, a new dog gets appended to the div



const BREEDS_API = "https://dog.ceo/api/breeds/list/all";
const select = document.querySelector('.dog-selector');
const spinner = document.querySelector('.spinner');
const image = document.querySelector('.dog-image img');

fetch(BREEDS_API)
    .then(response => {
        return response.json();
    })
    .then(data => {
        const allDogs = Object.keys(data.message);
        for(let i = 0; i < allDogs.length; i++){
            const option = document.createElement('option');
            option.value = allDogs[i];
            option.innerText = allDogs[i];

            select.appendChild(option);
        }
    });

function fetchDog(link) {
    image.classList.add('hidden');
    spinner.classList.remove('hidden');

    fetch(link)
        .then(response => response.json()
        // This response.json() which we have implicitly returned is the promise from this function
        )
        .then(data => {
            image.src = data.message;
            // No further promises to make now

            // spinner.classList.add('hidden');
            // image.classList.remove('hidden');
            // We can make it cleaner by only invoking the above two once image is fully loaded
            // which is done in the load event listener below
        });
}

// We can also write the fetchDog function this way instead of using promises and .then:
async function fetchDogAlt(link) {
    image.classList.add('hidden');
    spinner.classList.remove('hidden');

    const response = await fetch(link);
    const resJSON = await response.json();
    // await can only be used inside await functions, allows to pause function until await received
    image.src = resJSON.message;
}

select.addEventListener('change', event => {
    const PIC_API = `https://dog.ceo/api/breed/${event.target.value}/images/random`;
    // The way I handled images was to delete the image element then create a new one after fetch
    // but since I already have an img element, I may as well do like the course and just hide it

    // I had the show and hide loading spinner functions called here, and couldn't figure out
    // how to work with fetchDog being async, I had to wait for fetch to complete before I could
    // hide the spinner, but it always hid the spinner right after it was shown, so it was not
    // acting the way it should have, then I looked at the course solution

    // Another difference is that in the course, they are not two functions and he just added/removed
    // a class called "show", the default display for spinner class was none, then changed to block
    // I may as well un-function them too since they are basically single line code

    fetchDog(PIC_API)
})

image.addEventListener('load', function(event) {
    // This is so the image is only shown once the image has been fetched from the server fully
    spinner.classList.add('hidden');
    image.classList.remove('hidden');
})