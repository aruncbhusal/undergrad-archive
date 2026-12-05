const moleContainer = document.querySelector('.container');
let score = 0;

const allMoles = document.querySelectorAll('.mole');
const worm = document.querySelector('.worm-img');

class moleObject {
    constructor(node) {
        this.isHungry = false;
        this.isKing = false;
        this.moleNode = node;

        this.moleNode.addEventListener('click', (e) => this.onClick(e))
    }

    onClick(event) {
        if( event.target.disabled === true || this.isHungry === false){
            return;
        }
        this.isHungry = false;
        if (this.isKing) {
            score +=2;
        } else{
            score++;
        }
        console.log('Score: ',score);
        growWorm();
        if (score >= 10) {
            youWin();
        }
    
        event.target.classList.remove('hungry')
        event.target.classList.add('fed')
        if (event.target.classList.contains('king')){
            event.target.src = '../static/mole-game/king-mole-fed.png';    
        } else{
            event.target.src = '../static/mole-game/mole-fed.png';
        }
    
        setTimeout(() => this.returnSequence(), 500);
        // Couldn't figure out how to access object members inside an event trigger
    }

    rafCheck(checkAgainIn){
        if (Date.now() > checkAgainIn){
            if (Math.floor(Math.random()*18) + 2 === 2){
                console.log('Initializing sequence for ... ', this.moleNode.id);
                this.initiateSequence(this.moleNode);
                return;
            }
            checkAgainIn = Date.now() + 1000;
        }
        requestAnimationFrame(() => this.rafCheck(checkAgainIn), checkAgainIn);
    }
    
    moleCheck() {
        let checkAgainIn = Date.now();
        requestAnimationFrame(() => this.rafCheck(checkAgainIn));
    }
    
    initiateSequence() {
        if (Math.floor(Math.random()*10) === 1){
            this.isKing = true;
            this.moleNode.classList.add('king');
            this.moleNode.src = '../static/mole-game/king-mole-hungry.png';
        };
        this.moleNode.classList.remove('gone');
        this.moleNode.classList.add('hungry');
        this.isHungry = true;
        setTimeout(() => this.sadMoleSequence(this.moleNode, this.isHungry), 1000);
    }

    sadMoleSequence(){
            console.log(this.moleNode.id, ' is now sad');
            if (this.isHungry) {
                this.moleNode.classList.remove('hungry');
                this.moleNode.classList.add('sad');
                this.moleNode.disabled = true;
                if (this.isKing){
                    this.moleNode.src = '../static/mole-game/king-mole-sad.png';
                } else{
                    this.moleNode.src = '../static/mole-game/mole-sad.png';
                }
                setTimeout(() => this.returnSequence(), 500)
            }
    }

    returnSequence() {
        this.moleNode.classList.remove('sad');
        this.moleNode.classList.remove('fed');
        this.moleNode.classList.add('leaving');
        this.moleNode.disabled = true;
        if (this.isKing){
            this.moleNode.src = '../static/mole-game/king-mole-leaving.png';
        } else {
            this.moleNode.src = '../static/mole-game/mole-leaving.png';
        }
    
        setTimeout(() => this.goneSequence(this.moleNode, this.isHungry, this.isKing), 500);
    }

    goneSequence(){
        this.moleNode.classList.remove('leaving');
        this.moleNode.classList.add('gone');
        this.moleNode.src = '../static/mole-game/mole-hungry.png';
        this.moleNode.disabled = false;
        this.isHungry = true;
        this.isKing = false;
    }
   
}

function growWorm(){
    let width = score*10;
    worm.style.width = `${width}%`; 
}

function youWin(){
    moleObjectArray.forEach(mole => {
        delete mole;
    });
    clearInterval(interval);
    wrapper = document.querySelector('.wrapper');
    wrapper.removeChild(moleContainer);
    wrapper.style.backgroundImage = "url('../static/mole-game/win.png')";
}

// moleContainer.addEventListener('click', function(event) {
//     if((!event.target.classList.contains('mole')) || event.target.disabled === true){
//         return;
//     }
//     isHungry = false;
//     score++;
//     console.log('Score: ',score);
//     growWorm();

//     event.target.classList.remove('hungry')
//     event.target.classList.add('fed')
//     if (event.target.classList.contains('king')){
//         event.target.src = './static/mole-game/king-mole-fed.png';    
//     } else{
//         event.target.src = './static/mole-game/mole-fed.png';
//     }


//     setTimeout(() => returnSequence(event.target), 500);
// })
let interval;
let moleObjectArray = [];
function startGame(){
    allMoles.forEach((value) => {
        const thisMole = new moleObject(value);
        moleObjectArray.push(thisMole);
    });

    interval = setInterval(() => {
        for (let i=0; i<10; i++) {
            if (moleObjectArray[i].moleNode.classList.contains('gone')) {
                moleObjectArray[i].moleCheck();
            }
        }
    }, 3000);
}

startGame();

// Not my proudest work, but hey, it does everything, with its flaws
// Now to see the actual course