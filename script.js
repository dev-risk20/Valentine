window.addEventListener("load", () => {
    document.getElementById("preloader").style.display = "none";
});

/* Smooth Scroll */
function scrollToMessage() {
    document.querySelector(".section").scrollIntoView({
        behavior: "smooth"
    });
}

/* Typing */
const text = "No need to rush. I just want you to read this calmly.";
let i = 0;

function typingEffect() {
    if (i < text.length) {
        document.querySelector(".typing").innerHTML += text.charAt(i);
        i++;
        setTimeout(typingEffect, 35);
    }
}
typingEffect();

/* Scroll Reveal */
const faders = document.querySelectorAll(".fade-up");
const appearOnScroll = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, { threshold: 0.3 });

faders.forEach(el => appearOnScroll.observe(el));

/* Reveal */
function revealMore() {
    document.getElementById("extraMessage").style.display = "block";
    document.getElementById("extraMessage").scrollIntoView({ behavior: "smooth" });
}

function showSecret() {
    document.getElementById("secret").style.display = "block";
    document.getElementById("secret").scrollIntoView({ behavior: "smooth" });
}

/* Music Fade Control */
function toggleMusic(e) {
    const music = document.getElementById("bgMusic");

    if (music.paused) {
        music.volume = 0;
        music.play();

        let fade = setInterval(() => {
            if (music.volume < 1) {
                music.volume += 0.05;
            } else {
                clearInterval(fade);
            }
        }, 200);

        e.target.innerText = "⏸ Pause Music";
    } else {
        music.pause();
        e.target.innerText = "🎵 Play Music";
    }
}

/* Particles */
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

for (let i = 0; i < 60; i++) {
    particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2,
        d: Math.random() * 0.5
    });
}

function drawParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(255, 200, 210, 0.15)";

    particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        p.y -= p.d;
        if (p.y < 0) p.y = canvas.height;
    });

    requestAnimationFrame(drawParticles);
}

drawParticles();
