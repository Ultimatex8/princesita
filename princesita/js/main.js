const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

setCanvasSize();
window.addEventListener('resize', setCanvasSize);

function random(min, max) {
    return Math.random() * (max - min) + min;
}

// --- Estrellas normales ---
const stars = [];
const numStars = 800;
for (let i = 0; i < numStars; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: random(0.5, 2),
        vx: random(-0.2, 0.2),
        vy: random(0.5, 1.5),
        opacity: random(0.3, 1),
        twinkleSpeed: random(0.005, 0.015)
    });
}

// --- Estrellas fugaces ---
const shootingStars = [];
function createShootingStar() {
    if (random(0, 100) < 1) { // Probabilidad de aparición
        shootingStars.push({
            x: random(0, canvas.width),
            y: random(-100, 0),
            len: random(10, 20),
            speed: random(5, 10),
            angle: Math.PI / 4, // Angulo de caida
            opacity: 1
        });
    }
}

// --- Nebulosas ---
function drawNebula() {
    const createGradient = (x, y, radius, color1, color2) => {
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        return gradient;
    };

    ctx.globalAlpha = 0.2;
    const nebula1 = createGradient(canvas.width * 0.2, canvas.height * 0.3, canvas.width * 0.3, 'rgba(100, 0, 255, 0.8)', 'rgba(100, 0, 255, 0)');
    ctx.fillStyle = nebula1;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const nebula2 = createGradient(canvas.width * 0.8, canvas.height * 0.7, canvas.width * 0.4, 'rgba(255, 100, 0, 0.6)', 'rgba(255, 100, 0, 0)');
    ctx.fillStyle = nebula2;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = 1;
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawNebula();

    // Dibujar estrellas normales
    stars.forEach(star => {
        ctx.beginPath();
        ctx.globalAlpha = star.opacity;
        ctx.fillStyle = 'white';
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fill();
    });
    ctx.globalAlpha = 1;

    // Dibujar estrellas fugaces
    shootingStars.forEach(ss => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(255, 255, 255, ${ss.opacity})`;
        ctx.lineWidth = 2;
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.len * Math.cos(ss.angle), ss.y - ss.len * Math.sin(ss.angle));
        ctx.stroke();
    });
}

function update() {
    // Actualizar estrellas normales (movimiento y parpadeo)
    stars.forEach(star => {
        star.x += star.vx;
        star.y += star.vy;

        star.opacity += star.twinkleSpeed;
        if (star.opacity > 1 || star.opacity < 0.3) {
            star.twinkleSpeed *= -1;
        }

        if (star.y > canvas.height + star.radius) {
            star.y = 0 - star.radius;
            star.x = Math.random() * canvas.width;
        }
        if (star.x < 0 - star.radius) {
            star.x = canvas.width + star.radius;
        } else if (star.x > canvas.width + star.radius) {
            star.x = 0 - star.radius;
        }
    });

    // Actualizar y eliminar estrellas fugaces
    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const ss = shootingStars[i];
        ss.x += ss.speed * Math.cos(ss.angle);
        ss.y += ss.speed * Math.sin(ss.angle);
        ss.opacity -= 0.02;

        if (ss.opacity <= 0) {
            shootingStars.splice(i, 1);
        }
    }

    createShootingStar();
}

function animate() {
    draw();
    update();
    requestAnimationFrame(animate);
}

animate();

// --- Date and Time ---
const dateTimeContainer = document.getElementById('datetime-container');

function updateDateTime() {
    const now = new Date();
    
    const optionsDate = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = now.toLocaleDateString('es-ES', optionsDate);
    
    const time = now.toLocaleTimeString('es-ES');

    dateTimeContainer.innerHTML = `${date}<br>${time}`;
}

setInterval(updateDateTime, 1000);
updateDateTime(); // Initial call
