const screens = document.querySelectorAll(".screen");

function showScreen(id) {
  screens.forEach(function (screen) {
    screen.classList.toggle("active", screen.id === id);
  });
  const canSwitchLanguage = id === "screen-welcome" || id === "screen-setup" || id === "screen-how";
  document.getElementById("btn-lang").hidden = !canSwitchLanguage;
  window.scrollTo(0, 0);
  const heading = document.querySelector(".screen.active h1, .screen.active h2");
  if (heading) {
    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }
}

document.getElementById("btn-start").addEventListener("click", function () {
  showScreen("screen-setup");
});

showScreen("screen-welcome");

const state = {
  names: [],
  totalRounds: 5,
  round: 1,
  totals: [0, 0, 0, 0],
  cardRoles: [],
  playerRoles: [],
  pickerIndex: 0,
  selectedCard: null,
  locked: false,
  scored: false
};

const cardTiles = document.querySelectorAll(".card-tile");
const doneButton = document.getElementById("btn-done");

function updatePickScreen() {
  document.getElementById("round-label").textContent =
    t("pick.round", { round: state.round, total: state.totalRounds });
  document.getElementById("pick-prompt").textContent =
    t("pick.prompt", { name: state.names[state.pickerIndex] });
  document.querySelectorAll("#turn-seals .seal").forEach(function (seal, i) {
    seal.classList.toggle("is-done", i < state.pickerIndex);
    seal.classList.toggle("is-current", i === state.pickerIndex);
  });
}

function startRound() {
  state.cardRoles = dealCards();
  playSound("shuffle");
  state.playerRoles = [];
  state.pickerIndex = 0;
  state.selectedCard = null;
  state.locked = false;
  state.scored = false;
  saveGame();
  cardTiles.forEach(function (tile) {
    tile.classList.remove("is-flipped", "is-taken");
  });
  doneButton.disabled = true;
  updatePickScreen();
  showScreen("screen-pick");
}

document.getElementById("setup-form").addEventListener("submit", function (event) {
  event.preventDefault();
  const errorBox = document.getElementById("setup-error");
  const names = [];
  for (let i = 1; i <= 4; i++) {
    names.push(document.getElementById("player" + i).value.trim());
  }
  const hasEmpty = names.some(function (name) {
    return name === "";
  });
  if (hasEmpty) {
  errorBox.textContent = t("error.empty");
    return;
  }
  const lowerNames = names.map(function (name) {
    return name.toLowerCase();
  });
  const hasDuplicate = lowerNames.some(function (name, index) {
    return lowerNames.indexOf(name) !== index;
  });
  if (hasDuplicate) {
    errorBox.textContent = t("error.duplicate");
    return;
  }
  errorBox.textContent = "";
  state.names = names;
  state.totalRounds = Number(document.getElementById("rounds").value);
  state.round = 1;
  state.totals = [0, 0, 0, 0];
  startRound();
});

const ROLE_IMAGES = {
  Raja: "assets/raja.svg",
  Mantri: "assets/mantri.svg",
  Chor: "assets/chor.svg",
  Sipahi: "assets/sipahi.svg"
};

cardTiles.forEach(function (tile, index) {
  tile.addEventListener("click", function () {
    if (state.selectedCard !== null || state.locked) {
      return;
    }
    if (tile.classList.contains("is-taken")) {
      return;
    }
    const role = state.cardRoles[index];
    const roleLabel = t("role." + role);
    tile.querySelector(".card-front").innerHTML =
      '<img src="' + ROLE_IMAGES[role] + '" alt="' + roleLabel + '">' +
      '<span class="role-name">' + roleLabel + "</span>";
    state.selectedCard = index;
       tile.classList.add("is-flipped");
    playSound("flip");
    doneButton.disabled = false;
  });
});

function showAnnouncement() {
  const rajaIndex = state.playerRoles.indexOf("Raja");
  const mantriIndex = state.playerRoles.indexOf("Mantri");
  document.getElementById("raja-name").textContent = state.names[rajaIndex];
  const rajaLabel = state.names[rajaIndex] + " (" + t("role.Raja") + ")";
  document.getElementById("who-raja-1").textContent = rajaLabel;
  document.getElementById("who-raja-2").textContent = rajaLabel;
  document.getElementById("who-mantri").textContent =
    state.names[mantriIndex] + " (" + t("role.Mantri") + ")";
  showScreen("screen-announce");
  revealDialogue();
}

doneButton.addEventListener("click", function () {
  if (state.selectedCard === null) {
    return;
  }
  const tile = cardTiles[state.selectedCard];
  state.playerRoles[state.pickerIndex] = state.cardRoles[state.selectedCard];
  tile.classList.remove("is-flipped");
    tile.classList.add("is-taken");
  playSound("done");
  state.selectedCard = null;
  doneButton.disabled = true;
  state.pickerIndex++;
  state.locked = true;
  setTimeout(function () {
    state.locked = false;
  }, 700);
  if (state.pickerIndex < 4) {
    updatePickScreen();
    document.getElementById("pick-prompt").focus({ preventScroll: true });
  } else {
    showAnnouncement();
  }
});

let guessOptions = [];

document.getElementById("btn-to-guess").addEventListener("click", function () {
  const mantriIndex = state.playerRoles.indexOf("Mantri");
  guessOptions = [];
  state.playerRoles.forEach(function (role, index) {
    if (role === "Chor" || role === "Sipahi") {
      guessOptions.push(index);
    }
  });
  document.getElementById("guess-prompt").textContent =
    t("guess.prompt", { name: state.names[mantriIndex] });
  document.getElementById("guess-name-0").textContent = state.names[guessOptions[0]];
  document.getElementById("guess-name-1").textContent = state.names[guessOptions[1]];
  showScreen("screen-guess");
});

function guessChor(guessedIndex) {
  if (state.scored) {
    return;
  }
  state.scored = true;
  const mantriIndex = state.playerRoles.indexOf("Mantri");
  const chorIndex = state.playerRoles.indexOf("Chor");
  const outcome = scoreRound(state.playerRoles, guessedIndex);

  outcome.points.forEach(function (pts, i) {
    state.totals[i] += pts;
  });
  document.getElementById("result-title").textContent =
    t(outcome.correct ? "result.correct" : "result.wrong");
  document.getElementById("result-text").textContent = outcome.correct
    ? t("result.found", { mantri: state.names[mantriIndex], chor: state.names[chorIndex] })
    : t("result.missed", {
        mantri: state.names[mantriIndex],
        guess: state.names[guessedIndex],
        chor: state.names[chorIndex],
        points: POINTS.Mantri
      });


  document.getElementById("result-title").classList.toggle("is-good", outcome.correct);
  const scene = document.getElementById("result-scene");
  scene.src = outcome.correct ? "assets/caught.svg" : "assets/escaped.svg";
  scene.alt = t(outcome.correct ? "result.altCaught" : "result.altEscaped");
  buildResultCards(outcome);

  document.getElementById("btn-next-round").textContent =
    t(state.round < state.totalRounds ? "result.next" : "result.final");
    showScreen("screen-result");
   popResultTitle();
  if (outcome.correct) {
    celebrate();
    playSound("win");
  } else {
    playSound("lose");
  }
}

document.getElementById("guess-option-0").addEventListener("click", function () {
  guessChor(guessOptions[0]);
});

document.getElementById("guess-option-1").addEventListener("click", function () {
  guessChor(guessOptions[1]);
});

function showFinal() {
  clearSavedGame();
  const winners = getWinners(state.totals);
  const winnerNames = winners.map(function (i) {
    return state.names[i];
  });
  document.getElementById("winner-text").textContent =
    t(winnerNames.length > 1 ? "final.winners" : "final.winner", { names: winnerNames.join(", ") });

  const list = document.getElementById("final-list");
  list.innerHTML = "";
  const finalRoles = ["Raja", "Mantri", "Sipahi", "Chor"];
  getRanking(state.names, state.totals).forEach(function (row) {
    const role = finalRoles[row.rank - 1];
    const item = document.createElement("div");
    item.className = "final-row" + (row.rank === 1 ? " is-first" : "");
    const seal = document.createElement("span");
    seal.className = "seal";
    seal.textContent = row.rank;
    const img = document.createElement("img");
    img.src = ROLE_IMAGES[role];
    img.alt = "";
    const text = document.createElement("span");
    text.className = "final-text";
    const roleName = document.createElement("span");
    roleName.className = "final-role";
    roleName.textContent = t("role." + role);
    const playerName = document.createElement("span");
    playerName.className = "final-name";
    playerName.textContent = row.name;
    text.append(roleName, playerName);
    const badge = document.createElement("span");
    badge.className = "points-badge";
    badge.textContent = row.total + " " + t("final.pts");
    item.append(seal, img, text, badge);
    list.appendChild(item);
  });

  showScreen("screen-final");
}

document.getElementById("btn-next-round").addEventListener("click", function () {
  if (!state.scored) {
    return;
  }
  if (state.round < state.totalRounds) {
    state.round++;
    startRound();
  } else {
    showFinal();
  }
});

document.getElementById("btn-play-again").addEventListener("click", function () {
  showScreen("screen-setup");
});

document.getElementById("btn-how").addEventListener("click", function () {
  showScreen("screen-how");
});

document.getElementById("btn-how-back").addEventListener("click", function () {
  showScreen("screen-welcome");
});

const CONFETTI_COLORS = ["#F2A900", "#8E1B2E", "#0E6B6B"];

function celebrate() {
  for (let i = 0; i < 30; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(piece);
    setTimeout(function () {
      piece.remove();
    }, 3200);
  }
}

function popResultTitle() {
  const title = document.getElementById("result-title");
  title.classList.remove("pop");
  void title.offsetWidth;
  title.classList.add("pop");
}

const SOUND_FILES = {
  flip: "assets/sounds/flip.ogg",
  done: "assets/sounds/done.ogg",
  shuffle: "assets/sounds/shuffle.ogg",
  win: "assets/sounds/win.ogg",
  lose: "assets/sounds/lose.ogg"
};

let soundOn = true;

function playSound(name) {
  if (!soundOn) {
    return;
  }
  const audio = new Audio(SOUND_FILES[name]);
  audio.play().catch(function () {});
}

document.getElementById("btn-sound").addEventListener("click", function () {
  soundOn = !soundOn;
  updateSoundLabel();
  this.setAttribute("aria-pressed", String(soundOn));
});

function updateSoundLabel() {
  const button = document.getElementById("btn-sound");
  button.textContent = t(soundOn ? "sound.on" : "sound.off");
}

function setLanguage(lang) {
  currentLang = lang;
  applyTranslations();
  updateSoundLabel();
  const langButton = document.getElementById("btn-lang");
  langButton.textContent = lang === "en" ? "हिन्दी" : "English";
  langButton.lang = lang === "en" ? "hi" : "en";
}

document.getElementById("btn-lang").addEventListener("click", function () {
  setLanguage(currentLang === "en" ? "hi" : "en");
});

setLanguage("en");

const SAVE_KEY = "rmcs-saved-game";

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      names: state.names,
      totalRounds: state.totalRounds,
      round: state.round,
      totals: state.totals
    }));
  } catch (error) {
    // Saving is optional, so the game simply goes on without it.
  }
}

function clearSavedGame() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch (error) {
    // Nothing to clear.
  }
}

function loadSavedGame() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) {
      return null;
    }
    const data = JSON.parse(raw);
    const valid =
      Array.isArray(data.names) && data.names.length === 4 &&
      data.names.every(function (name) { return typeof name === "string"; }) &&
      Array.isArray(data.totals) && data.totals.length === 4 &&
      data.totals.every(function (total) { return Number.isFinite(total); }) &&
      Number.isInteger(data.round) && Number.isInteger(data.totalRounds) &&
      data.round >= 1 && data.round <= data.totalRounds;
    return valid ? data : null;
  } catch (error) {
    return null;
  }
}

const resumeButton = document.getElementById("btn-resume");

function refreshResumeButton() {
  resumeButton.hidden = loadSavedGame() === null;
}

resumeButton.addEventListener("click", function () {
  const saved = loadSavedGame();
  if (saved === null) {
    refreshResumeButton();
    return;
  }
  state.names = saved.names;
  state.totalRounds = saved.totalRounds;
  state.round = saved.round;
  state.totals = saved.totals;
  startRound();
});

refreshResumeButton();

let announceTimers = [];

function revealDialogue() {
  announceTimers.forEach(clearTimeout);
  announceTimers = [];
  const lines = document.querySelectorAll("#screen-announce .line");
  lines.forEach(function (line) {
    line.classList.remove("show");
  });
  lines.forEach(function (line, i) {
    announceTimers.push(setTimeout(function () {
      line.classList.add("show");
    }, 500 + i * 1100));
  });
}

let resultTimers = [];

function buildResultCards(outcome) {
  resultTimers.forEach(clearTimeout);
  resultTimers = [];
  const grid = document.getElementById("result-cards");
  grid.innerHTML = "";
  ["Raja", "Mantri", "Sipahi", "Chor"].forEach(function (role, order) {
    const i = state.playerRoles.indexOf(role);
    const col = document.createElement("div");
    col.className = "col-6 col-md-3";
    const card = document.createElement("div");
    card.className = "result-card";
    if (outcome.points[i] > POINTS[role]) {
      card.classList.add("is-gain");
    } else if (outcome.points[i] < POINTS[role]) {
      card.classList.add("is-loss");
    }
    const inner = document.createElement("span");
    inner.className = "card-inner";
    const back = document.createElement("span");
    back.className = "card-face card-back";
    back.textContent = "?";
    const front = document.createElement("span");
    front.className = "card-face card-front";
    const img = document.createElement("img");
    img.src = ROLE_IMAGES[role];
    img.alt = "";
    const roleName = document.createElement("span");
    roleName.className = "role-name";
    roleName.textContent = t("role." + role);
    const who = document.createElement("span");
    who.className = "result-player";
    who.textContent = state.names[i];
    const badge = document.createElement("span");
    badge.className = "points-badge";
    badge.textContent = outcome.points[i];
    front.append(img, roleName, who, badge);
    inner.append(back, front);
    card.appendChild(inner);
    col.appendChild(card);
    grid.appendChild(col);
    resultTimers.push(setTimeout(function () {
      card.classList.add("is-flipped");
    }, 400 + order * 600));
  });
}