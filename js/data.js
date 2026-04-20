/* ============================================
   Oatly Joga BonitOAT — Data & Logic
   ============================================ */

const TEAMS = {
  soulmate:   { name: 'Soulmate FC',              logo: 'assets/branding/teams/soulmate-colour-cropped.png' },
  barrelone:  { name: 'Barrel One',                logo: 'assets/branding/teams/BARREL_LOGO_1538x320.webp' },
  deadwax:    { name: 'Waxheads',                  logo: 'assets/branding/teams/Deadwax-13.png' },
  stitch:     { name: 'Higgsfield FC',             logo: 'assets/branding/teams/stitch-logo-8544x1960_1600x.webp' },
  allpress:   { name: 'Yield United',              logo: 'assets/branding/teams/allpress-logo-brown.svg' },
  grifter:    { name: 'Grifter FC',                logo: 'assets/branding/teams/GRIFTER-LOGO-NO-SHADE-ORANGE.png' },
  happyfield: { name: 'Happyfield',                logo: 'assets/branding/teams/Happyfield-logo-small.webp' },
  brighter:   { name: 'Brighter Solstice United',  logo: 'assets/branding/teams/Brighter solstice United NEW.svg' },
};

// 16 round-robin matches (4 rounds x 4 matches)
const FIXTURES = [
  // Round 1
  { id: 'rr01', round: 1, home: 'soulmate',   away: 'barrelone' },
  { id: 'rr02', round: 1, home: 'deadwax',    away: 'stitch' },
  { id: 'rr03', round: 1, home: 'allpress',   away: 'grifter' },
  { id: 'rr04', round: 1, home: 'happyfield', away: 'brighter' },
  // Round 2
  { id: 'rr05', round: 2, home: 'soulmate',   away: 'deadwax' },
  { id: 'rr06', round: 2, home: 'barrelone',  away: 'stitch' },
  { id: 'rr07', round: 2, home: 'allpress',   away: 'happyfield' },
  { id: 'rr08', round: 2, home: 'grifter',    away: 'brighter' },
  // Round 3
  { id: 'rr09', round: 3, home: 'soulmate',   away: 'allpress' },
  { id: 'rr10', round: 3, home: 'barrelone',  away: 'happyfield' },
  { id: 'rr11', round: 3, home: 'deadwax',    away: 'grifter' },
  { id: 'rr12', round: 3, home: 'stitch',     away: 'brighter' },
  // Round 4
  { id: 'rr13', round: 4, home: 'soulmate',   away: 'happyfield' },
  { id: 'rr14', round: 4, home: 'barrelone',  away: 'allpress' },
  { id: 'rr15', round: 4, home: 'deadwax',    away: 'brighter' },
  { id: 'rr16', round: 4, home: 'stitch',     away: 'grifter' },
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
 * Determine which round is currently active based on match data
 */
function getCurrentRound(matches) {
  for (let round = 1; round <= 4; round++) {
    const roundFixtures = FIXTURES.filter(f => f.round === round);
    const allComplete = roundFixtures.every(f => {
      const m = matches[f.id];
      return m && m.homeScore !== undefined && m.awayScore !== undefined;
    });
    if (!allComplete) return round;
  }
  return 4; // all complete
}

/**
 * Check if all round-robin matches are complete
 */
function isRoundRobinComplete(matches) {
  return FIXTURES.every(f => {
    const m = matches[f.id];
    return m && m.homeScore !== undefined && m.awayScore !== undefined;
  });
}

/**
 * Get the top 4 team IDs from standings
 */
function getTop4(standings) {
  return standings.slice(0, 4).map(s => s.id);
}
