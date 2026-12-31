// PAGE NAVIGATION

const screens = document.querySelectorAll(".screen");

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// WELCOME BUTTON

document.getElementById("startButton").addEventListener("click", () => {
    showScreen("selection");
});


// FOUR PERSONALITY EXPERIENCES

const experiences = {

    courage: {
        icon: "🏔️",
        title: "The Fearless One!",
        subtitle: "Courage mode: ACTIVATED",
        message: `
            <p>Bravery level: Unlocked.</p>
            <p>Confidence: Loading...</p>
            <p>Fear: Still sending notifications.</p>
            <p>Overthinking: Premium subscription active.</p>
            <p>But hey, you're going to do it anyway!</p>
        `,
        punchline: "Go face 2027. It has no idea who's coming."
    },

    discovery: {
        icon: "🔭",
        title: "The Explorer!",
        subtitle: "Adventure mode: ACTIVATED",
        message: `
            <p>365 days of new possibilities.</p>
            <p>New places, new faces and new stories.</p>
            <p>Chance of getting lost: Extremely high.</p>
            <p>Chance of forgetting why you entered a room: Also high.</p>
            <p>Curiosity: Absolutely unlimited.</p>
        `,
        punchline: "Exploration mode: ON. Map: Missing."
    },

    freedom: {
        icon: "🕊️",
        title: "The Free Spirit!",
        subtitle: "Freedom mode: ACTIVATED",
        message: `
            <p>Following dreams: YES.</p>
            <p>Ignoring unnecessary drama: YES.</p>
            <p>Making spontaneous decisions: DEFINITELY.</p>
            <p>Explaining your life choices to relatives: Unfortunately, YES.</p>
            <p>Your own path, your own rules!</p>
        `,
        punchline: "Free spirit. Full responsibilities."
    },

    creation: {
        icon: "🎨",
        title: "The Creative Genius!",
        subtitle: "Imagination mode: ACTIVATED",
        message: `
            <p>New ideas: 1,000.</p>
            <p>Imagination: Unlimited.</p>
            <p>Unfinished projects: 999.</p>
            <p>Motivation: Arriving whenever it feels like it.</p>
            <p>But the next big idea might be THE one!</p>
        `,
        punchline: "Ideas: Full. Execution: Under maintenance."
    }

};


// CHOICE BUTTONS

let selectedChoice = "";

document.querySelectorAll(".choice-card").forEach(button => {

    button.addEventListener("click", () => {

        selectedChoice = button.dataset.choice;

        const experience = experiences[selectedChoice];

        document.getElementById("surpriseIcon").textContent =
            experience.icon;

        document.getElementById("funnyTitle").textContent =
            experience.title;

        document.getElementById("funnySubtitle").textContent =
            experience.subtitle;

        document.getElementById("funnyMessage").innerHTML =
            experience.message;

        document.getElementById("funnyPunchline").textContent =
            experience.punchline;

        showScreen("funny");

    });

});


// CONTINUE TO THE FINALE

document.getElementById("continueButton").addEventListener("click", () => {

    showScreen("finale");

    launchFireworks();

});


// EXPERIENCE AGAIN

document.getElementById("restartButton").addEventListener("click", () => {

    selectedChoice = "";

    stopFireworks();

    showScreen("welcome");

});


// FLOATING SPARKLES

const sparkleContainer = document.getElementById("sparkles");

const sparkleSymbols = ["✧", "✦", "·", "✧", "⋆"];

for (let i = 0; i < 35; i++) {

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    sparkle.textContent =
        sparkleSymbols[Math.floor(Math.random() * sparkleSymbols.length)];

    sparkle.style.left = Math.random() * 100 + "%";

    sparkle.style.top = Math.random() * 100 + "%";

    sparkle.style.fontSize = (8 + Math.random() * 12) + "px";

    sparkle.style.animationDuration = (4 + Math.random() * 7) + "s";

    sparkle.style.animationDelay = (Math.random() * 6) + "s";

    sparkleContainer.appendChild(sparkle);

}


// FIREWORKS ANIMATION

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let particles = [];
let fireworksActive = false;
let animationFrame;
let launchInterval;

const fireworkColors = [
    "#ffd98b",
    "#ff9ed6",
    "#ffffff",
    "#d8b4ff",
    "#ffb6a3"
];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


function createFirework(x, y) {

    const color = fireworkColors[
        Math.floor(Math.random() * fireworkColors.length)
    ];

    const count = 65;

    for (let i = 0; i < count; i++) {

        const angle = (Math.PI * 2 * i) / count;

        const speed = 1.5 + Math.random() * 4;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            alpha: 1,

            radius: 1 + Math.random() * 2,

            color: color

        });

    }

}


function animateFireworks() {

    if (!fireworksActive) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle, index) => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vy += 0.018;

        particle.vx *= 0.99;
        particle.vy *= 0.99;

        particle.alpha -= 0.012;

        ctx.globalAlpha = Math.max(0, particle.alpha);

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = particle.color;

        ctx.shadowBlur = 14;
        ctx.shadowColor = particle.color;

        ctx.fill();

        if (particle.alpha <= 0) {
            particles.splice(index, 1);
        }

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    animationFrame = requestAnimationFrame(animateFireworks);

}


function launchFireworks() {

    stopFireworks();

    fireworksActive = true;

    animateFireworks();

    createFirework(
        canvas.width * 0.25,
        canvas.height * 0.35
    );

    createFirework(
        canvas.width * 0.75,
        canvas.height * 0.28
    );

    launchInterval = setInterval(() => {

        if (!fireworksActive) return;

        const x = canvas.width * (0.15 + Math.random() * 0.7);

        const y = canvas.height * (0.12 + Math.random() * 0.45);

        createFirework(x, y);

    }, 1200);

}


function stopFireworks() {

    fireworksActive = false;

    clearInterval(launchInterval);

    cancelAnimationFrame(animationFrame);

    particles = [];

    ctx.clearRect(0, 0, canvas.width, canvas.height);

}
