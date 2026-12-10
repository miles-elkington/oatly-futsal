/* ============================================
   Oatly Joga BonitOAT — Data & Logic
   ============================================ */

const TEAMS = {
  barrelone:  { name: 'Barrel One',                logo: 'assets/branding/teams/BARREL_LOGO_1538x320.webp' },
  skittle:    { name: 'Skittle Lane',              logo: 'assets/branding/teams/skittle-lane.png' },
  mecca:      { name: 'Mecca Coffee',              logo: 'assets/branding/teams/mecca-coffee.png' },
  brighter:   { name: 'Brighter Solstice United',  logo: 'assets/branding/teams/Brighter solstice United NEW.svg' },
  deadwax:    { name: 'Deadwax FC',                logo: 'assets/branding/teams/Deadwax-13.png' },
  grifter:    { name: 'The Orange Goblins',        logo: 'assets/branding/teams/GRIFTER-LOGO-NO-SHADE-ORANGE.png' },
  soulmate:   { name: 'Soulmate FC',               logo: 'assets/branding/teams/soulmate-colour-cropped.png' },
};

// 14 round-robin matches in 5 rounds (each team plays once per round; 4 x 3 games + 1 x 2)
const FIXTURES = [
  { id: 'rr01', round: 1, home: 'barrelone', away: 'skittle' },
  { id: 'rr02', round: 1, home: 'mecca',     away: 'brighter' },
  { id: 'rr03', round: 1, home: 'deadwax',   away: 'grifter' },
  { id: 'rr04', round: 2, home: 'soulmate',  away: 'barrelone' },
  { id: 'rr05', round: 2, home: 'brighter',  away: 'skittle' },
  { id: 'rr06', round: 2, home: 'mecca',     away: 'grifter' },
  { id: 'rr07', round: 3, home: 'soulmate',  away: 'deadwax' },
  { id: 'rr08', round: 3, home: 'barrelone', away: 'brighter' },
  { id: 'rr09', round: 3, home: 'grifter',   away: 'skittle' },
  { id: 'rr10', round: 4, home: 'mecca',     away: 'deadwax' },
  { id: 'rr11', round: 4, home: 'soulmate',  away: 'brighter' },
  { id: 'rr12', round: 4, home: 'barrelone', away: 'grifter' },
  { id: 'rr13', round: 5, home: 'deadwax',   away: 'skittle' },
  { id: 'rr14', round: 5, home: 'soulmate',  away: 'mecca' },
];

// Finals match IDs
const FINALS_IDS = {
  sf1: 'sf1',
  sf2: 'sf2',
  gf: 'gf',
};

/**
 * Compute standings from match data
 * @param {Object} matches - { matchId: { homeScore, awayScore } }
 * @returns {Array} sorted standings
 */
function computeStandings(matches) {
  const stats = {};

  // Init all teams
  Object.keys(TEAMS).forEach(id => {
    stats[id] = { id, p: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0, gd: 0, pts: 0 };
  });

  // Process round-robin matches only
  FIXTURES.forEach(fix => {
    const m = matches[fix.id];
    if (!m || m.homeScore === undefined || m.awayScore === undefined) return;

    const hs = parseInt(m.homeScore);
    const as = parseInt(m.awayScore);
    if (isNaN(hs) || isNaN(as)) return;

    const home = stats[fix.home];
    const away = stats[fix.away];

    home.p++; away.p++;
    home.gf += hs; home.ga += as;
    away.gf += as; away.ga += hs;

    if (hs > as) {
      home.w++; home.pts += 3;
      away.l++;
    } else if (hs < as) {
      away.w++; away.pts += 3;
      home.l++;
    } else {
      home.d++; home.pts += 1;
      away.d++; away.pts += 1;
    }
  });

  // Compute GD and sort
  Object.values(stats).forEach(s => { s.gd = s.gf - s.ga; });

  return Object.values(stats).sort((a, b) => {
    if (b.pts !== a.pts) return b.pts - a.pts;
    if (b.gd !== a.gd) return b.gd - a.gd;
    return b.gf - a.gf;
  });
}

/**
 * A match is complete once it has a score and isn't currently live
 */
function isMatchComplete(m) {
  return !!m && m.homeScore !== undefined && m.awayScore !== undefined && !m.live;
}

/**
 * The match currently being played (only one at a time), or null
 * @returns {Object|null} { id, home, away, homeScore, awayScore, round? }
 */
function getLiveMatch(matches) {
  const id = Object.keys(matches).find(k => matches[k] && matches[k].live);
  if (!id) return null;
  const fix = FIXTURES.find(f => f.id === id);
  return { id, ...matches[id], round: fix ? fix.round : null };
}

const NUM_ROUNDS = Math.max(...FIXTURES.map(f => f.round));

/**
 * Determine which round is currently active based on match data
 */
function getCurrentRound(matches) {
  for (let round = 1; round <= NUM_ROUNDS; round++) {
    const roundFixtures = FIXTURES.filter(f => f.round === round);
    const allComplete = roundFixtures.every(f => isMatchComplete(matches[f.id]));
    if (!allComplete) return round;
  }
  return NUM_ROUNDS; // all complete
}

/**
 * Check if all round-robin matches are complete
 */
function isRoundRobinComplete(matches) {
  return FIXTURES.every(f => isMatchComplete(matches[f.id]));
}

/**
 * Get the top 4 team IDs from standings
 */
function getTop4(standings) {
  return standings.slice(0, 4).map(s => s.id);
}
