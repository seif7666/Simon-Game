const colors    =   ['red','green','yellow', 'blue']

let isGameStarted=false;
let currentLevel=0;
let steps = [];
let currentStep=-1;
let incrementLevel= ()=>{
    currentLevel++;
    $('h1').text(`Level ${currentLevel}`)
}


let playColor = (color)=>{
    const button = $('#'+color);
    button.addClass('pressed');
    let audio= new Audio(`sounds/${color}.mp3`);
    audio.play();
    setTimeout(()=>{
        button.removeClass('pressed');
    },200);
}

let makeAStep=()=>{
    const chosenColor=colors[Math.floor(Math.random()*4)];
    steps.push(chosenColor);
    playColor(chosenColor);
}


function manageGameOver() {
    //Show Gameoverscreen
    isGameStarted=false;
    $('body').addClass('game-over');
    new Audio('sounds/wrong.mp3').play();
    $('h1').text(`Press A Key to Start`);

    
    setTimeout(
        ()=>$('body').removeClass('game-over'),
        200
    );
}






$(document).keypress((event)=>{
    if(isGameStarted)
        return;
    isGameStarted=true;
    incrementLevel();
    makeAStep();
});

$('.btn').click((event)=>{
    if(!isGameStarted)
        return;
    currentLevel=0;
    const colorOfBtn= event.target.id;
    currentStep++;
    playColor(colorOfBtn);
    if(steps[currentStep]!==colorOfBtn){
        manageGameOver();        
        return;
    }
    if(currentStep+1===steps.length){
        incrementLevel();
        setTimeout(makeAStep,300);
        currentStep=-1;
    }
})
