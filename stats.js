export function getTotal(player) {
  return player.r1 + (player.r2 ?? 0);
}

export function getMedal(total) {
  if (total >= 35) return 'goud';
  if (total >= 30) return 'zilver';
  if (total >= 25) return 'brons';
  return '';
}

export function getWinner(players) {
  let winner = players[0];
  for (const player of players) {
    const total = getTotal(player);
    const winnerTotal = getTotal(winner);
    if (total > winnerTotal || (total === winnerTotal && player.r2 > winner.r2)) {
      winner = player;
    }
  }
  return winner;
}

export function getAverage(players) {
  if (players.length === 0) return null;
  let sum = 0;
  for (const player of players) sum += getTotal(player);
  return sum / players.length;
}

export function countPassed(players) {
  return players.filter((player) => getTotal(player) >= 20).length;
}

export function findMostImproved(players) {
  let winner = null;
  let bestGain = 0;
  for (const player of players) {
    const gain = (player.r2 ?? 0) - player.r1;
    if (gain > bestGain) {
      winner = player;
      bestGain = gain;
    }
  }
  return winner;
}