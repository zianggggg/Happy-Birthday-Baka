
// =================================
// PAGE NAVIGATION
// =================================

function goToPage(pageNumber) {

    document.querySelectorAll(".screen").forEach(page => {
        page.classList.remove("active");
    });

    const target = document.getElementById("page" + pageNumber);

    if (target) {
        target.classList.add("active");
    }

    document.getElementById("progressBar").style.width =
        (pageNumber / 7 * 100) + "%";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

document.getElementById("startBtn").addEventListener("click", () => {
    goToPage(2);
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        goToPage(Number(button.dataset.go));
    });
});

document.getElementById("restartBtn").addEventListener("click", () => {
    goToPage(1);
});


// =================================
// ENVELOPE
// =================================

document.getElementById("envelope").addEventListener("click", () => {

    const letter = document.getElementById("letter");
    const envelope = document.getElementById("envelope");

    letter.classList.toggle("hidden");

    envelope.textContent = letter.classList.contains("hidden")
        ? "💌"
        : "💖";

});


// =================================
// BIRTHDAY CANDLES
// =================================

document.getElementById("blowBtn").addEventListener("click", () => {

    document.getElementById("candles").textContent = "💨 💨 💨";

    document.getElementById("cakeMessage").textContent =
        "WISH GRANTED! May all your dreams come true. 🎉";

    document.getElementById("blowBtn").textContent =
        "YAY! HAPPY BIRTHDAY!";

    showConfetti();

});


// =================================
// RANDOM MESSAGES
// =================================

const messages = [

    "You're my favourite headache. ♡",

    "Your existence is acceptable. More than acceptable, actually.",

    "You deserve the world. I would offer you mine, but I need it. :P",

    "Thanks for being my friend even though I always gave you headaches.",

    "I hope you enjoy your day, if not, I will kick your ass.",

    "You are one of the best people I know. I hope you never change.",

    "Always remember that you are loved and appreciated by me",

    "Reminder: Drink water and stop being a mess.",

    "You are special in your own way, don't let anyone tell you otherwise.",

    "You don't have to be the richest man to be loved, being you is enough.",

    "In the eyes of the right person, you are more than enough. Don't compare yourself.",

    "You are not late for everything, you are just on your own time. Don't let anyone rush you.",

    "You are not a failure, life just gave you unexpected challenges, and you're allowed to take your time to overcome them.",


];

let previousMessage = -1;

function randomMessage() {

    let newIndex;

    do {
        newIndex = Math.floor(Math.random() * messages.length);
    } while (newIndex === previousMessage);

    previousMessage = newIndex;

    document.getElementById("randomMessage").textContent =
        messages[newIndex];

}

document.getElementById("jar").addEventListener("click", randomMessage);

document.getElementById("messageBtn").addEventListener("click", randomMessage);


// =================================
// ANNOYING POPUP
// =================================

const popupMessages = [

    ["HEY!", "Why are you clicking everything? 😭"],

    ["EXCUSE ME?", "You are supposed to be enjoying your birthday."],

    ["BREAKING NEWS!", "You're officially one year older. Ouch."],

    ["IMPORTANT!", "Remember to share your birthday cake. I accept deliveries."],

    ["HELLO AGAIN!", "Yes, it's me. Your favorite annoyance."]

];

let popupIndex = 0;

document.getElementById("loveBtn").addEventListener("click", () => {

    const popup = document.getElementById("popup");

    document.getElementById("popupTitle").textContent =
        popupMessages[popupIndex][0];

    document.getElementById("popupText").textContent =
        popupMessages[popupIndex][1];

    popup.style.display = "flex";

    popupIndex = (popupIndex + 1) % popupMessages.length;

    showConfetti();

});

document.getElementById("closePopup").addEventListener("click", () => {

    document.getElementById("popup").style.display = "none";

});


// =================================
// CONFETTI
// =================================

function showConfetti() {

    const emojis = ["💗", "✨", "🌸", "🎉", "⭐", "💖"];

    for (let i = 0; i < 35; i++) {

        const piece = document.createElement("span");

        piece.className = "confetti";

        piece.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.fontSize = (15 + Math.random() * 20) + "px";

        piece.style.animationDuration =
            (2 + Math.random() * 2) + "s";

        document.body.appendChild(piece);

        setTimeout(() => piece.remove(), 4500);

    }

}


// =================================
// FLOATING BACKGROUND DECORATIONS
// =================================

const particleContainer = document.getElementById("particles");

const decorations = ["♡", "✦", "✧", "🌸", "⋆"];

for (let i = 0; i < 25; i++) {

    const particle = document.createElement("span");

    particle.className = "particle";

    particle.textContent =
        decorations[Math.floor(Math.random() * decorations.length)];

    particle.style.left = Math.random() * 100 + "vw";

    particle.style.fontSize =
        (12 + Math.random() * 20) + "px";

    particle.style.animationDuration =
        (6 + Math.random() * 8) + "s";

    particle.style.animationDelay =
        (-Math.random() * 10) + "s";

    particleContainer.appendChild(particle);

}
// =================================
// THE RUNAWAY BUTTON 😭
// =================================

const runawayBtn = document.getElementById("runawayBtn");
const buttonArea = document.querySelector(".button-area");
const annoyMessage = document.getElementById("annoyMessage");

const annoyingMessages = [
    "HAHA! TOO SLOW! 😭",
    "NOPE. NOT TODAY.",
    "YOU REALLY THOUGHT? 💀",
    "CATCH ME FIRST!",
    "STOP CHASING ME!",
    "JUST ACCEPT YOUR GIFT!",
    "HAHAHAHA TRY AGAIN!",
    "YOU CANNOT ESCAPE."
];

function runAway() {

    const maxX = buttonArea.clientWidth - runawayBtn.offsetWidth;
    const maxY = buttonArea.clientHeight - runawayBtn.offsetHeight;

    const randomX = Math.random() * Math.max(0, maxX);
    const randomY = Math.random() * Math.max(0, maxY);

    runawayBtn.style.left = randomX + "px";
    runawayBtn.style.top = randomY + "px";
    runawayBtn.style.transform = "none";

    const randomMessage = Math.floor(
        Math.random() * annoyingMessages.length
    );

    annoyMessage.textContent = annoyingMessages[randomMessage];
}

// Runs away when the mouse approaches
runawayBtn.addEventListener("pointerenter", runAway);

// Runs away on mobile when touched
runawayBtn.addEventListener("touchstart", function(event) {
    event.preventDefault();
    runAway();
}, { passive: false });

// Just in case they somehow click it
runawayBtn.addEventListener("click", function(event) {
    event.preventDefault();
    runAway();
});

// =================================
// FLAPPY HEAD: BIRTHDAY MINI-GAME
// Phone-friendly: tap to flap!
// =================================

(() => {
    const canvas = document.getElementById("flappyCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const headImage = new Image();
    headImage.src = "his-head.png";

    headImage.onload = () => draw();
    const overlay = document.getElementById("gameOverlay");
    const startButton = document.getElementById("gameStartBtn");
    const replayButton = document.getElementById("gameReplayBtn");
    const scoreLabel = document.getElementById("gameScore");
    const bestLabel = document.getElementById("gameBest");
    const titleLabel = document.getElementById("gameTitle");
    const descriptionLabel = document.getElementById("gameDescription");

    let width = 320;
    let height = 440;
    let animationId = null;
    let running = false;
    let started = false;
    let score = 0;
    let best = 0;
    let frame = 0;
    let lastTime = 0;
    let player;
    let obstacles = [];
    let particles = [];

    try {
        best = Number(localStorage.getItem("flappyHeadBest") || 0);
    } catch (error) {
        best = 0;
    }
    bestLabel.textContent = best;

    function resizeCanvas() {
        const rect = canvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        width = Math.max(280, rect.width);
        height = Math.max(360, Math.min(520, width * 1.25));
        canvas.style.height = height + "px";
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        draw();
    }

    function resetGame() {
        score = 0;
        frame = 0;
        obstacles = [];
        particles = [];
        player = { x: width * 0.28, y: height * 0.45, velocity: 0, radius: 14 };
        scoreLabel.textContent = score;
        addObstacle(width + 30);
        draw();
    }

    function addObstacle(x) {
        const gap = Math.max(135, height * 0.34);
        const margin = 65;
        const center = margin + Math.random() * (height - margin * 2);
        obstacles.push({
            x,
            width: 54,
            gapTop: Math.max(35, center - gap / 2),
            gapBottom: Math.min(height - 45, center + gap / 2),
            passed: false
        });
    }

    function flap() {
        if (!running) return;
        player.velocity = -5.8;
        for (let i = 0; i < 4; i++) {
            particles.push({
                x: player.x - 12,
                y: player.y + 7,
                vx: -Math.random() * 2,
                vy: (Math.random() - 0.5) * 2,
                life: 18
            });
        }
    }

    function startGame() {
        if (animationId) cancelAnimationFrame(animationId);
        resetGame();
        running = true;
        started = true;
        overlay.classList.add("game-hidden");
        lastTime = 0;
        animationId = requestAnimationFrame(loop);
    }

    function endGame() {
        running = false;
        if (score > best) {
            best = score;
            bestLabel.textContent = best;
            try {
                localStorage.setItem("flappyHeadBest", String(best));
            } catch (error) {}
        }
        titleLabel.textContent = score >= 10 ? "OKAY, THAT WAS IMPRESSIVE" : "YOU LOST. EVEN YOUR OWN HEAD IS DISAPPOINTED IN YOU.";
        descriptionLabel.textContent = score === 0
            ? "May Allah grant you better reflexes. Ameen."
            : `You dodged ${score} cake${score === 1 ? "" : "s"}. His head is tired. Try again!`;
        startButton.textContent = "TRY AGAIN 😂";
        overlay.classList.remove("game-hidden");
        draw();
    }

    function drawBackground() {
        const gradient = ctx.createLinearGradient(0, 0, 0, height);
        gradient.addColorStop(0, "#fff0f5");
        gradient.addColorStop(1, "#f4eaff");
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, width, height);

        ctx.fillStyle = "rgba(255,255,255,.65)";
        for (let i = 0; i < 7; i++) {
            const x = (i * 73 + 25) % width;
            const y = (i * 91 + 38) % height;
            ctx.beginPath();
            ctx.arc(x, y, 3 + (i % 3), 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = "#f2c9d8";
        ctx.fillRect(0, height - 18, width, 18);
    }

    function drawCake(x, y, upsideDown) {
        ctx.save();
        if (upsideDown) {
            ctx.translate(x + 27, y);
            ctx.rotate(Math.PI);
            x = -27;
            y = 0;
        }
        ctx.font = "32px serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("🎂", x + 27, y + 12);
        ctx.restore();
    }

    function drawPlayer() {
    ctx.save();

    ctx.translate(player.x, player.y);
    ctx.rotate(Math.max(-0.35, Math.min(0.55, player.velocity * 0.055)));

    const size = 36;

    // Crop his photo into a circle
    ctx.beginPath();
    ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
    ctx.clip();

    if (headImage.complete && headImage.naturalWidth > 0) {
        ctx.drawImage(headImage, -size / 2, -size / 2, size, size);
    } else {
        ctx.font = "27px serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("😎", 0, 0);
    }

    ctx.restore();
}
    function draw() {
        if (!ctx) return;
        drawBackground();

        obstacles.forEach(obstacle => {
            drawCake(obstacle.x, obstacle.gapTop - 16, true);
            drawCake(obstacle.x, obstacle.gapBottom - 14, false);
            ctx.fillStyle = "rgba(217,133,162,.18)";
            ctx.fillRect(obstacle.x + 15, 0, 24, obstacle.gapTop - 34);
            ctx.fillRect(obstacle.x + 15, obstacle.gapBottom + 22, 24, height - obstacle.gapBottom - 40);
        });

        particles.forEach(p => {
            ctx.globalAlpha = Math.max(0, p.life / 18);
            ctx.font = "14px serif";
            ctx.fillText("✨", p.x, p.y);
        });
        ctx.globalAlpha = 1;
        if (player) drawPlayer();
    }

    function loop(timestamp) {
        if (!running) return;
        const delta = lastTime ? Math.min((timestamp - lastTime) / 16.67, 2) : 1;
        lastTime = timestamp;
        frame += delta;

        player.velocity += 0.28 * delta;
        player.y += player.velocity * delta;

        const speed = Math.min(3.7, 2.4 + score * 0.045);
        obstacles.forEach(obstacle => {
            obstacle.x -= speed * delta;
            if (!obstacle.passed && obstacle.x + obstacle.width < player.x) {
                obstacle.passed = true;
                score++;
                scoreLabel.textContent = score;
            }
        });

        if (obstacles.length && obstacles[0].x < -70) obstacles.shift();
        if (obstacles.length === 0 || obstacles[obstacles.length - 1].x < width - 190) {
            addObstacle(width + 20);
        }

        particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life--;
        });
        particles = particles.filter(p => p.life > 0);

        const hitCeilingOrFloor = player.y - player.radius < 0 || player.y + player.radius > height - 18;
        const hitObstacle = obstacles.some(obstacle => {
            const withinX = player.x + player.radius - 5 > obstacle.x + 8 &&
                            player.x - player.radius + 5 < obstacle.x + obstacle.width - 4;
            const outsideGap = player.y - player.radius + 5 < obstacle.gapTop + 18 ||
                            player.y + player.radius - 5 > obstacle.gapBottom + 18;
            return withinX && outsideGap;
        });

        draw();
        if (hitCeilingOrFloor || hitObstacle) {
            endGame();
            return;
        }
        animationId = requestAnimationFrame(loop);
    }

    function handleTap(event) {
        if (event) event.preventDefault();
        if (!started || !running) return;
        flap();
    }

    canvas.addEventListener("pointerdown", handleTap);
    canvas.addEventListener("touchstart", handleTap, { passive: false });
    startButton.addEventListener("click", startGame);
    replayButton.addEventListener("click", startGame);

    // Resize only when the game page is visible, then redraw.
    window.addEventListener("resize", () => {
        resizeCanvas();
        if (player) player.x = width * 0.28;
    });

    // The canvas starts with a useful preview before the player presses Start.
    resizeCanvas();
    resetGame();
})();
