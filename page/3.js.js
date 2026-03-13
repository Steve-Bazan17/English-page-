// ============================================================
// DATA
// ============================================================
const mcqData = [
  {
    q: "The letter ___ by the secretary yesterday.",
    options: ["was typed", "typed", "is typed", "were typed"],
    correct: 0,
    explanation: "Past simple passive: was/were + past participle. Subject 'letter' is singular → 'was typed'."
  },
  {
    q: "The windows ___ cleaned every week.",
    options: ["is", "are", "were", "was"],
    correct: 1,
    explanation: "'Windows' is plural → use 'are'. Present simple passive: are + past participle."
  },
  {
    q: "A new school ___ built in our town next year.",
    options: ["is going to be", "going to be", "will built", "is built"],
    correct: 0,
    explanation: "Future passive: will be / is going to be + past participle."
  },
  {
    q: "The movie ___ already been released.",
    options: ["has", "have", "is", "was"],
    correct: 0,
    explanation: "Present perfect passive: has/have + been + past participle. 'Movie' is singular → 'has'."
  },
  {
    q: "Many mistakes ___ made during the exam.",
    options: ["was", "is", "were", "are been"],
    correct: 2,
    explanation: "'Mistakes' is plural → 'were'. Past simple passive."
  },
  {
    q: "The package ___ being delivered right now.",
    options: ["is", "was", "were", "has"],
    correct: 0,
    explanation: "Present continuous passive: is/are + being + past participle."
  },
  {
    q: "The report must ___ submitted before Friday.",
    options: ["be", "is", "been", "being"],
    correct: 0,
    explanation: "Modal passive: modal + be + past participle. → must be submitted."
  },
  {
    q: "All the cookies ___ eaten before we arrived.",
    options: ["had been", "has been", "were being", "will be"],
    correct: 0,
    explanation: "Past perfect passive: had been + past participle. 'Before we arrived' signals past perfect."
  }
];

const fillData = [
  {
    before: "The Eiffel Tower",
    after: "in 1889.",
    options: ["was built", "is built", "were built", "has build"],
    correct: 0,
    explanation: "Past simple passive: was + built. Singular subject."
  },
  {
    before: "English",
    after: "in many countries around the world.",
    options: ["is spoken", "speaks", "are spoken", "was spoken"],
    correct: 0,
    explanation: "Present simple passive: is + spoken. 'English' is singular."
  },
  {
    before: "The criminals",
    after: "by the police yesterday.",
    options: ["were arrested", "was arrested", "are arrested", "have arrested"],
    correct: 0,
    explanation: "Past simple passive with plural subject → were + arrested."
  },
  {
    before: "This song",
    after: "by millions of people right now.",
    options: ["is being heard", "is hear", "was being heard", "has been hearing"],
    correct: 0,
    explanation: "Present continuous passive: is being + past participle."
  },
  {
    before: "The results",
    after: "announced tomorrow morning.",
    options: ["will be", "will is", "are going", "were"],
    correct: 0,
    explanation: "Future passive: will be + past participle."
  },
  {
    before: "A new vaccine",
    after: "developed by scientists.",
    options: ["has been", "have been", "was being", "is been"],
    correct: 0,
    explanation: "Present perfect passive: has been + past participle. Singular subject."
  }
];

const puzzleData = [
  { fr: "Le gâteau est mangé.",              en: "The cake is eaten." },
  { fr: "La voiture a été réparée.",         en: "The car has been repaired." },
  { fr: "La lettre sera envoyée.",           en: "The letter will be sent." },
  { fr: "Le livre est en train d'être lu.",  en: "The book is being read." },
  { fr: "Les fenêtres avaient été cassées.", en: "The windows had been broken." },
  { fr: "Le match a été regardé.",           en: "The game was watched." }
];

const mascotTips = [
  "💡 Remember: Passive = Subject + TO BE + Past Participle!",
  "🤔 Are you sure that's the right form of 'to be'?",
  "⚠️ Check the subject! Is it singular or plural?",
  "📚 Past participle ≠ simple past! 'wrote' vs 'written'",
  "🕐 Think about the tense first, then build the passive.",
  "🔍 Look for time clues: 'yesterday' = past, 'right now' = continuous!",
  "💭 Modal verbs (must, should, can) + be + past participle.",
  "✨ 'By + agent' is optional in passive voice!",
  "🎯 Perfect tenses: have/has/had + BEEN + past participle.",
  "🌟 You're doing great, keep going!"
];

// ============================================================
// STATE
// ============================================================
let score          = 0;
let totalQuestions = mcqData.length + fillData.length + puzzleData.length;
let answered       = 0;
let errors         = [];
let mcqAnswers     = new Array(mcqData.length).fill(null);
let fillAnswers    = new Array(fillData.length).fill(null);
let puzzleMatches  = {};
let puzzleSelectedFr = null;
let mascotTipIndex = 0;
let mascotTimer;

const correctEmojis = ['🎉','✨','🔥','💪','⭐','🌟','👏','🎯'];
const wrongEmojis   = ['😬','💀','😅','🤔','😓','📚','💡','🤦'];

// ============================================================
// HELPERS
// ============================================================
function getCorrectEmoji() { return correctEmojis[Math.floor(Math.random() * correctEmojis.length)]; }
function getWrongEmoji()   { return wrongEmojis[Math.floor(Math.random() * wrongEmojis.length)]; }

function updateProgress() {
  const pct = (answered / totalQuestions * 100).toFixed(0);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent  = `${answered}/${totalQuestions} answered`;
  document.getElementById('currentScore').textContent  = score;
}

// ============================================================
// STARS
// ============================================================
(function createStars() {
  const container = document.getElementById('stars');
  for (let i = 0; i < 80; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() * 3 + 1;
    star.style.cssText = `
      width:${size}px; height:${size}px;
      top:${Math.random() * 100}%; left:${Math.random() * 100}%;
      animation-delay:${Math.random() * 3}s;
      animation-duration:${Math.random() * 3 + 2}s
    `;
    container.appendChild(star);
  }
})();

// ============================================================
// MASCOT
// ============================================================
const mascotEl = document.getElementById('mascot');
const bubble   = document.getElementById('mascotBubble');

function showMascotTip(tip) {
  bubble.textContent = tip;
  bubble.classList.add('show');
  clearTimeout(mascotTimer);
  mascotTimer = setTimeout(() => bubble.classList.remove('show'), 5000);
}

mascotEl.addEventListener('click', () => {
  showMascotTip(mascotTips[mascotTipIndex % mascotTips.length]);
  mascotTipIndex++;
});

setInterval(() => {
  if (Math.random() < 0.3) {
    showMascotTip(mascotTips[Math.floor(Math.random() * mascotTips.length)]);
  }
}, 15000);

// ============================================================
// BUILD MCQ
// ============================================================
function buildMCQ() {
  const container = document.getElementById('mcq-container');
  mcqData.forEach((item, i) => {
    const card  = document.createElement('div');
    card.className = 'question-card';
    card.id = `mcq-${i}`;

    const hint = i < 3
      ? '<span class="hint-tag">💡 Think about the tense</span>'
      : i < 6
        ? '<span class="hint-tag">💡 Check singular/plural</span>'
        : '';

    card.innerHTML = `
      <div class="q-number">Question ${i + 1}</div>
      ${hint}
      <div class="q-text">${item.q}</div>
      <div class="options" id="mcq-opts-${i}">
        ${item.options.map((opt, j) => `
          <button class="option-btn" onclick="selectMCQ(${i},${j})" id="mcq-opt-${i}-${j}">
            <span style="color:var(--muted);margin-right:8px">${String.fromCharCode(65 + j)}.</span>${opt}
          </button>`).join('')}
      </div>
      <div class="feedback-msg" id="mcq-feedback-${i}">
        <span id="mcq-emoji-${i}" style="font-size:1.5rem"></span>
        <span id="mcq-msg-${i}"></span>
      </div>
    `;
    container.appendChild(card);
  });
}

function selectMCQ(qIdx, optIdx) {
  if (mcqAnswers[qIdx] !== null) return;
  mcqAnswers[qIdx] = optIdx;
  answered++;

  const isCorrect = optIdx === mcqData[qIdx].correct;
  if (isCorrect) score += 5;

  document.querySelectorAll(`#mcq-opts-${qIdx} .option-btn`).forEach((btn, j) => {
    btn.disabled = true;
    if (j === mcqData[qIdx].correct)          btn.classList.add('correct-ans');
    else if (j === optIdx && !isCorrect)       btn.classList.add('wrong-ans');
  });

  const card = document.getElementById(`mcq-${qIdx}`);
  card.classList.add(isCorrect ? 'correct' : 'wrong');

  const fb = document.getElementById(`mcq-feedback-${qIdx}`);
  fb.classList.add(isCorrect ? 'correct' : 'wrong');
  document.getElementById(`mcq-emoji-${qIdx}`).textContent = isCorrect ? getCorrectEmoji() : getWrongEmoji();
  document.getElementById(`mcq-msg-${qIdx}`).textContent   = isCorrect
    ? `✅ Correct! +5 points — ${mcqData[qIdx].explanation}`
    : `❌ Incorrect. Correct: "${mcqData[qIdx].options[mcqData[qIdx].correct]}" — ${mcqData[qIdx].explanation}`;

  if (!isCorrect) {
    errors.push({
      section:  'MCQ',
      question: mcqData[qIdx].q,
      yours:    mcqData[qIdx].options[optIdx],
      correct:  mcqData[qIdx].options[mcqData[qIdx].correct],
      tip:      mcqData[qIdx].explanation
    });
  }

  updateProgress();
  showMascotTip(isCorrect
    ? mascotTips[Math.floor(Math.random() * 4)]
    : "🤔 Hmm, think about tense and subject agreement next time!"
  );
}

// ============================================================
// BUILD FILL-IN
// ============================================================
function buildFill() {
  const container = document.getElementById('fill-container');
  fillData.forEach((item, i) => {
    const card = document.createElement('div');
    card.className = 'question-card';
    card.id = `fill-${i}`;
    card.innerHTML = `
      <div class="q-number">Completion ${i + 1}</div>
      <div class="q-text">
        ${item.before}
        <select class="inline-select" id="fill-sel-${i}" onchange="checkFill(${i})">
          <option value="">— choose —</option>
          ${item.options.map((opt, j) => `<option value="${j}">${opt}</option>`).join('')}
        </select>
        ${item.after}
      </div>
      <div class="feedback-msg" id="fill-feedback-${i}">
        <span id="fill-emoji-${i}" style="font-size:1.5rem"></span>
        <span id="fill-msg-${i}"></span>
      </div>
    `;
    container.appendChild(card);
  });
}

function checkFill(i) {
  const sel = document.getElementById(`fill-sel-${i}`);
  if (sel.value === '' || fillAnswers[i] !== null) return;
  fillAnswers[i] = parseInt(sel.value);
  sel.disabled = true;
  answered++;

  const isCorrect = fillAnswers[i] === fillData[i].correct;
  if (isCorrect) score += 5;

  sel.classList.add(isCorrect ? 'correct-sel' : 'wrong-sel');
  const card = document.getElementById(`fill-${i}`);
  card.classList.add(isCorrect ? 'correct' : 'wrong');

  const fb = document.getElementById(`fill-feedback-${i}`);
  fb.classList.add(isCorrect ? 'correct' : 'wrong');
  document.getElementById(`fill-emoji-${i}`).textContent = isCorrect ? getCorrectEmoji() : getWrongEmoji();
  document.getElementById(`fill-msg-${i}`).textContent   = isCorrect
    ? `✅ Perfect! +5 pts — ${fillData[i].explanation}`
    : `❌ The correct answer is: "${fillData[i].options[fillData[i].correct]}" — ${fillData[i].explanation}`;

  if (!isCorrect) {
    errors.push({
      section:  'Fill-in',
      question: `${fillData[i].before} ___ ${fillData[i].after}`,
      yours:    fillData[i].options[fillAnswers[i]],
      correct:  fillData[i].options[fillData[i].correct],
      tip:      fillData[i].explanation
    });
  }
  updateProgress();
}

// ============================================================
// BUILD PUZZLE
// ============================================================
function buildPuzzle() {
  const frCol = document.getElementById('french-col');
  const enCol = document.getElementById('english-col');

  const shuffledFr = [...puzzleData].sort(() => Math.random() - 0.5);
  const shuffledEn = [...puzzleData].sort(() => Math.random() - 0.5);

  shuffledFr.forEach((item, i) => {
    const el = document.createElement('div');
    el.className   = 'puzzle-item';
    el.id          = `fr-${i}`;
    el.dataset.key = item.fr;
    el.textContent = item.fr;
    el.addEventListener('click', () => selectFrench(el));
    frCol.appendChild(el);
  });

  shuffledEn.forEach((item, i) => {
    const el = document.createElement('div');
    el.className   = 'puzzle-item';
    el.id          = `en-${i}`;
    el.dataset.key = item.fr;   // keyed by French counterpart
    el.textContent = item.en;
    el.addEventListener('click', () => selectEnglish(el));
    enCol.appendChild(el);
  });
}

function selectFrench(el) {
  if (el.classList.contains('matched')) return;
  document.querySelectorAll('.puzzle-item.selected-fr').forEach(e => e.classList.remove('selected-fr'));
  puzzleSelectedFr = el;
  el.classList.add('selected-fr');
  showMascotTip("🇬🇧 Now click the matching English passive voice phrase!");
}

function selectEnglish(el) {
  if (!puzzleSelectedFr) {
    showMascotTip("🇫🇷 First, click a French phrase on the left!");
    return;
  }
  if (el.classList.contains('matched')) return;

  const isMatch = el.dataset.key === puzzleSelectedFr.dataset.key;

  if (isMatch) {
    puzzleSelectedFr.classList.remove('selected-fr');
    puzzleSelectedFr.classList.add('matched');
    el.classList.add('matched');
    puzzleMatches[puzzleSelectedFr.dataset.key] = true;
    puzzleSelectedFr = null;
    score += 5;
    answered++;
    updateProgress();
    showMascotTip(getCorrectEmoji() + " Perfect match! Well done!");

    if (Object.keys(puzzleMatches).length === puzzleData.length) {
      const fb = document.getElementById('puzzle-feedback');
      fb.style.cssText = 'display:block;background:rgba(0,230,118,0.1);color:var(--green);border:1px solid rgba(0,230,118,0.3);margin-top:15px;padding:10px;border-radius:10px;text-align:center;font-weight:700;';
      fb.textContent   = '🎉 All pairs matched! Excellent!';
    }
  } else {
    el.classList.add('wrong-match');
    puzzleSelectedFr.classList.add('wrong-match');
    setTimeout(() => {
      el.classList.remove('wrong-match');
      if (puzzleSelectedFr) puzzleSelectedFr.classList.remove('wrong-match');
    }, 600);
    showMascotTip("❌ Not quite! Try again — think about the meaning!");
    errors.push({
      section:  'Puzzle',
      question: `Match: ${puzzleSelectedFr.dataset.key}`,
      yours:    el.textContent,
      correct:  puzzleData.find(p => p.fr === puzzleSelectedFr.dataset.key)?.en || '?',
      tip:      "Look at the tense clues in the French sentence."
    });
    puzzleSelectedFr.classList.remove('selected-fr');
    puzzleSelectedFr = null;
  }
}

// ============================================================
// SUBMIT
// ============================================================
function submitAll() {
  mcqData.forEach((item, i) => {
    if (mcqAnswers[i] === null) {
      errors.push({ section: 'MCQ', question: item.q, yours: '(no answer)', correct: item.options[item.correct], tip: item.explanation });
    }
  });
  fillData.forEach((item, i) => {
    if (fillAnswers[i] === null) {
      errors.push({ section: 'Fill-in', question: `${item.before} ___ ${item.after}`, yours: '(no answer)', correct: item.options[item.correct], tip: item.explanation });
    }
  });

  const maxScore = (mcqData.length + fillData.length + puzzleData.length) * 5;
  showResults(score, maxScore);
}

// ============================================================
// RESULTS
// ============================================================
function showResults(pts, max) {
  document.getElementById('quiz-screen').style.display    = 'none';
  const res = document.getElementById('results-screen');
  res.style.display = 'block';
  res.scrollIntoView({ behavior: 'smooth' });

  const pct = (pts / max) * 100;
  let title, appreciation, comment, color, tips;

  if (pct >= 90) {
    title        = "🏆 LEGENDARY!";
    appreciation = "Passive Voice Master Unlocked! 🎖️";
    comment      = "You are absolutely incredible! Your understanding of the passive voice is flawless. You handle tenses, singular/plural agreement, and complex forms with ease. Keep up this amazing work!";
    color        = '#ffd700';
    tips         = ["Keep challenging yourself with more complex passive structures like passive infinitives.", "Try using passive voice in your own writing for extra practice."];
    triggerCelebration('epic');
  } else if (pct >= 75) {
    title        = "⭐ EXCELLENT!";
    appreciation = "Great command of the passive voice!";
    comment      = "Fantastic work! You clearly understand the core mechanics of passive voice. A few areas to polish, but overall your performance is impressive and shows solid grammar foundations.";
    color        = '#00d4ff';
    tips         = ["Review past perfect passive (had been + p.p.)", "Watch out for agreement: is vs are, was vs were."];
    triggerCelebration('good');
  } else if (pct >= 55) {
    title        = "👍 GOOD JOB!";
    appreciation = "You're on the right track!";
    comment      = "You have a decent understanding of passive voice but some tenses or agreement rules are tripping you up. With a bit more practice, you'll be confident and accurate!";
    color        = '#a855f7';
    tips         = ["Focus on: Subject-verb agreement in passive.", "Study the difference between present perfect and simple past passive.", "Practice converting active sentences to passive daily."];
    triggerCelebration('ok');
  } else if (pct >= 35) {
    title        = "📚 KEEP PRACTICING!";
    appreciation = "The passive is waiting for you to master it!";
    comment      = "You're getting the basics, but passive voice still needs more attention. Don't give up — focus on the formula: Subject + TO BE (conjugated) + Past Participle. Review the rules and try again!";
    color        = '#ff9800';
    tips         = ["Start with simple present passive: is/are + past participle.", "Learn common irregular past participles: written, made, broken, seen.", "Always identify the tense first, then apply the passive formula."];
    triggerLoseAnim('almost');
  } else {
    title        = "💀 OUCH!";
    appreciation = "Time for some serious revision!";
    comment      = "Don't be discouraged! The passive voice is tricky, but totally learnable. Read the rules carefully, review your mistakes below, and try again. You've got this!";
    color        = '#e94560';
    tips         = ["Review: What is passive voice? Why do we use it?", "Master the formula: TO BE + Past Participle.", "Practice each tense separately before mixing them.", "Use flashcards for irregular past participles."];
    triggerLoseAnim('hard');
  }

  document.getElementById('resultTitle').textContent          = title;
  document.getElementById('resultTitle').style.color          = color;
  document.getElementById('bigScore').textContent             = pts;
  document.getElementById('scoreFraction').textContent        = `/ ${max} pts`;
  document.getElementById('scoreCircle').style.borderColor    = color;
  document.getElementById('scoreCircle').style.color          = color;
  document.getElementById('appreciationText').style.color     = color;
  document.getElementById('appreciationText').textContent     = appreciation;
  document.getElementById('commentText').textContent          = comment;

  document.getElementById('tipsBox').innerHTML = `<h3>🎯 Points to Improve</h3>` +
    tips.map(t => `<div class="tip-item"><span>→</span><span>${t}</span></div>`).join('');

  const uniqueErrors = errors.filter((e, i, arr) => arr.findIndex(x => x.question === e.question) === i);
  const errBox = document.getElementById('errorsBox');
  if (uniqueErrors.length === 0) {
    errBox.innerHTML = `<h3 style="color:var(--green)">✅ No Errors — Perfect!</h3>`;
  } else {
    errBox.innerHTML = `<h3>❌ Mistakes & Solutions (${uniqueErrors.length})</h3>` +
      uniqueErrors.map(e => `
        <div class="error-item">
          <div style="font-weight:700;margin-bottom:5px">📝 ${e.section}: <em>${e.question}</em></div>
          <div>Your answer: <span class="your-ans">"${e.yours}"</span></div>
          <div>Correct: <span class="correct-ans-text">"${e.correct}"</span></div>
          <div style="color:var(--muted);font-size:0.85rem;margin-top:4px">💡 ${e.tip}</div>
        </div>`).join('');
  }
}

// ============================================================
// ANIMATIONS
// ============================================================
function triggerCelebration(level) {
  const cel = document.getElementById('celebration');
  cel.style.display = 'block';

  const colors = level === 'epic'
    ? ['#ffd700','#ff6b6b','#4ecdc4','#a855f7','#00d4ff','#ff9f43']
    : level === 'good'
      ? ['#00d4ff','#a855f7','#00e676']
      : ['#a855f7','#ffd700'];

  const count = level === 'epic' ? 150 : level === 'good' ? 80 : 40;

  for (let i = 0; i < count; i++) {
    setTimeout(() => {
      const piece = document.createElement('div');
      piece.className  = 'confetti-piece';
      piece.style.cssText = `
        left:${Math.random() * 100}%; top:-20px;
        background:${colors[Math.floor(Math.random() * colors.length)]};
        border-radius:${Math.random() > 0.5 ? '50%' : '2px'};
        width:${Math.random() * 12 + 6}px; height:${Math.random() * 12 + 6}px;
        animation-duration:${Math.random() * 2 + 1.5}s;
        animation-delay:${Math.random()}s;
      `;
      cel.appendChild(piece);
      setTimeout(() => piece.remove(), 4000);
    }, i * 30);
  }
  setTimeout(() => { cel.style.display = 'none'; }, 8000);
}

function triggerLoseAnim(level) {
  const loseDiv = document.getElementById('lose-anim');
  loseDiv.style.display = 'flex';
  loseDiv.querySelector('.lose-text').textContent = level === 'hard' ? '😵' : '😬';
  setTimeout(() => { loseDiv.style.display = 'none'; }, 3000);
}

// ============================================================
// RETRY
// ============================================================
function retryQuiz() {
  score = 0; answered = 0; errors = [];
  mcqAnswers    = new Array(mcqData.length).fill(null);
  fillAnswers   = new Array(fillData.length).fill(null);
  puzzleMatches = {}; puzzleSelectedFr = null;

  document.getElementById('mcq-container').innerHTML  = '';
  document.getElementById('fill-container').innerHTML = '';
  document.getElementById('french-col').innerHTML     = '';
  document.getElementById('english-col').innerHTML    = '';
  document.getElementById('puzzle-feedback').style.display = 'none';

  document.getElementById('results-screen').style.display = 'none';
  document.getElementById('quiz-screen').style.display    = 'block';

  buildMCQ(); buildFill(); buildPuzzle();
  updateProgress();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  showMascotTip("🔄 Welcome back! You've got this! Good luck! 🍀");
}

// ============================================================
// INIT
// ============================================================
buildMCQ();
buildFill();
buildPuzzle();
updateProgress();
setTimeout(() => showMascotTip("👋 Hi! I'm Owly! Click me anytime for grammar tips! 🦉"), 2000);
