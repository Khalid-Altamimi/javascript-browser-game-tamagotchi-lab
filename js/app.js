const state = {
    boredom: 0,
    hunger: 0,
    sleepiness: 0
};

let timer;
let gameOver;

const boredomStatEl= document.getElementById('boredom-stat');
const hungerStatEl = document.getElementById('hunger-stat');
const sleepinessStatEl= document.getElementById('sleepiness-stat');


const playBtnEl= document.getElementById('play');
const feedBtnEl= document.getElementById('feed');
const sleepBtnEl= document.getElementById('sleep');

const gameMessageEl= document.getElementById('message');
const resetBtnEl= document.getElementById('restart');

console.log(boredomStatEl, hungerStatEl, sleepinessStatEl);
console.log(playBtnEl, feedBtnEl, sleepBtnEl);
console.log(gameMessageEl);
console.log(resetBtnEl);

function render(){

    boredomStatEl.textContent= state.boredom;
    hungerStatEl.textContent= state.hunger;
    sleepinessStatEl.textContent= state.sleepiness;

if(gameOver){
    clearInterval(timer);
    gameMessageEl.classList.remove('hidden');
    resetBtnEl.classList.remove('hidden');
}
}
function updateStates(){
    function getRandomInt(min, max){
        return Math.floor(Math.random() * (max - min + 1))+min;
}

    state.boredom+=getRandomInt(0,3);
    state.hunger+=getRandomInt(0,3);
    state.sleepiness+=getRandomInt(0,3);
}
function checkGameOver(){
    if (state.boredom >=10 ||
         state.hunger >=10 ||
          state.sleepiness >=10
         ){
        gameOver= true;
    }
}

function runGame(){
    updateStates();
    checkGameOver();
    render();
}
function init (){
    console.log('Initializing game.....');
    resetBtnEl.classList.add('hidden');
    gameMessageEl.classList.add('hidden');

state.boredom=0;
state.hunger=0;
state.sleepiness=0;

gameOver= false;


clearInterval(timer);
timer=setInterval(runGame, 2000);
render();
}

function playBtnClick(){
    state.boredom=0;
    render();
}
function feedBtnClick(){
    state.hunger=0;
    render();
}
function sleepBtnClick(){
    state.sleepiness=0;
    render();
}
playBtnEl.addEventListener('click', playBtnClick);
feedBtnEl.addEventListener('click', feedBtnClick);
sleepBtnEl.addEventListener('click', sleepBtnClick);
resetBtnEl.addEventListener('click', init);

init();


