// --- EFECTO DE PARTÍCULAS (FONDO DE POLEN BRILLANTE) ---
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

let particlesArray = [];
const numberOfParticles = 75;

// Redimensionar pantalla dinámicamente
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    initParticles();
}

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5;
        this.speedX = Math.random() * 0.4 - 0.2;
        this.speedY = Math.random() * -0.5 - 0.2; // Movimiento ascendente flotante
        this.color = `rgba(255, ${Math.floor(Math.random() * 60) + 180}, ${Math.floor(Math.random() * 50)}, ${Math.random() * 0.5 + 0.2})`;
        this.angle = Math.random() * 360;
        this.spinSpeed = Math.random() * 0.02 - 0.01;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.angle += this.spinSpeed;

        // Resetear partícula si sale por arriba
        if (this.y < 0) {
            this.y = canvas.height;
            this.x = Math.random() * canvas.width;
        }
        if (this.x < 0 || this.x > canvas.width) {
            this.speedX = -this.speedX;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        ctx.beginPath();
        ctx.arc(0, 0, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        
        // Brillo mágico exterior
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
    }
}

function initParticles() {
    particlesArray = [];
    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();
    }
    requestAnimationFrame(animateParticles);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateParticles();


// --- CONTROL DE LA INTERFAZ Y REVELACIÓN DE CARTA ---
const openBtn = document.getElementById('open-btn');
const resetBtn = document.getElementById('reset-btn');
const card = document.getElementById('card');
const sunflower = document.getElementById('sunflower');

// Clic al botón inicial "Para Ti, M"
openBtn.addEventListener('click', () => {
    openBtn.style.opacity = '0';
    setTimeout(() => {
        openBtn.style.display = 'none';
        card.classList.add('show');
    }, 500);

    // Gran explosión dorada al abrir
    burstSparkles(25);
});

// Clic directo al Girasol para sacar más chispas doradas
sunflower.addEventListener('click', () => {
    burstSparkles(12);
    sunflower.style.transform = 'scale(0.92)';
    setTimeout(() => {
        sunflower.style.transform = '';
    }, 150);
});

// Botón de reinicio para ocultar el mensaje de nuevo
resetBtn.addEventListener('click', () => {
    card.classList.remove('show');
    setTimeout(() => {
        openBtn.style.display = 'inline-block';
        setTimeout(() => {
            openBtn.style.opacity = '1';
        }, 50);
    }, 1000);
});

// Mecánica para generar destellos que salgan disparados del girasol
function burstSparkles(count) {
    const containerRect = sunflower.getBoundingClientRect();
    const centerX = containerRect.left + containerRect.width / 2;
    const centerY = containerRect.top + containerRect.height / 2;

    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle-point');
        
        const size = Math.random() * 8 + 4;
        sparkle.style.width = `${size}px`;
        sparkle.style.height = `${size}px`;
        
        sparkle.style.left = `${centerX - size/2}px`;
        sparkle.style.top = `${centerY - size/2}px`;
        sparkle.style.position = 'fixed';

        document.body.appendChild(sparkle);

        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 150 + 80;
        const destinationX = Math.cos(angle) * distance;
        const destinationY = Math.sin(angle) * distance;

        sparkle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${destinationX}px, ${destinationY}px) scale(0)`, opacity: 0 }
        ], {
            duration: Math.random() * 1000 + 1000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
            fill: 'forwards'
        });

        setTimeout(() => {
            sparkle.remove();
        }, 2000);
    }
}