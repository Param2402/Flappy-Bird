const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

let bird = {
    x: 50,
    y: canvas.height / 2,
    velocity: 10,
    gravity: 0.8,
    jump: -8,
    size: 40
};

let birdImage = new Image();
birdImage.src = 'bird.png';

let pipes = [];

const pipeWidth = 50;         
const pipeGap = 150;          
const pipeSpeed = 2;          


let score = 0;                
let gameRunning = false;      
let gameOver = false;         

function drawBird() {
    ctx.drawImage(birdImage, bird.x, bird.y, bird.size, bird.size);
}


function drawPipes() {
    ctx.fillStyle = '#228B22'; 
    pipes.forEach(pipe => {
        ctx.fillRect(pipe.x, 0, pipeWidth, pipe.topHeight);
        ctx.fillRect(pipe.x, pipe.bottomY, pipeWidth, canvas.height - pipe.bottomY);
    });
 }

function createPipe() {
    const minTopHeight = 50; 
    const maxTopHeight = canvas.height - pipeGap - minTopHeight;
    const topHeight = Math.random() * maxTopHeight + minTopHeight;

    pipes.push({
        x: canvas.width,          
        topHeight: topHeight,     
        bottomY: topHeight + pipeGap,  
        passed: false 
    });
}

function updatePipes() {
    
    pipes.forEach(pipe => {
        pipe.x -= pipeSpeed;
    });


    pipes = pipes.filter(pipe => pipe.x + pipeWidth > 0);

    if (pipes.length === 0 || pipes[pipes.length - 1].x < canvas.width - 200) {
        createPipe();
    }
}

function checkCollision() {
   
    if (bird.y + bird.size > canvas.height || bird.y < 0) {
        return true;
    }

    for (let pipe of pipes) {
        if (bird.x + bird.size > pipe.x && bird.x < pipe.x + pipeWidth) {
            if (bird.y < pipe.topHeight || bird.y + bird.size > pipe.bottomY) {
                return true;
            }
        }
    }

    return false;
}

function updateScore() {
    pipes.forEach(pipe => {
        if (!pipe.passed && bird.x > pipe.x + pipeWidth) {
            pipe.passed = true;
            score++;
            scoreDisplay.textContent = `Score: ${score}`;
        }
    });
}


function gameLoop() {
    if (!gameRunning) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    bird.velocity += bird.gravity;
    bird.y += bird.velocity;

    updatePipes();

    if (checkCollision()) {
        gameOver = true;
        gameRunning = false;
        endGame();
        return;
    }

    updateScore();

    drawBird();
    drawPipes();

    requestAnimationFrame(gameLoop);
}
function startGame() {
    if (!currentUser) {
        alert('Please log in to play the game.');
        return;
    }

    bird.y = canvas.height / 2;
    bird.velocity = 0;

    pipes = [];
    score = 0;
    scoreDisplay.textContent = `Score: ${score}`;
    gameRunning = true;
    gameOver = false;

    gameLoop();
}

function endGame() {
    if (users[currentUser] && score > users[currentUser].score) {
        users[currentUser].score = score;
        localStorage.setItem('users', JSON.stringify(users));
    }

    alert(`Game Over! Your score: ${score}`);
}

document.getElementById('start-btn').addEventListener('click', startGame);

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && gameRunning && !gameOver) {
        e.preventDefault();  
        bird.velocity = bird.jump;
    }
});

canvas.addEventListener('click', () => {
    if (gameRunning && !gameOver) {
        bird.velocity = bird.jump;
    }
});
