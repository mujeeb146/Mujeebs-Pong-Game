let paused = false;
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

canvas.width = 900;
canvas.height = 500;

const paddleWidth = 15;
const paddleHeight = 120;

const leftPaddle = {
    x:20,
    y:canvas.height/2-paddleHeight/2,
    width:paddleWidth,
    height:paddleHeight,
    speed:7
};

const rightPaddle = {
    x:canvas.width-35,
    y:canvas.height/2-paddleHeight/2,
    width:paddleWidth,
    height:paddleHeight,
    speed:7
};

const ball = {
    x:canvas.width/2,
    y:canvas.height/2,
    radius:10,
    speedX:5,
    speedY:5
};

let leftScore = 0;
let rightScore = 0;

const keys = {};

document.addEventListener("keydown", e=>{
    keys[e.key]=true;
});

document.addEventListener("keyup", e=>{
    keys[e.key]=false;
});

function movePaddles(){

    if(keys["w"] && leftPaddle.y>0)
        leftPaddle.y-=leftPaddle.speed;

    if(keys["s"] && leftPaddle.y+leftPaddle.height<canvas.height)
        leftPaddle.y+=leftPaddle.speed;

    if(keys["ArrowUp"] && rightPaddle.y>0)
        rightPaddle.y-=rightPaddle.speed;

    if(keys["ArrowDown"] && rightPaddle.y+rightPaddle.height<canvas.height)
        rightPaddle.y+=rightPaddle.speed;

}

function moveBall(){

    ball.x+=ball.speedX;
    ball.y+=ball.speedY;

    if(ball.y-ball.radius<0 || ball.y+ball.radius>canvas.height){
        ball.speedY*=-1;
    }

    if(
        ball.x-ball.radius<leftPaddle.x+leftPaddle.width &&
        ball.y>leftPaddle.y &&
        ball.y<leftPaddle.y+leftPaddle.height
    ){
        ball.speedX=Math.abs(ball.speedX);
    }

    if(
        ball.x+ball.radius>rightPaddle.x &&
        ball.y>rightPaddle.y &&
        ball.y<rightPaddle.y+rightPaddle.height
    ){
        ball.speedX=-Math.abs(ball.speedX);
    }

    if(ball.x<0){
        rightScore++;
        resetBall();
    }

    if(ball.x>canvas.width){
        leftScore++;
        resetBall();
    }

}

function resetBall(){

    ball.x=canvas.width/2;
    ball.y=canvas.height/2;

    ball.speedX*=-1;
    ball.speedY=(Math.random()*6)-3;

}

function draw(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    ctx.fillStyle="white";

    ctx.fillRect(
        leftPaddle.x,
        leftPaddle.y,
        leftPaddle.width,
        leftPaddle.height
    );

    ctx.fillRect(
        rightPaddle.x,
        rightPaddle.y,
        rightPaddle.width,
        rightPaddle.height
    );

    ctx.beginPath();
    ctx.arc(ball.x,ball.y,ball.radius,0,Math.PI*2);
    ctx.fill();

    ctx.setLineDash([10,10]);

    ctx.beginPath();
    ctx.moveTo(canvas.width/2,0);
    ctx.lineTo(canvas.width/2,canvas.height);
    ctx.strokeStyle="white";
    ctx.stroke();

    ctx.setLineDash([]);

    ctx.font="40px Arial";
    ctx.fillText(leftScore,canvas.width/4,50);
    ctx.fillText(rightScore,canvas.width*3/4,50);

}
document.addEventListener("keydown", (e) => {

    if (e.key === "p" || e.key === "P") {
        paused = !paused;
    }

});
function gameLoop(){

    if(!paused){
        movePaddles();
        moveBall();
    }

    draw();

    if(paused){
        ctx.fillStyle = "white";
        ctx.font = "50px Arial";
        ctx.textAlign = "center";
        ctx.fillText("PAUSED", canvas.width / 2, canvas.height / 2);

        ctx.font = "20px Arial";
        ctx.fillText("Press P to Resume", canvas.width / 2, canvas.height / 2 + 40);
    }

    requestAnimationFrame(gameLoop);

}


gameLoop();