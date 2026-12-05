// First thing I noticed was similar to my approach is that he had an object for each of the moles
let score = 0;

function getSadInterval(){
    return Date.now() + 1000;
}

function getGoneInterval() {
    return  Date.now() + (Math.floor( Math.random() * 18000)) + 2000;
}

function getHungryInterval() {
    return Date.now() + Math.floor( Math.random() * 3000) + 2000;
}

function getKingStatus() {
    return Math.random > .9;
}

const moles = [
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-0')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-1')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-2')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-3')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-4')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-5')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-6')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-7')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-8')
},
    {
    status: "sad",
    next: getSadInterval(),
    king: false,
    node: document.getElementById('hole-9')
},

];

function getNextStatus(mole) {
    switch (mole.status) {
        case 'sad':
        case 'fed':
            mole.next = getSadInterval();
            mole.status = 'leaving';
            if (mole.king){
                mole.node.children[0].src = '../static/mole-game/king-mole-leaving.png';
            } else {
                mole.node.children[0].src = '../static/mole-game/mole-leaving.png';
            };
            break;
        case 'leaving':
            mole.next = getGoneInterval();
            mole.status = 'gone';
            mole.node.children[0].classList.add('gone');
            break;
        case 'gone':
            mole.status = 'hungry';
            mole.next = getHungryInterval();
            mole.king = getKingStatus();
            mole.node.children[0].classList.add('hungry');
            mole.node.children[0].classList.remove('gone');
            if (mole.king){
                mole.node.children[0].src = '../static/mole-game/king-mole-hungry.png';
            } else {
                mole.node.children[0].src = '../static/mole-game/mole-hungry.png';
            };
            break;
        case 'hungry':
            mole.next = getSadInterval();
            mole.status = 'sad';
            mole.node.children[0].classList.remove('hungry');
            if (mole.king){
                mole.node.children[0].src = '../static/mole-game/king-mole-sad.png';
            } else {
                mole.node.children[0].src = '../static/mole-game/mole-sad.png';
            };
            break;
        }

}

function feed(event) {
    if (event.target.tagName !== 'IMG' ||
        !event.target.classList.contains('hungry') ) {
        return;
    };

    const mole = moles[parseInt(event.target.dataset.index)];

    mole.status = 'fed';
    mole.next = getSadInterval();
    if (mole.king){
        mole.node.children[0].src = '../static/mole-game/king-mole-fed.png';
    } else {
        mole.node.children[0].src = '../static/mole-game/mole-fed.png';
    };
    mole.node.children[0].classList.remove('hungry');

    if(mole.king){
        score += 2;
    } else {
        score++;
    }
    if (score >= 10){
        win();
    }

    document.querySelector('.worm-container').style.width=`${score*10}%`;
}

function win(){
    document.querySelector('.bg').classList.add('hide')
    document.querySelector('.win').classList.remove('hide')
}

let runAgainAt = Date.now() + 100; // The instruction was at  Date.now() + 100 but does that even matter
function nextFrame() {
    const now = Date.now();

    if (now >= runAgainAt) {
        for (let i=0; i<moles.length; i++) {
            if(moles[i].next <= now) {
                console.log(i+1, moles[i].status, now);
                getNextStatus(moles[i]);
            }
        }

        runAgainAt = now + 100; // Ensures we're adding 100ms since the check condition, and not execution
        // In my code I had this as Date.now() which adds a bit more delay I think
        // Also, Date.now() is a cheap function but it's not free, a variable may offer a little bit more speed
    }
    requestAnimationFrame(nextFrame);
}

document.querySelector('.bg').addEventListener('click', feed);

nextFrame();