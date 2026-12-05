// The HTML and CSS were already given to us, we just have to work with JS
// I did make tiny changes but for the most part I was too lazy

// The script tag is placed at last because we want to run the JS after everything is done loading

// I'll try to add the feature myself first, then make comments and edit whenever necessary
/*
const buttons = document.querySelector('.btns');

buttons.addEventListener('click', function(event) {
    handleClick(event.target.classList[1])
})

function handleClick(action) {
    // A disabled element does not trigger any event so we need not worry about that
    const currentImageLocation = document.querySelector('.active').getAttribute('src');
    if (action === 'next') {

    }
}
    Meh I started looking at the course so scrap everything else to this point
*/

const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

const allImages = document.querySelectorAll('.gallery-img');
let currentlySelected = 0; // First image first

prevBtn.addEventListener('click', function(event){
    handleClick('prev');
    nextBtn.disabled = false;
    if(currentlySelected === 0) {
        prevBtn.disabled = true;
    }
    // In the course, I saw .disabled being used and it was only then I realized it existed
    // So I'll keep the next done my way, and this one done like the course
})

nextBtn.addEventListener('click', function(event){
    handleClick('next');
    prevBtn.removeAttribute('disabled');
    if(currentlySelected === allImages.length-1) {
        nextBtn.setAttribute('disabled', '');
    }
})

function handleClick(action){
    allImages[currentlySelected].classList.remove('active'); // ditto

    if (action === 'next') {
        currentlySelected++;
    } else {
        currentlySelected--;
    }
    allImages[currentlySelected].classList.add('active');
}

// I did this mostly myself. I compare and write with instructions
// First difference was that there was no handleClick function, obviously
// The code has only repeated two times, why would you need one anyway