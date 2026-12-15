"use strict";

/* Embedded dataset: country, capital, region. No external APIs — works fully offline. */
const DATA = [
  // Europe
  { country: "France", capital: "Paris", region: "Europe" },
  { country: "Germany", capital: "Berlin", region: "Europe" },
  { country: "Italy", capital: "Rome", region: "Europe" },
  { country: "Spain", capital: "Madrid", region: "Europe" },
  { country: "Portugal", capital: "Lisbon", region: "Europe" },
  { country: "United Kingdom", capital: "London", region: "Europe" },
  { country: "Ireland", capital: "Dublin", region: "Europe" },
  { country: "Netherlands", capital: "Amsterdam", region: "Europe" },
  { country: "Belgium", capital: "Brussels", region: "Europe" },
  { country: "Switzerland", capital: "Bern", region: "Europe" },
  { country: "Austria", capital: "Vienna", region: "Europe" },
  { country: "Poland", capital: "Warsaw", region: "Europe" },
  { country: "Czechia", capital: "Prague", region: "Europe" },
  { country: "Hungary", capital: "Budapest", region: "Europe" },
  { country: "Greece", capital: "Athens", region: "Europe" },
  { country: "Sweden", capital: "Stockholm", region: "Europe" },
  { country: "Norway", capital: "Oslo", region: "Europe" },
  { country: "Denmark", capital: "Copenhagen", region: "Europe" },
  { country: "Finland", capital: "Helsinki", region: "Europe" },
  { country: "Iceland", capital: "Reykjavik", region: "Europe" },
  { country: "Croatia", capital: "Zagreb", region: "Europe" },
  { country: "Romania", capital: "Bucharest", region: "Europe" },
  { country: "Bulgaria", capital: "Sofia", region: "Europe" },
  { country: "Ukraine", capital: "Kyiv", region: "Europe" },
  // Asia
  { country: "Japan", capital: "Tokyo", region: "Asia" },
  { country: "China", capital: "Beijing", region: "Asia" },
  { country: "India", capital: "New Delhi", region: "Asia" },
  { country: "Pakistan", capital: "Islamabad", region: "Asia" },
  { country: "Bangladesh", capital: "Dhaka", region: "Asia" },
  { country: "Nepal", capital: "Kathmandu", region: "Asia" },
  { country: "Thailand", capital: "Bangkok", region: "Asia" },
  { country: "Vietnam", capital: "Hanoi", region: "Asia" },
  { country: "Malaysia", capital: "Kuala Lumpur", region: "Asia" },
  { country: "Indonesia", capital: "Jakarta", region: "Asia" },
  { country: "Philippines", capital: "Manila", region: "Asia" },
  { country: "South Korea", capital: "Seoul", region: "Asia" },
  { country: "Mongolia", capital: "Ulaanbaatar", region: "Asia" },
  { country: "Kazakhstan", capital: "Astana", region: "Asia" },
  { country: "Uzbekistan", capital: "Tashkent", region: "Asia" },
  { country: "Iran", capital: "Tehran", region: "Asia" },
  { country: "Iraq", capital: "Baghdad", region: "Asia" },
  { country: "Saudi Arabia", capital: "Riyadh", region: "Asia" },
  { country: "United Arab Emirates", capital: "Abu Dhabi", region: "Asia" },
  { country: "Qatar", capital: "Doha", region: "Asia" },
  { country: "Kuwait", capital: "Kuwait City", region: "Asia" },
  { country: "Jordan", capital: "Amman", region: "Asia" },
  { country: "Lebanon", capital: "Beirut", region: "Asia" },
  { country: "Turkey", capital: "Ankara", region: "Asia" },
  { country: "Afghanistan", capital: "Kabul", region: "Asia" },
  { country: "Myanmar", capital: "Naypyidaw", region: "Asia" },
  // Africa
  { country: "Egypt", capital: "Cairo", region: "Africa" },
  { country: "Nigeria", capital: "Abuja", region: "Africa" },
  { country: "Kenya", capital: "Nairobi", region: "Africa" },
  { country: "Ethiopia", capital: "Addis Ababa", region: "Africa" },
  { country: "Ghana", capital: "Accra", region: "Africa" },
  { country: "Morocco", capital: "Rabat", region: "Africa" },
  { country: "Algeria", capital: "Algiers", region: "Africa" },
  { country: "Tunisia", capital: "Tunis", region: "Africa" },
  { country: "Libya", capital: "Tripoli", region: "Africa" },
  { country: "Sudan", capital: "Khartoum", region: "Africa" },
  { country: "Tanzania", capital: "Dodoma", region: "Africa" },
  { country: "Uganda", capital: "Kampala", region: "Africa" },
  { country: "Angola", capital: "Luanda", region: "Africa" },
  { country: "Zambia", capital: "Lusaka", region: "Africa" },
  { country: "Zimbabwe", capital: "Harare", region: "Africa" },
  { country: "Mozambique", capital: "Maputo", region: "Africa" },
  { country: "Madagascar", capital: "Antananarivo", region: "Africa" },
  { country: "Senegal", capital: "Dakar", region: "Africa" },
  { country: "Ivory Coast", capital: "Yamoussoukro", region: "Africa" },
  { country: "Cameroon", capital: "Yaounde", region: "Africa" },
  { country: "Mali", capital: "Bamako", region: "Africa" },
  { country: "Niger", capital: "Niamey", region: "Africa" },
  { country: "Somalia", capital: "Mogadishu", region: "Africa" },
  { country: "South Africa", capital: "Pretoria", region: "Africa" },
  // Americas
  { country: "United States", capital: "Washington, D.C.", region: "Americas" },
  { country: "Canada", capital: "Ottawa", region: "Americas" },
  { country: "Mexico", capital: "Mexico City", region: "Americas" },
  { country: "Brazil", capital: "Brasilia", region: "Americas" },
  { country: "Argentina", capital: "Buenos Aires", region: "Americas" },
  { country: "Chile", capital: "Santiago", region: "Americas" },
  { country: "Peru", capital: "Lima", region: "Americas" },
  { country: "Colombia", capital: "Bogota", region: "Americas" },
  { country: "Venezuela", capital: "Caracas", region: "Americas" },
  { country: "Ecuador", capital: "Quito", region: "Americas" },
  { country: "Bolivia", capital: "Sucre", region: "Americas" },
  { country: "Paraguay", capital: "Asuncion", region: "Americas" },
  { country: "Uruguay", capital: "Montevideo", region: "Americas" },
  { country: "Cuba", capital: "Havana", region: "Americas" },
  { country: "Jamaica", capital: "Kingston", region: "Americas" },
  { country: "Panama", capital: "Panama City", region: "Americas" },
  { country: "Costa Rica", capital: "San Jose", region: "Americas" },
  { country: "Guatemala", capital: "Guatemala City", region: "Americas" },
  { country: "Dominican Republic", capital: "Santo Domingo", region: "Americas" },
  { country: "Haiti", capital: "Port-au-Prince", region: "Americas" },
  // Oceania
  { country: "Australia", capital: "Canberra", region: "Oceania" },
  { country: "New Zealand", capital: "Wellington", region: "Oceania" },
  { country: "Fiji", capital: "Suva", region: "Oceania" },
  { country: "Papua New Guinea", capital: "Port Moresby", region: "Oceania" },
  { country: "Samoa", capital: "Apia", region: "Oceania" },
  { country: "Tonga", capital: "Nuku'alofa", region: "Oceania" },
  { country: "Vanuatu", capital: "Port Vila", region: "Oceania" },
  { country: "Solomon Islands", capital: "Honiara", region: "Oceania" },
  { country: "Kiribati", capital: "Tarawa", region: "Oceania" },
  { country: "Marshall Islands", capital: "Majuro", region: "Oceania" },
  { country: "Micronesia", capital: "Palikir", region: "Oceania" },
  { country: "Palau", capital: "Ngerulmud", region: "Oceania" },
  { country: "Nauru", capital: "Yaren", region: "Oceania" },
  { country: "Tuvalu", capital: "Funafuti", region: "Oceania" }
];

const QUESTIONS_PER_ROUND = 10;
const START_LIVES = 3;
const LETTERS = ["A", "B", "C", "D"];
const PRAISE = ["Correct — nicely done.", "Exactly right.", "Sharp geography.", "Spot on.", "You know the map."];

const el = {};
[
  "dataCountPill", "modeCapital", "modeCountry", "regionRow", "poolNote",
  "startBtn", "bestLine", "setupCard", "quizCard", "resultCard",
  "scoreVal", "streakVal", "livesVal", "questionMeta", "regionMeta",
  "progressBar", "questionLabel", "questionText", "questionHint",
  "optionsBox", "feedbackText", "nextBtn", "nextBtnText", "quitBtn",
  "resultTitle", "resultSub", "finalScore", "finalCorrect", "finalStreak",
  "finalAccuracy", "reviewList", "againBtn", "changeBtn"
].forEach(function (id) { el[id] = document.getElementById(id); });

let mode = "capital";       // "capital": country -> capital | "country": capital -> country
let region = "All";
let round = [];             // questions for this round
let qIndex = 0;
let score = 0;
let streak = 0;
let bestStreak = 0;
let lives = START_LIVES;
let answered = false;
let history = [];           // { entry, picked, correct, points }

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}

function poolFor(regionName) {
  return regionName === "All" ? DATA.slice() : DATA.filter(function (d) { return d.region === regionName; });
}

function answerOf(entry) { return mode === "capital" ? entry.capital : entry.country; }
function promptOf(entry) { return mode === "capital" ? entry.country : entry.capital; }

function buildQuestion(entry) {
  // Prefer distractors from the same region so options stay plausible.
  const sameRegion = shuffle(DATA.filter(function (d) { return d.region === entry.region && d !== entry; }));
  const others = shuffle(DATA.filter(function (d) { return d.region !== entry.region; }));
  const seen = {};
  seen[answerOf(entry)] = true;
  const options = [answerOf(entry)];
  sameRegion.concat(others).forEach(function (d) {
    if (options.length >= 4) return;
    const val = answerOf(d);
    if (!seen[val]) { seen[val] = true; options.push(val); }
  });
  return { entry: entry, options: shuffle(options) };
}

function refreshSetup() {
  el.modeCapital.classList.toggle("active", mode === "capital");
  el.modeCountry.classList.toggle("active", mode === "country");
  Array.prototype.forEach.call(el.regionRow.children, function (chip) {
    chip.classList.toggle("active", chip.getAttribute("data-region") === region);
  });
  const pool = poolFor(region);
  el.poolNote.innerHTML = "Drawing 10 questions from <strong>" + pool.length + " countries</strong>" +
    (region === "All" ? " across all regions." : " in " + region + ".");
  const best = Number(localStorage.getItem("era-capitals-best") || 0);
  el.bestLine.innerHTML = best > 0 ? "Your best score so far: <strong>" + best + "</strong>" : "";
}

function show(card) {
  [el.setupCard, el.quizCard, el.resultCard].forEach(function (c) {
    c.classList.toggle("hidden", c !== card);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderStats(popEl) {
  el.scoreVal.textContent = score;
  el.streakVal.textContent = "★ " + streak;
  let hearts = "";
  for (let i = 0; i < START_LIVES; i++) {
    hearts += i < lives ? "♥" : '<span class="lost">♥</span>';
  }
  el.livesVal.innerHTML = hearts;
  if (popEl) {
    popEl.classList.remove("pop");
    void popEl.offsetWidth; // restart animation
    popEl.classList.add("pop");
  }
}

function startRound() {
  const pool = shuffle(poolFor(region));
  round = pool.slice(0, QUESTIONS_PER_ROUND).map(buildQuestion);
  qIndex = 0; score = 0; streak = 0; bestStreak = 0; lives = START_LIVES; history = [];
  show(el.quizCard);
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = round[qIndex];
  renderStats();
  el.questionMeta.textContent = "Question " + (qIndex + 1) + " of " + round.length;
  el.regionMeta.textContent = region === "All" ? q.entry.region : region;
  el.progressBar.style.width = (qIndex / round.length * 100) + "%";
  el.questionLabel.textContent = mode === "capital" ? "What is the capital of" : "Which country has the capital";
  el.questionText.textContent = promptOf(q.entry);
  el.questionHint.innerHTML = mode === "capital"
    ? "Region: <strong>" + q.entry.region + "</strong>"
    : "Region: <strong>" + q.entry.region + "</strong> — pick the country.";
  el.feedbackText.textContent = "";
  el.feedbackText.className = "feedback";
  el.nextBtn.classList.add("hidden");

  el.optionsBox.innerHTML = "";
  q.options.forEach(function (option, i) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.innerHTML = '<span class="letter">' + LETTERS[i] + '</span><span class="opt-text"></span><span class="mark"></span>';
    btn.querySelector(".opt-text").textContent = option;
    btn.addEventListener("click", function () { pickAnswer(btn, option); });
    el.optionsBox.appendChild(btn);
  });
}

function pickAnswer(btn, option) {
  if (answered) return;
  answered = true;
  const q = round[qIndex];
  const correctAnswer = answerOf(q.entry);
  const isCorrect = option === correctAnswer;
  let points = 0;

  if (isCorrect) {
    streak += 1;
    bestStreak = Math.max(bestStreak, streak);
    points = 100 + Math.min(streak - 1, 5) * 20; // streak bonus, capped
    score += points;
  } else {
    streak = 0;
    lives -= 1;
  }
  history.push({ entry: q.entry, picked: option, correct: isCorrect, points: points });

  Array.prototype.forEach.call(el.optionsBox.children, function (b) {
    b.disabled = true;
    const val = b.querySelector(".opt-text").textContent;
    if (val === correctAnswer) {
      b.classList.add("correct");
      b.querySelector(".mark").textContent = "✓";
    } else if (b === btn) {
      b.classList.add("wrong");
      b.querySelector(".mark").textContent = "✕";
    } else {
      b.classList.add("dim");
    }
  });

  renderStats(isCorrect ? el.scoreVal : el.livesVal);
  el.progressBar.style.width = ((qIndex + 1) / round.length * 100) + "%";

  if (isCorrect) {
    el.feedbackText.className = "feedback good";
    el.feedbackText.textContent = PRAISE[Math.floor(Math.random() * PRAISE.length)] +
      " +" + points + " points" + (streak > 1 ? " — streak ★ " + streak + "!" : ".");
  } else {
    el.feedbackText.className = "feedback bad";
    el.feedbackText.textContent = "Not quite. " + q.entry.capital + " is the capital of " + q.entry.country + "." +
      (lives > 0 ? " " + lives + (lives === 1 ? " life" : " lives") + " left." : " No lives left.");
  }

  const isLast = qIndex >= round.length - 1 || lives <= 0;
  el.nextBtnText.textContent = isLast ? "See Results" : "Next Question";
  el.nextBtn.classList.remove("hidden");
  el.nextBtn.focus();
}

function finishRound() {
  const correctCount = history.filter(function (h) { return h.correct; }).length;
  const answeredCount = history.length;
  const accuracy = answeredCount ? Math.round(correctCount / answeredCount * 100) : 0;

  if (lives <= 0 && answeredCount < round.length) {
    el.resultTitle.textContent = "Out of lives";
    el.resultSub.textContent = "The map wins this time — you reached question " + answeredCount + " of " + round.length + ". Review below and run it back.";
  } else if (correctCount === round.length) {
    el.resultTitle.textContent = "Perfect round ★";
    el.resultSub.textContent = "All 10 correct. That is genuine atlas-level knowledge.";
  } else if (correctCount >= 7) {
    el.resultTitle.textContent = "Strong round";
    el.resultSub.textContent = "You clearly know your way around the world. A couple more and it is flawless.";
  } else if (correctCount >= 4) {
    el.resultTitle.textContent = "Round complete";
    el.resultSub.textContent = "A solid start — the review below is where the learning happens.";
  } else {
    el.resultTitle.textContent = "Round complete";
    el.resultSub.textContent = "Every expert started somewhere. Study the review, then try again.";
  }

  el.finalScore.textContent = score;
  el.finalCorrect.textContent = correctCount + " / " + round.length;
  el.finalStreak.textContent = "★ " + bestStreak;
  el.finalAccuracy.textContent = accuracy + "%";

  el.reviewList.innerHTML = "";
  history.forEach(function (h, i) {
    const li = document.createElement("li");
    li.className = h.correct ? "ok" : "no";
    li.style.animationDelay = (i * 0.05) + "s";
    const yourLine = h.correct
      ? "You answered correctly."
      : 'You picked <span class="yours-bad">' + escapeHtml(h.picked) + "</span>.";
    li.innerHTML =
      '<span class="r-icon">' + (h.correct ? "✓" : "✕") + "</span>" +
      '<div><div class="r-main">' + escapeHtml(h.entry.country) +
      ' <span>→</span> ' + escapeHtml(h.entry.capital) +
      ' <span>(' + escapeHtml(h.entry.region) + ")</span></div>" +
      '<div class="r-sub">' + yourLine + "</div></div>" +
      '<span class="r-pts">' + (h.correct ? "+" + h.points : "+0") + "</span>";
    el.reviewList.appendChild(li);
  });

  const best = Number(localStorage.getItem("era-capitals-best") || 0);
  if (score > best) localStorage.setItem("era-capitals-best", String(score));

  show(el.resultCard);
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

/* Wiring */
el.modeCapital.addEventListener("click", function () { mode = "capital"; refreshSetup(); });
el.modeCountry.addEventListener("click", function () { mode = "country"; refreshSetup(); });
Array.prototype.forEach.call(el.regionRow.children, function (chip) {
  chip.addEventListener("click", function () {
    region = chip.getAttribute("data-region");
    refreshSetup();
  });
});
el.startBtn.addEventListener("click", startRound);
el.againBtn.addEventListener("click", startRound);
el.changeBtn.addEventListener("click", function () { refreshSetup(); show(el.setupCard); });
el.quitBtn.addEventListener("click", function () { refreshSetup(); show(el.setupCard); });
el.nextBtn.addEventListener("click", function () {
  if (qIndex >= round.length - 1 || lives <= 0) {
    finishRound();
  } else {
    qIndex += 1;
    renderQuestion();
  }
});

/* Keyboard: 1–4 / A–D to answer, Enter for next. */
document.addEventListener("keydown", function (e) {
  if (el.quizCard.classList.contains("hidden")) return;
  if (!answered) {
    const map = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const idx = map[e.key.toLowerCase()];
    if (idx !== undefined && el.optionsBox.children[idx]) el.optionsBox.children[idx].click();
  } else if (e.key === "Enter" && document.activeElement !== el.nextBtn) {
    el.nextBtn.click();
  }
});

el.dataCountPill.textContent = DATA.length + " countries";
refreshSetup();
