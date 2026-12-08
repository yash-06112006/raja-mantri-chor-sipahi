const ROLES = ["Raja", "Mantri", "Chor", "Sipahi"];
const POINTS = { Raja: 1000, Mantri: 800, Sipahi: 500, Chor: 0 };

function shuffle(list) {
  const copy = list.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function dealCards() {
  return shuffle(ROLES);
}

function scoreRound(playerRoles, guessedIndex) {
  const mantriIndex = playerRoles.indexOf("Mantri");
  const chorIndex = playerRoles.indexOf("Chor");
  const correct = guessedIndex === chorIndex;
  const points = playerRoles.map(function (role) {
    return POINTS[role];
  });
  if (!correct) {
    points[mantriIndex] = 0;
    points[chorIndex] = POINTS.Mantri;
  }
  return { correct: correct, points: points };
}

function getWinners(totals) {
  const best = Math.max(...totals);
  const winners = [];
  totals.forEach(function (total, index) {
    if (total === best) {
      winners.push(index);
    }
  });
  return winners;
}

function getRanking(names, totals) {
  const rows = names.map(function (name, index) {
    return { name: name, total: totals[index] };
  });
  rows.sort(function (a, b) {
    return b.total - a.total;
  });
  rows.forEach(function (row, index) {
    if (index > 0 && row.total === rows[index - 1].total) {
      row.rank = rows[index - 1].rank;
    } else {
      row.rank = index + 1;
    }
  });
  return rows;
}