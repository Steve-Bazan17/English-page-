// Star system
const canvas = document.getElementById('stars-canvas');
const ctx = canvas.getContext('2d');
let stars = [];
function init() {
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    stars = Array.from({length: 150}, () => ({ x: Math.random()*canvas.width, y: Math.random()*canvas.height, r: Math.random()*1.5 }));
}
function animate() {
    ctx.clearRect(0,0,canvas.width, canvas.height);
    ctx.fillStyle = "white";
    stars.forEach(s => { ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI*2); ctx.fill(); });
    requestAnimationFrame(animate);
}
init(); animate();

// Game variables
let players = [];
let gameState = {
    p1: { score: 0, current: 0, mistakes: [] },
    p2: { score: 0, current: 0, mistakes: [] }
};

const bank = [
    { cat: "Passive", q: "The task ___ by the team.", options: ["was done", "did", "was do"], correct: 0 },
    { cat: "Translation", q: "Translate: 'Database'", options: ["Base de données", "Tableau", "Clavier"], correct: 0 },
    { cat: "Verbs", q: "Past of 'Buy'", options: ["Buyed", "Bought", "Boughten"], correct: 1 },
    { cat: "IT English", q: "What is a 'Bug'?", options: ["A feature", "An error", "A hardware"], correct: 1 }
];

function addPlayer() {
    const input = document.getElementById('player-input');
    if(input.value && players.length < 2) {
        players.push(input.value);
        document.getElementById('player-list').innerHTML += `<span class="chip">${input.value}</span>`;
        input.value = "";
    }
    document.getElementById('start-btn').disabled = players.length < 2;
}

function launchTest() {
    document.getElementById('setup-section').classList.add('hidden');
    document.getElementById('game-section').classList.remove('hidden');
    document.getElementById('name-p1').innerText = players[0];
    document.getElementById('name-p2').innerText = players[1];
    loadQ(1); loadQ(2);
}

function loadQ(pNum) {
    const key = 'p' + pNum;
    if(gameState[key].current >= bank.length) return checkEnd();
    
    const q = bank[gameState[key].current];
    document.getElementById(`cat-${key}`).innerText = q.cat;
    document.getElementById(`q-${key}`).innerText = q.q;
    
    const opts = document.getElementById(`opts-${key}`);
    opts.innerHTML = "";
    q.options.forEach((opt, i) => {
        const btn = document.createElement('button');
        btn.className = "option-btn";
        btn.innerText = opt;
        btn.onclick = () => submit(pNum, i);
        opts.appendChild(btn);
    });
}

function submit(pNum, idx) {
    const key = 'p' + pNum;
    const q = bank[gameState[key].current];
    if(idx === q.correct) {
        gameState[key].score += (30/bank.length);
    } else {
        gameState[key].mistakes.push(q.q);
        document.getElementById(`bar-${key}`).style.backgroundColor = "var(--magenta)";
    }
    gameState[key].current++;
    document.getElementById(`score-${key}`).innerText = Math.round(gameState[key].score);
    loadQ(pNum);
}

function checkEnd() {
    if(gameState.p1.current >= bank.length && gameState.p2.current >= bank.length) {
        showFinal();
    }
}

function showFinal() {
    const overlay = document.getElementById('overlay-animation');
    const total = gameState.p1.score + gameState.p2.score;
    overlay.classList.remove('hidden');
    overlay.classList.add(total >= 30 ? 'victory-anim' : 'defeat-anim');

    document.getElementById('game-section').classList.add('hidden');
    const res = document.getElementById('results-section');
    res.classList.remove('hidden');
    
    const report = document.getElementById('final-report');
    report.innerHTML = `
        <h1 style="color:var(--cyan)">MISSION REPORT</h1>
        <p>${players[0]}: ${Math.round(gameState.p1.score)}/30</p>
        <p>${players[1]}: ${Math.round(gameState.p2.score)}/30</p>
        <p style="font-size:0.8rem; margin:20px 0">Mistakes: ${gameState.p1.mistakes.concat(gameState.p2.mistakes).join(', ') || 'None'}</p>
        <button class="btn-launch" onclick="location.reload()">REBOOT SYSTEM</button>
    `;
}