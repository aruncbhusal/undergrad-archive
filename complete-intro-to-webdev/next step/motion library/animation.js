/* NodeJS: A Runtime Environment for JavaScript
 * JavaScript was made to run on browsers, but NodeJS allows us to run it on console
 * After installing NodeJS, we can use the terminal and use npm(Node package manager)
 * We use 'npm install --global parcel' to install parcel, which is a bundling tool
 * It helps us bundle our dependencies so we don't have to depend on external sources
 * We had a JS file to get from unpkg but that is not always optimal so we can just
 * Set up our own local web server and get popmotion working from our own system*/

import { animate } from 'popmotion';
// Apparently browser builds can't have the above, but if we had to set up a server
// or processing something, we can use import, but for now use require
// In the past we had to do 'const popmotion = require("popmotion@11.0.3")'
// const popmotion = require('popmotion');
// If the build fails due to expected content key ... it is because of parcel-cache
// Deleting and rerunning the codebase will solve the issue
// I added "start": "rm -rf .parcel-cache", as per a stackoverflow suggestion, to package.json

/* Then we can install the popmotion package using npm for this project as: 
npm install popmotion@11.0.3
This will add a node_modules directory to my working directory which has the files
So users can just download from me instead of having to go to unpkg to do so
Now finally we use parcel to bundle and give as: 'parcel index.html'
Since our index file has all the links to the css and JS*/

const ball = document.querySelector('.ball');
popmotion.animate({
    from: '0px',
    to: '100px',
    repeat: Infinity,
    // Infinity is a JS term used to actually represent infiniity
    repeatType: 'mirror',
    // Similar to alternate in css maybe?
    type: 'spring',
    // We could use other types by looking at https://popmotion.io
    onUpdate(update) {
        ball.style.top = update;
        ball.style.left = '-' + update;
        // I modified this part a bit to experiment
    },
});
