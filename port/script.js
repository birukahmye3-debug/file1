// --- PARTICLE SYSTEM ---
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
const mouse = { x: null, y: null, radius: 150 };

window.addEventListener('mousemove', e => { mouse.x = e.x;
    mouse.y = e.y; });

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
}

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.baseX = this.x;
        this.baseY = this.y;
        this.density = (Math.random() * 30) + 1;
    }
    draw() {
        const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        ctx.fillStyle = isDark ? 'rgba(168, 85, 247, 0.4)' : 'rgba(126, 34, 206, 0.2)';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
    update() {
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < mouse.radius) {
            let force = (mouse.radius - distance) / mouse.radius;
            this.x -= (dx / distance) * force * this.density;
            this.y -= (dy / distance) * force * this.density;
        } else {
            if (this.x !== this.baseX) this.x -= (this.x - this.baseX) / 15;
            if (this.y !== this.baseY) this.y -= (this.y - this.baseY) / 15;
        }
    }
}

function init() {
    particles = [];
    let count = (canvas.width * canvas.height) / 10000;
    for (let i = 0; i < count; i++) particles.push(new Particle());
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update();
        p.draw(); });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
animate();

// --- TYPING ENGINE ---
const textElement = document.getElementById('typing-text');
const roles = ["Web Developer", "AI Engineering Enthusiast", "Machine Learning Enthusiast"];
let rIdx = 0,
    cIdx = 0,
    deleting = false;

function type() {
    const current = roles[rIdx];
    textElement.innerText = deleting ? current.substring(0, cIdx--) : current.substring(0, cIdx++);

    let speed = deleting ? 50 : 150;
    if (!deleting && cIdx > current.length) { speed = 2000;
        deleting = true; } else if (deleting && cIdx < 0) { deleting = false;
        rIdx = (rIdx + 1) % roles.length;
        cIdx = 0;
        speed = 500; }
    setTimeout(type, speed);
}
type();

// --- 3D TILT ---
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / 15;
        const y = (e.clientY - rect.top - rect.height / 2) / 15;
        card.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    card.addEventListener('mouseleave', () => card.style.transform = ``);
});

// --- THEME TOGGLE ---
document.getElementById('theme-toggle').addEventListener('click', () => {
    const theme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', theme);
});

// --- CURSOR GLOW ---
const glow = document.getElementById('cursor-glow');
window.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
});