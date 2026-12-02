const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreElement = document.getElementById("score");
const message = document.getElementById("gameMessage");
const restart = document.getElementById("restartGame");

const ground = 210;

let dinosaur;
let obstacles = [];
let clouds = [];
let score = 0;
let speed = 5;
let frame = 0;
let running = false;
let started = false;
let animation;

// NUVENS

function createClouds() {
    clouds = [
        { x: 150, y: 55, size: 1 },
        { x: 430, y: 85, size: 0.7 },
        { x: 680, y: 40, size: 1.2 }
    ];
}

// REINICIAR

function resetGame() {
    cancelAnimationFrame(animation);

    dinosaur = {
        x: 75,
        y: ground - 42,
        width: 36,
        height: 42,
        velocity: 0,
        jumping: false
    };

    obstacles = [];
    score = 0;
    speed = 5;
    frame = 0;
    running = false;
    started = false;

    createClouds();

    scoreElement.textContent = "0000";
    message.textContent = "APERTE ESPAÇO PARA COMEÇAR!";

    draw();
}

// DESENHAR DINOSSAURO

function drawDinosaur() {
    const x = dinosaur.x;
    const y = dinosaur.y;

    ctx.fillStyle = "#a5ff63";

    // Cabeça
    ctx.fillRect(x + 13, y, 23, 20);

    // Corpo
    ctx.fillRect(x + 5, y + 15, 27, 21);

    // Braço
    ctx.fillRect(x + 27, y + 19, 12, 6);

    // Cauda
    ctx.fillRect(x - 5, y + 24, 12, 7);

    // Pernas animadas
    if (!dinosaur.jumping && running) {
        if (Math.floor(frame / 6) % 2 === 0) {
            ctx.fillRect(x + 8, y + 34, 7, 8);
            ctx.fillRect(x + 24, y + 34, 7, 5);
        } else {
            ctx.fillRect(x + 8, y + 34, 7, 5);
            ctx.fillRect(x + 24, y + 34, 7, 8);
        }
    } else {
        ctx.fillRect(x + 8, y + 34, 7, 8);
        ctx.fillRect(x + 24, y + 34, 7, 8);
    }

    // Olho
    ctx.fillStyle = "#101810";
    ctx.fillRect(x + 29, y + 5, 4, 4);

    // Bochecha
    ctx.fillStyle = "#77c94c";
    ctx.fillRect(x + 20, y + 12, 6, 4);
}

// DESENHAR NUVENS

function drawCloud(x, y, size) {
    ctx.fillStyle = "#50634b";

    ctx.beginPath();
    ctx.arc(x, y, 12 * size, 0, Math.PI * 2);
    ctx.arc(x + 15 * size, y - 5 * size, 16 * size, 0, Math.PI * 2);
    ctx.arc(x + 32 * size, y, 12 * size, 0, Math.PI * 2);
    ctx.fill();
}

// OBSTÁCULOS

function drawObstacles() {
    obstacles.forEach(obstacle => {
        ctx.fillStyle = "#a5ff63";

        if (obstacle.type === "cactus") {
            ctx.fillRect(obstacle.x + 7, obstacle.y, 13, obstacle.height);
            ctx.fillRect(obstacle.x, obstacle.y + 13, 9, 6);
            ctx.fillRect(obstacle.x, obstacle.y + 13, 5, 15);
            ctx.fillRect(obstacle.x + 17, obstacle.y + 20, 9, 6);
            ctx.fillRect(obstacle.x + 22, obstacle.y + 13, 5, 15);
        } else {
            ctx.fillRect(obstacle.x, obstacle.y + 8, 32, 13);
            ctx.fillRect(obstacle.x + 7, obstacle.y, 7, 10);
            ctx.fillRect(obstacle.x + 20, obstacle.y, 7, 10);
        }
    });
}

// FUNDO

function drawBackground() {
    ctx.fillStyle = "#101c12";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    clouds.forEach(cloud => {
        drawCloud(cloud.x, cloud.y, cloud.size);
    });

    ctx.fillStyle = "#253d26";
    for (let i = 0; i < 20; i++) {
        ctx.fillRect(i * 45, 185, 3, 3);
    }

    ctx.strokeStyle = "#a5ff63";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, ground);
    ctx.lineTo(canvas.width, ground);
    ctx.stroke();
}

// DESENHAR TUDO

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground();
    drawObstacles();
    drawDinosaur();
}

// PULAR

function jump() {
    if (!started) {
        startGame();
        return;
    }

    if (!running) return;

    if (!dinosaur.jumping) {
        dinosaur.velocity = -13;
        dinosaur.jumping = true;
    }
}

// INICIAR

function startGame() {
    if (running) return;

    started = true;
    running = true;

    message.textContent = "BOA SORTE! 💚";

    animation = requestAnimationFrame(gameLoop);
}

// COLISÃO

function collision(a, b) {
    return (
        a.x + 7 < b.x + b.width - 5 &&
        a.x + a.width - 5 > b.x + 5 &&
        a.y + 7 < b.y + b.height &&
        a.y + a.height > b.y + 5
    );
}

// FIM DE JOGO

function gameOver() {
    running = false;

    message.textContent = "OPS! VOCÊ PERDEU! 😭";

    draw();

    ctx.fillStyle = "#a5ff63";
    ctx.font = "bold 32px Fredoka";
    ctx.textAlign = "center";

    ctx.fillText("GAME OVER!", 400, 105);

    ctx.font = "17px Fredoka";
    ctx.fillText("PONTUAÇÃO: " + score, 400, 135);

    ctx.textAlign = "left";
}

// LOOP PRINCIPAL

function gameLoop() {
    if (!running) return;

    frame++;

    // Gravidade
    dinosaur.velocity += 0.65;
    dinosaur.y += dinosaur.velocity;

    if (dinosaur.y >= ground - dinosaur.height) {
        dinosaur.y = ground - dinosaur.height;
        dinosaur.velocity = 0;
        dinosaur.jumping = false;
    }

    // Movimento das nuvens
    clouds.forEach(cloud => {
        cloud.x -= 0.8;

        if (cloud.x < -60) {
            cloud.x = canvas.width + 40;
        }
    });

    // Criar obstáculos
    if (frame % Math.max(35, 90 - Math.floor(score / 8)) === 0) {
        const isCactus = Math.random() > 0.25;

        const height = isCactus ? 30 + Math.random() * 15 : 25;

        obstacles.push({
            x: canvas.width,
            y: ground - height,
            width: isCactus ? 27 : 32,
            height: height,
            type: isCactus ? "cactus" : "rock"
        });
    }

    // Mover obstáculos
    obstacles.forEach(obstacle => {
        obstacle.x -= speed;
    });

    obstacles = obstacles.filter(obstacle => obstacle.x > -50);

    // Verificar colisões
    for (const obstacle of obstacles) {
        if (collision(dinosaur, obstacle)) {
            gameOver();
            return;
        }
    }

    // Pontuação
    if (frame % 5 === 0) {
        score++;
        scoreElement.textContent = String(score).padStart(4, "0");
    }

    // Dificuldade
    speed = 5 + Math.min(7, Math.floor(score / 100));

    draw();

    animation = requestAnimationFrame(gameLoop);
}

// CONTROLES

document.addEventListener("keydown", event => {
    if (event.code === "Space" || event.code === "ArrowUp") {
        event.preventDefault();
        jump();
    }
});

canvas.addEventListener("pointerdown", jump);

restart.addEventListener("click", () => {
    resetGame();
    startGame();
});

// COMEÇAR
resetGame();