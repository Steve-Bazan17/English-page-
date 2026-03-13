// =========================================
//  ENGLISH GAME — script.js
//  Student : Steve Bazan
//  Teacher : Benoit MARTINEZ
// =========================================

// ─────────────────────────────────────────
// STARS ANIMATION
// ─────────────────────────────────────────
(function () {
    const canvas = document.getElementById('stars-canvas');
    const ctx = canvas.getContext('2d');
    let stars = [];

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        stars = Array.from({ length: 260 }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 1.6 + 0.2,
            a: Math.random(),
            speed: Math.random() * 0.4 + 0.1,
            phase: Math.random() * Math.PI * 2
        }));
    }

    function draw(t) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        stars.forEach(s => {
            const alpha = 0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * 0.001 * s.speed + s.phase));
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(200,220,255,${alpha})`;
            ctx.fill();
        });
        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', resize);
    resize();
    requestAnimationFrame(draw);
})();

// ─────────────────────────────────────────
// NAV & UI UTILS
// ─────────────────────────────────────────
function navClick(e, id) {
    e.preventDefault();
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    e.target.classList.add('active');
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function scrollToHome(e) {
    e.preventDefault();
    document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
}

// ─────────────────────────────────────────
// PARTICIPANTS LOGIC
// ─────────────────────────────────────────
let participants = [];

function addParticipant() {
    const input = document.getElementById('participant-input');
    const name = input.value.trim();
    if (!name) return;
    if (participants.includes(name)) { input.value = ''; return; }
    participants.push(name);
    input.value = '';
    renderParticipants();
    refreshWheels();
    updateStartBtn();
}

function removeParticipant(name) {
    participants = participants.filter(p => p !== name);
    renderParticipants();
    refreshWheels();
    updateStartBtn();
}

function renderParticipants() {
    const list = document.getElementById('participants-list');
    list.innerHTML = '';
    participants.forEach(name => {
        const chip = document.createElement('div');
        chip.className = 'participant-chip';
        chip.innerHTML = `${name} <button class="btn btn-danger" onclick="removeParticipant('${name.replace(/'/g, "\\'")}')">✕</button>`;
        list.appendChild(chip);
    });
}

function updateStartBtn() {
    const btn = document.getElementById('start-btn');
    const hint = document.getElementById('player-count-hint');
    if (participants.length >= 2) {
        btn.disabled = false;
        hint.textContent = `${participants.length} participants ready!`;
        hint.style.color = 'rgba(0,240,255,0.5)';
    } else {
        btn.disabled = true;
        hint.textContent = 'Add at least 2 participants to start';
        hint.style.color = 'rgba(180,200,255,0.4)';
    }
}

// ─────────────────────────────────────────
// WHEEL RENDERING
// ─────────────────────────────────────────
const WHEEL_COLORS = [
    ['#00f0ff','#003a45'], ['#ff4fd8','#3a0030'], ['#ffe156','#3a3200'],
    ['#7c3aed','#1a0a45'], ['#00ff99','#00331f'], ['#ff6b35','#3a1500']
];

function getColors(i) { return WHEEL_COLORS[i % WHEEL_COLORS.length]; }

function refreshWheels() {
    drawWheel(document.getElementById('wheel1').getContext('2d'), participants, 280, 0);
    drawWheel(document.getElementById('wheel2').getContext('2d'), participants, 280, 0);
}

function drawWheel(ctx, names, size, rotation) {
    const cx = size / 2, cy = size / 2, r = size / 2 - 4;
    ctx.clearRect(0, 0, size, size);

    if (!names || names.length === 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10,16,40,0.9)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0,240,255,0.2)';
        ctx.lineWidth = 3;
        ctx.stroke();
        return;
    }

    const arc = (2 * Math.PI) / names.length;
    names.forEach((name, i) => {
        const start = rotation + i * arc;
        const end = start + arc;
        const [fill, dark] = getColors(i);

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, start, end);
        ctx.closePath();
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, dark);
        grad.addColorStop(1, fill + 'cc');
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(5,7,20,0.8)';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(start + arc / 2);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#fff';
        ctx.font = `bold ${Math.max(9, Math.min(14, 130 / names.length))}px Exo 2`;
        const label = name.length > 12 ? name.slice(0, 11) + '…' : name;
        ctx.fillText(label, r - 10, 4);
        ctx.restore();
    });
}

// ─────────────────────────────────────────
// SPIN LOGIC
// ─────────────────────────────────────────
let spinning = false;

function spinBothWheels() {
    if (spinning || participants.length < 2) return;
    spinning = true;
    document.getElementById('start-btn').disabled = true;
    
    const p = [...participants];
    const idx1 = Math.floor(Math.random() * p.length);
    let idx2;
    do { idx2 = Math.floor(Math.random() * p.length); } while (idx2 === idx1 && p.length > 1);

    const arc = (2 * Math.PI) / p.length;
    const baseSpins = 6 + Math.random() * 4;
    const target1 = -Math.PI / 2 - idx1 * arc - arc / 2 + baseSpins * 2 * Math.PI;
    const target2 = -Math.PI / 2 - idx2 * arc - arc / 2 + (baseSpins + 1.5) * 2 * Math.PI;

    const ctx1 = document.getElementById('wheel1').getContext('2d');
    const ctx2 = document.getElementById('wheel2').getContext('2d');
    
    const duration = 4000;
    const startTime = performance.now();

    function animate(ts) {
        const elapsed = ts - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 4);

        drawWheel(ctx1, p, 280, ease * target1);
        drawWheel(ctx2, p, 280, ease * target2);

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            document.getElementById('result1').textContent = '🏆 ' + p[idx1];
            document.getElementById('result2').textContent = '🏆 ' + p[idx2];
            showMatch(p[idx1], p[idx2]);
            spinning = false;
            document.getElementById('start-btn').disabled = false;
        }
    }
    requestAnimationFrame(animate);
}

function showMatch(p1, p2) {
    document.getElementById('match-p1').textContent = p1;
    document.getElementById('match-p2').textContent = p2;
    document.getElementById('match-result').style.display = 'block';
    
    // On attend 1.5s après le résultat pour lancer le jeu de casino
    setTimeout(() => {
        startCasinoGame(p1, p2);
    }, 1500);
}

// ─────────────────────────────────────────
// CASINO DUEL GAME LOGIC
// ─────────────────────────────────────────
let gameData = {
    p1: { name: "", points: 20, currentQ: null },
    p2: { name: "", points: 20, currentQ: null }
};

const questionBank = [
    { cat: "Passive Voice", q: "The software ___ by the team yesterday.", options: ["was updated", "updated", "is update"], correct: 0 },
    { cat: "IT Vocab", q: "What is a 'Bug'?", options: ["A feature", "An error", "A hardware part"], correct: 1 },
    { cat: "Active Voice", q: "The developer ___ the server.", options: ["fixed", "was fixed", "fixing"], correct: 0 },
    { cat: "Translation", q: "Translate: 'Database'", options: ["Base de données", "Tableau", "Clavier"], correct: 0 },
    { cat: "Networking", q: "What does IP stand for?", options: ["Internet Protocol", "Internal Post", "Instant Page"], correct: 0 }
];

function startCasinoGame(n1, n2) {
    gameData.p1.name = n1; 
    gameData.p2.name = n2;
    gameData.p1.points = 20; 
    gameData.p2.points = 20;
    
    document.getElementById('game-p1-name').textContent = n1;
    document.getElementById('game-p2-name').textContent = n2;
    document.getElementById('p1-points').textContent = "20";
    document.getElementById('p2-points').textContent = "20";
    
    document.getElementById('game-page').style.display = 'block';
    
    loadQuestion(1);
    loadQuestion(2);
    
    document.getElementById('game-page').scrollIntoView({ behavior: 'smooth' });
}

function loadQuestion(playerNum) {
    const pKey = 'p' + playerNum;
    const q = questionBank[Math.floor(Math.random() * questionBank.length)];
    gameData[pKey].currentQ = q;

    document.getElementById(`${pKey}-category`).textContent = q.cat;
    document.getElementById(`${pKey}-question`).textContent = q.q;
    
    const container = document.getElementById(`${pKey}-options`);
    container.innerHTML = '';
    
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary'; // Style réutilisé
        btn.style.width = "100%";
        btn.style.marginBottom = "5px";
        btn.textContent = opt;
        btn.onclick = () => processTurn(playerNum, idx);
        container.appendChild(btn);
    });
}

function processTurn(playerNum, choice) {
    const pKey = 'p' + playerNum;
    const betInput = document.getElementById(`${pKey}-bet`);
    let bet = parseInt(betInput.value);
    
    if (bet > gameData[pKey].points) bet = gameData[pKey].points;
    if (bet < 1) bet = 1;

    const isCorrect = (choice === gameData[pKey].currentQ.correct);

    if (isCorrect) {
        gameData[pKey].points += bet;
    } else {
        gameData[pKey].points -= bet;
    }

    document.getElementById(`${pKey}-points`).textContent = gameData[pKey].points;
    
    if (gameData[pKey].points <= 0) {
        endGame();
    } else {
        loadQuestion(playerNum);
    }
}

function endGame() {
    const winner = gameData.p1.points > gameData.p2.points ? gameData.p1.name : gameData.p2.name;
    const container = document.querySelector('.casino-container');
    
    const overlay = document.createElement('div');
    overlay.className = 'game-over-overlay';
    overlay.innerHTML = `
        <h1 style="color:var(--accent3); font-size:3rem; font-family:Orbitron">GAME OVER</h1>
        <p style="font-size:1.5rem; margin:20px 0; color:white">🏆 ${winner} wins the Casino Duel!</p>
        <button class="btn btn-primary" onclick="location.reload()">PLAY AGAIN</button>
    `;
    container.style.position = 'relative';
    container.appendChild(overlay);
}

// ─────────────────────────────────────────
// OWL TIPS LOGIC (Simplifié)
// ─────────────────────────────────────────
const tips = [
    { cat: 'Grammar', text: 'Adjectives come BEFORE the noun: "a beautiful day".' },
    { cat: 'Passive', text: 'Passive: be + past participle. "The cake was eaten."' },
    { cat: 'IT', text: 'A "Bug" is an error in the code.' }
];
let tipIndex = 0;

function renderTip() {
    const tip = tips[tipIndex];
    document.getElementById('tip-category').textContent = tip.cat;
    document.getElementById('tip-text').textContent = tip.text;
}
function nextTip() { tipIndex = (tipIndex + 1) % tips.length; renderTip(); }
function prevTip() { tipIndex = (tipIndex - 1 + tips.length) % tips.length; renderTip(); }
function toggleOwl() { document.getElementById('owl-tooltip').classList.toggle('visible'); }

// Initialisation
renderTip();
refreshWheels();