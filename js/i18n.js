const TRANSLATIONS = {
  en: {
    "welcome.title": "Raja Mantri Chor Sipahi",
    "welcome.tagline": "Four players. One phone. Who is the Chor?",
    "welcome.start": "Start game",
    "welcome.how": "How to play",
    "welcome.resume": "Resume game",

    "setup.title": "Who is playing?",
    "setup.hint": "Four different names, up to 12 characters each.",
    "setup.player1": "Player 1",
    "setup.player2": "Player 2",
    "setup.player3": "Player 3",
    "setup.player4": "Player 4",
    "setup.rounds": "Number of rounds",
    "setup.begin": "Begin",

    "pick.round": "Round {round} of {total}",
    "pick.prompt": "{name}, pick a card.",
    "pick.hint": "Keep your card secret. Tap Done, then pass the phone.",
    "pick.done": "Done",

    "announce.title": "Raja main hoon!",
    "announce.q": "Who is my Mantri?",
    "announce.a": "I am!",
    "announce.cmd": "Find the Chor.",    "announce.next": "Continue",

    "guess.prompt": "{name}, who is the Chor?",
    "guess.hint": "Tap the name you think is the Chor.",

    "result.correct": "Chor caught!",
    "result.wrong": "The Chor escaped!",
    "result.altCaught": "The Chor behind bars",
    "result.altEscaped": "The Chor running away with the sack",
    "result.found": "{mantri} found the Chor, {chor}.",
    "result.missed": "{mantri} guessed {guess}, but the Chor was {chor}. The Chor takes {points} points!",
    "result.player": "Player",
    "result.role": "Role",
    "result.points": "Points",
    "result.next": "Next round",
    "result.final": "Final scoreboard",

    "final.title": "Final scoreboard",
    "final.rank": "Rank",
    "final.player": "Player",
    "final.total": "Total points",
    "final.again": "Play again",
    "final.pts": "points",
    "final.winner": "Winner: {names}",
    "final.winners": "Winners: {names}",

    "how.title": "How to play",
    "how.step1": "Sit together with one phone. Enter four names and choose how many rounds to play.",
    "how.step2": "Each round, four cards lie face-down. Take turns: tap a card, look at your role in secret, tap Done, then pass the phone.",
    "how.step3": "The roles are Raja (king), Mantri (minister), Sipahi (soldier) and Chor (thief). Never show your card to anyone.",
    "how.step4": "The Raja is announced. Then the Mantri guesses which of the two remaining players is the Chor.",
    "how.step5": "Points: Raja 1000, Mantri 800, Sipahi 500, Chor 0. If the Mantri guesses wrong, the Chor takes the 800 and the Mantri gets 0.",
    "how.step6": "After the last round, the player with the most points wins.",
    "how.back": "Back",

    "role.Raja": "Raja",
    "role.Mantri": "Mantri",
    "role.Chor": "Chor",
    "role.Sipahi": "Sipahi",

    "sound.on": "Sound: On",
    "sound.off": "Sound: Off",

    "error.empty": "Please enter all four names.",
    "error.duplicate": "Each player needs a different name."
  },
  hi: {}
};

let currentLang = "en";

const DYNAMIC_IDS = [
  "round-label",
  "pick-prompt",
  "announce-text",
  "guess-prompt",
  "result-title",
  "btn-next-round"
];

function t(key, vars) {
  let text = TRANSLATIONS[currentLang][key];
  if (text === undefined) {
    text = TRANSLATIONS.en[key];
  }
  if (text === undefined) {
    return key;
  }
  if (vars) {
    Object.keys(vars).forEach(function (name) {
      text = text.split("{" + name + "}").join(vars[name]);
    });
  }
  return text;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll("[data-i18n]").forEach(function (element) {
    if (DYNAMIC_IDS.indexOf(element.id) !== -1) {
      return;
    }
    element.textContent = t(element.dataset.i18n);
  });
}