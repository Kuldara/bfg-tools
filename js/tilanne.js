/* ==========================================================================
   tilanne.js — pelitilanteen luenta: tuliratkaisut, uhkataulukko ja
   kielellinen tilanneselostus.

   Ero analysis.js:ään: analysis.js laskee *profiileista* (kaksi alustyyppiä,
   kiinteä etäisyys, ei vaurioita) ja vastaa kysymykseen "kumpi alus on
   parempi". Tämä tiedosto lukee *pöydällä olevan tilanteen* — todelliset
   sijainnit, kääntösuunnat, vauriot, kriittiset, käskyt, blast markerit ja
   maaston — ja vastaa kysymykseen "mitä juuri nyt kannattaa tehdä".

   Kaikki luvut ovat odotusarvoja, eivät heittoja. Mikään täällä ei kuluta
   noppaa eikä muuta pelitilaa, joten analyysin ajaminen ei riko
   determinismiä: saman tilanteen simulointi analyysin jälkeen antaa saman
   tuloksen kuin ilman sitä.
   ========================================================================== */
'use strict';

(function () {
const B = window.BFG;
const { PROFILES, sideView, ORDERS, CRAFT, gunneryDice, dist, bearing, arcOf, inArc,
        orientation, armourFacing, baseColumn, norm, TABLE, SIZES, R2D, D2R } = B;

const ARC_FI = { F: 'keula', L: 'vasen kylki', R: 'oikea kylki', A: 'perä' };
const ORIENT_FI = { closing: 'lähestyy', away: 'loittonee', abeam: 'sivuttain' };
const FACING_FI = { front: 'keulapanssari', side: 'kylkipanssari', rear: 'peräpanssari' };

/** radiaanit asteiksi valille 0–360, koska tilannekuvaa luetaan kasin */
function aste(rad) { return Math.round(((norm(rad) * R2D) % 360 + 360) % 360); }

/** P(D6 ≥ n) */
function pAtLeast(n) { return Math.max(0, Math.min(6, 7 - n)) / 6; }

/** osumatodennäköisyys kun Lock On sallii yhden uusinnan jokaisesta hudista */
function pWithLock(need, lockOn) {
  const p = pAtLeast(need);
  return lockOn ? p + (1 - p) * p : p;
}

/** noppalausekkeen odotusarvo */
function diceMean(spec) {
  if (!spec) return 0;
  return (spec.n || 1) * (((spec.d || 6) + 1) / 2) + (spec.plus || 0);
}

/** aseen firepower / strength ennen käskyjen ja vaurioiden vähennyksiä */
function rawPower(w) {
  if (w.fp != null) return w.fp;
  if (w.fpDice) return diceMean(w.fpDice);
  if (w.str != null) return w.str;
  if (w.strDice) return diceMean(w.strDice);
  return 0;
}

/* ==================================================== YKSI ASE YHTEEN KOHTEESEEN */

/**
 * Yhden aseen tuliratkaisu annettua kohdetta vastaan *tässä* tilanteessa.
 * Palauttaa aina olion, myös silloin kun ase ei kanna — `ok` kertoo kumpi.
 * `syy` on ihmiselle luettava perustelu, koska juuri se on se tieto jota
 * pöydän ääressä tarvitaan ("miksei tämä ammu").
 *
 * Sarakesiirrot, panssarifasetti ja Lock Onin uusinta lasketaan täsmälleen
 * samoilla säännöillä kuin engine.js:n fireBattery/fireLance/fireBombardment.
 */
function weaponSolution(g, ship, w, target) {
  const out = {
    ase: w.fi || w.name, tyyppi: w.type, arc: w.arc, loc: w.loc || null,
    ok: false, syy: '', etaisyys: dist(ship, target),
    kantama: ship.weaponRange(w), fp: 0, dice: 0, need: null, col: null,
    osumat: 0, vaurio: 0, siirrot: []
  };

  if (w.type === 'torpedo' || w.type === 'bay' || w.type === 'nova' || w.type === 'portal' || w.type === 'impaler') {
    out.syy = w.type === 'nova' ? 'nova cannon — oma sapluunalaskenta'
      : w.type === 'impaler' ? 'Impaler — erikois-H&R ordnance-vaiheessa (Fleets s. 346)'
      : w.type === 'portal' ? 'Necron Portal — hit-and-run loppuvaiheessa (Fleets s. 401)'
      : 'ordnance, ratkaistaan ordnance-vaiheessa';
    return out;
  }
  if (!ship.weaponOk(w)) { out.syy = 'kriittinen vaurio hiljensi aseen'; return out; }
  if (ship.hulk) { out.syy = 'hylky ei ammu'; return out; }

  const asteroid = g.terrainAt(ship, 'asteroid', SIZES.base);
  if (asteroid && (ship.crippled || ship.orders === 'brace')) {
    out.syy = 'asteroidikentässä crippled/brace estää tulen'; return out;
  }
  if (w.alternateProw && (!ship.torpLoaded || ship.alternateProwMode !== 'bombardment')) {
    out.syy = 'vaihtoehtoinen keula-ase: torpedot valittuna'; return out;
  }

  const hitArc = arcOf(ship, target);
  if (!inArc(w.arc, hitArc)) {
    out.syy = 'kohde ' + ARC_FI[hitArc] + '-kaaressa, ase kattaa ' + w.arc;
    return out;
  }
  const rng = Math.min(ship.weaponRange(w), asteroid ? 10 : Infinity);
  out.kantama = rng;
  if (out.etaisyys > rng) {
    out.syy = 'kantama ' + rng + ' cm, etäisyys ' + out.etaisyys.toFixed(1) + ' cm';
    return out;
  }
  if (g.hulkBlocksLos && g.hulkBlocksLos(ship, target)) {
    out.syy = 'hylky näkölinjalla'; return out;
  }

  const fpEff = ship.reduceWeapon(Math.round(rawPower(w)));
  out.fp = fpEff;
  if (fpEff <= 0) { out.syy = 'tulivoima nollassa käskyjen/vaurioiden jälkeen'; return out; }

  const lockOn = ship.orders === 'lock';
  const shifts = g.columnShifts(ship, w, target);
  out.siirrot = shifts.map(s => s[0]);

  if (w.type === 'battery' || w.type === 'bombardment') {
    /* Eldar-patterit ja lightning arc lukevat kohteen aina lähestyväksi
       (Fleets s. 304, s. 400) — sama gunneryAspect kuin moottorissa. */
    const orient = g.gunneryAspect ? g.gunneryAspect(target, ship, w) : orientation(target, ship);
    out.orientaatio = orient;
    /* Sama perussarake kuin moottorissa (Rulebook s. 62): Defence-tyyppi ja
       alle 5 cm liikkunut alus luetaan Defences-sarakkeesta. */
    let col = g.baseColumnFor ? g.baseColumnFor(target, ship, w)
      : baseColumn(orient, target.profile.type === 'Escort', target.profile.type === 'Defence');
    if (g.isDefencesTarget && g.isDefencesTarget(target)) {
      out.siirrot = [target.profile.type === 'Defence' ? 'Defences-sarake'
        : 'Defences-sarake (liikkui alle 5 cm)'].concat(out.siirrot);
    }
    if (w.type === 'battery' && ship.hasGift('relays')) {
      col = Math.max(0, col - 1);
      out.siirrot = ['−1 Augmented Weapon Relays'].concat(out.siirrot);
    }
    for (const s of shifts) col += s[1];
    col = Math.max(0, Math.min(4, col));
    out.col = col;
    out.dice = gunneryDice(fpEff, col);
    out.need = w.type === 'bombardment' ? 4 : armourFacing(target, ship);
    const p = pWithLock(out.need, lockOn);
    out.osumat = out.dice * p;
    const heavy = (w.type === 'battery' && w.heavy);
    out.vaurio = heavy ? out.osumat * 2 : out.osumat;
    out.pmf = scalePmf(binomPmf(out.dice, p), heavy ? 2 : 1);
    if (w.type === 'bombardment') out.kriittinen = '4+';
  } else {                                     // lance
    const lance6 = ship.experiment && ship.experiment.side.key === 'lance6' && w.loc === 'dorsal';
    out.dice = fpEff;
    out.need = lance6 ? 6 : 4;
    const p = pWithLock(out.need, lockOn);
    out.osumat = out.dice * p;
    out.pmf = binomPmf(out.dice, p);
    if (ship.hasGift('relays')) {
      /* Augmented Weapon Relays: jokainen kuutonen lasketaan kahtena osumana.
         Kuutonen on erillinen tapahtuma osumasta (4+), joten lisäosumat ovat
         oma binomijakaumansa jonka konvoloimme mukaan. */
      const pKuusi = lockOn ? (1 / 6) + (5 / 6) * (1 / 6) : 1 / 6;
      out.osumat += out.dice * pKuusi;
      out.pmf = convPmf(out.pmf, binomPmf(out.dice, pKuusi));
      out.siirrot = out.siirrot.concat(['relays: kuutoset tuplana']);
    }
    out.vaurio = out.osumat;
    out.panssariOhitus = true;
  }
  out.ok = out.vaurio > 0;
  if (!out.ok && !out.syy) out.syy = 'ei odotettua vauriota';
  return out;
}

/* ============================================== JAKAUMALASKENTA (binomi) */

/* Pelkkä odotusarvo ei riitä kilpien takana. Jos alus tekee keskimäärin 1,8
   osumaa ja kohteella on 2 kilpeä, "1,8 − 2 = 0" väittää ettei mitään pääse
   läpi — vaikka noin joka viides tulitus lyö kolme osumaa ja tekee vauriota.
   Juuri se on kysymys jota varten tämä työkalu on olemassa, joten osumat
   lasketaan jakaumina: jokainen ase on binomijakauma, aseet yhdistetään
   konvoluutiolla ja kilvet vähennetään vasta valmiista jakaumasta. */

function binomPmf(n, p) {
  n = Math.max(0, Math.round(n));
  const out = new Array(n + 1).fill(0);
  if (n === 0) { out[0] = 1; return out; }
  if (p >= 1) { out[n] = 1; return out; }
  if (p <= 0) { out[0] = 1; return out; }
  let term = Math.pow(1 - p, n);
  out[0] = term;
  for (let k = 1; k <= n; k++) {
    term = term * ((n - k + 1) / k) * (p / (1 - p));
    out[k] = term;
  }
  return out;
}

/** jokainen osuma tekee `kerroin` vauriopistettä (heavy gunz = 2) */
function scalePmf(pmf, kerroin) {
  if (kerroin === 1) return pmf;
  const out = new Array((pmf.length - 1) * kerroin + 1).fill(0);
  for (let i = 0; i < pmf.length; i++) out[i * kerroin] += pmf[i];
  return out;
}

function convPmf(a, b) {
  const out = new Array(a.length + b.length - 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    if (a[i] === 0) continue;
    for (let j = 0; j < b.length; j++) out[i + j] += a[i] * b[j];
  }
  return out;
}

/** Brace for Impact: jokainen läpi päässyt vauriopiste torjutaan 4+ */
function thinPmf(pmf, p) {
  const out = new Array(pmf.length).fill(0);
  for (let d = 0; d < pmf.length; d++) {
    if (pmf[d] === 0) continue;
    const b = binomPmf(d, p);
    for (let k = 0; k < b.length; k++) out[k] += pmf[d] * b[k];
  }
  return out;
}

function pmfMean(pmf) {
  let s = 0;
  for (let i = 0; i < pmf.length; i++) s += i * pmf[i];
  return s;
}

/** P(vaurio ≥ raja) */
function pmfAtLeast(pmf, raja) {
  if (raja <= 0) return 1;
  let s = 0;
  for (let i = Math.ceil(raja); i < pmf.length; i++) s += pmf[i];
  return s;
}

/* ================================================= YKSI ALUS YHTEEN KOHTEESEEN */

/**
 * Koko aluksen tulitus yhtä kohdetta vastaan yhdessä ampumavaiheessa.
 *
 * Kilvet: BFG:ssä kilvet imevät osumia jokaisessa erillisessä tulituksessa,
 * mutta jokainen imetty osuma jättää blast markerin joka pudottaa kilpiä
 * seuraavia laukauksia varten. Käytännössä yksi ampuja siis kuluttaa kilvet
 * kerran. Siksi kilpivähennys tehdään tässä kerran koko aluksen tulesta —
 * sama lopputulos kuin moottorin käyttäytyminen tuottaa, ja eri asia kuin
 * vähentää kilvet joka aseesta erikseen (se aliarvioisi vahingon rajusti).
 */
function shipSolution(g, ship, target) {
  const aseet = [];
  let pmf = [1];
  let raaka = 0;
  for (const w of ship.profile.weapons) {
    const s = weaponSolution(g, ship, w, target);
    aseet.push(s);
    if (!s.ok) continue;
    raaka += s.vaurio;
    pmf = convPmf(pmf, s.pmf || [1]);
  }

  const kilvet = target.shields();
  // kilvet imevät ensimmäiset `kilvet` vauriopistettä koko tulituksesta
  const lapiPmf = new Array(Math.max(1, pmf.length - kilvet)).fill(0);
  for (let d = 0; d < pmf.length; d++) lapiPmf[Math.max(0, d - kilvet)] += pmf[d];

  const braced = target.orders === 'brace';
  const lopullinen = braced ? thinPmf(lapiPmf, 0.5) : lapiPmf;

  const lapi = pmfMean(lopullinen);
  const crippleRaja = target.hits - Math.floor(target.hitsMax / 2);

  return {
    ampuja: ship.short, kohde: target.short,
    etaisyys: dist(ship, target),
    kaari: ARC_FI[arcOf(ship, target)],
    kohdeNaytaa: FACING_FI[facingKey(target, ship)],
    orientaatio: ORIENT_FI[orientation(target, ship)],
    aseet,
    raakaVaurio: raaka,
    kilvet,
    imetty: raaka - pmfMean(lapiPmf),
    braced,
    vaurio: lapi,
    pmf: lopullinen,
    pTappaa: pmfAtLeast(lopullinen, target.hits),
    pCripple: target.crippled ? 0 : pmfAtLeast(lopullinen, crippleRaja),
    pLapi: 1 - lopullinen[0],
    tappaa: lapi >= target.hits,
    crippleRaja: !target.crippled && lapi >= crippleRaja
  };
}

function facingKey(target, firer) {
  const a = arcOf(target, firer);
  return a === 'F' ? 'front' : a === 'A' ? 'rear' : 'side';
}

/* ============================================================== ORDNANCE */

/** mitä ordnancea alus voi laukaista tästä tilanteesta */
function ordnanceReady(g, ship) {
  const out = [];
  for (const w of ship.profile.weapons) {
    if (!ship.weaponOk(w)) continue;
    if (w.type === 'torpedo') {
      const asteroid = g.terrainAt(ship, 'asteroid', SIZES.base);
      let str = w.strDice ? diceMean(w.strDice) : w.str;
      str = ship.reduceOrdnance(Math.round(str));
      out.push({
        tyyppi: 'torpedo', nimi: w.fi || w.name, str, nopeus: w.speed, arc: w.arc,
        valmis: ship.torpLoaded && !asteroid && str > 0,
        syy: !ship.torpLoaded ? 'putket tyhjät — vaatii Reload Ordnance'
          : asteroid ? 'asteroidikentässä ei voi laukaista' : ''
      });
    } else if (w.type === 'bay') {
      // Ei g.bayStrength(): se heittäisi variable launch capacity -nopan ja
      // kuluttaisi noppavirtaa. Analyysi ei saa muuttaa pelitilaa, joten
      // muuttuva kapasiteetti raportoidaan odotusarvona.
      const bays = ship.reduceOrdnance(Math.round(w.baysDice ? diceMean(w.baysDice) : (w.bays || 0)));
      out.push({
        tyyppi: 'bay', nimi: w.fi || w.name, str: bays, nopeus: null, arc: 'ALL',
        valmis: ship.bayLoaded && bays > 0,
        syy: !ship.bayLoaded ? 'bayt tyhjät — vaatii Reload Ordnance' : ''
      });
    }
  }
  return out;
}

/* ============================================================== LIIKKUMINEN */

/** liikevara: paljonko alus voi tällä vuorolla edetä ja kääntyä */
function movement(g, ship) {
  const spd = ship.speed();
  const kaanto = ship.canTurn() ? ship.maxTurnAngle() : 0;   // profiilin turn on asteina
  // All Ahead Full: orkit +2D6, muut +4D6, profiili voi ylikirjoittaa.
  // Advanced Engines lisää vielä yhden D6:n (engine.js executeMove).
  const aafDice = (ship.profile.aafDice || (ship.fleet === 'B' ? 2 : 4)) +
    (ship.hasGift('engines') ? 1 : 0);
  return {
    nopeus: spd,
    aafDice, aafMin: spd + aafDice, aafMax: spd + aafDice * 6,
    kaantoAste: Math.round(kaanto),
    kaantovali: ship.turnDistance(),
    voiKaantya: ship.canTurn(),
    syy: ship.canTurn() ? '' : 'Engine Room Damaged estää kääntymisen'
  };
}

/** etäisyys pöydän reunaan aluksen nykyisellä kurssilla */
function runway(g, ship) {
  let d = 0;
  const step = 1;
  let x = ship.x, y = ship.y;
  while (d < 200) {
    x += Math.cos(ship.heading) * step;
    y += Math.sin(ship.heading) * step;
    if (x < 0 || x > TABLE.w || y < 0 || y > TABLE.h) break;
    d += step;
  }
  return d;
}

/* ============================================================ KOKO TILANNE */

/** Koko pöydän luenta olioina. Käyttöliittymä ja tekstiselostus lukevat tätä. */
function analyse(g) {
  const alukset = [];
  for (const s of g.ships) {
    if (s.dead) continue;
    const viholliset = g.enemiesOf(s);
    const ratkaisut = viholliset.map(e => shipSolution(g, s, e))
      .sort((a, b) => b.vaurio - a.vaurio);
    const uhat = viholliset.map(e => shipSolution(g, e, s))
      .sort((a, b) => b.vaurio - a.vaurio);
    alukset.push({
      id: s.id, key: s.key, fleet: s.fleet, short: s.short, name: s.name,
      tyyppi: s.profile.type, pisteet: s.profile.points,
      x: s.x, y: s.y, suunta: aste(s.heading),
      hits: s.hits, hitsMax: s.hitsMax,
      kilvet: s.shields(), kilvetMax: s.shieldsMax,
      turretit: s.turrets(), ld: s.ld(),
      panssari: s.profile.armour,
      crippled: s.crippled, hulk: s.hulk, blazing: s.blazing,
      orders: s.orders, ordersFi: s.orders ? ORDERS[s.orders].name : null,
      braceLock: !!s.braceLock,
      crits: s.crits.map(c => ({ key: c.key, name: c.name, fi: c.fi, korjattavissa: !!c.repairable })),
      gift: s.gift ? { key: s.gift.key, name: s.gift.name, fi: s.gift.fi } : null,
      torpLoaded: !!s.torpLoaded, bayLoaded: !!s.bayLoaded,
      grappled: s.grappledWith ? s.grappledWith.short : null,
      blastKosketus: g.blastContact(s),
      maasto: g.terrain.filter(t => g.terrainContains(t, s, SIZES.base)).map(t => t.name || t.type),
      liike: movement(g, s),
      kiitorata: Math.round(runway(g, s)),
      ordnance: ordnanceReady(g, s),
      tuli: ratkaisut,
      uhka: uhat,
      vaurioUlos: ratkaisut.reduce((m, r) => Math.max(m, r.vaurio), 0),
      raakaUlos: ratkaisut.reduce((m, r) => Math.max(m, r.raakaVaurio), 0),
      vaurioSisaan: uhat.reduce((sum, r) => sum + r.vaurio, 0)
    });
  }

  const puoli = (f) => {
    const list = alukset.filter(a => a.fleet === f && !a.hulk);
    return {
      fleet: f, nimi: sideView(f).name, aluksia: list.length,
      pisteet: list.reduce((n, a) => n + a.pisteet, 0),
      hits: list.reduce((n, a) => n + a.hits, 0),
      hitsMax: list.reduce((n, a) => n + a.hitsMax, 0),
      crippled: list.filter(a => a.crippled).length,
      vaurioUlos: list.reduce((n, a) => n + a.vaurioUlos, 0),
      vp: g.vp[f]
    };
  };

  /* Ennen play():n ensimmäistä askelta g.turn on 0 ja vaihe 'Tilanne'.
     Silloin oikea tieto on skenaariossa, ei pelitilassa. */
  const kesken = g.turn > 0;
  const SC = window.BFGEngine.SCENARIO_PHASE_FI;
  return {
    nimi: g.scenario ? g.scenario.name : 'Kesken oleva taistelu',
    vuoro: kesken ? g.turn : (g.scenario ? g.scenario.turn : 1),
    maxVuoro: g.maxTurns,
    vaihe: kesken ? g.phaseName : (g.scenario ? SC[g.scenario.phase] : g.phaseName),
    aktiivinen: kesken ? g.activeFleet : (g.scenario ? g.scenario.active : null),
    poyta: { w: TABLE.w, h: TABLE.h, zone: TABLE.zone },
    vp: { A: g.vp.A, B: g.vp.B },
    blast: g.blast.length,
    maasto: g.terrain.map(t => ({ tyyppi: t.type, nimi: t.name || t.type,
      x: Math.round(t.x), y: Math.round(t.y), rx: t.rx, ry: t.ry })),
    ordnanceMarkerit: g.ord.map(o => ({
      tyyppi: o.kind, fleet: o.fleet, x: Math.round(o.x), y: Math.round(o.y),
      str: o.str || (o.markers ? o.markers.length : 0),
      suunta: o.heading != null ? aste(o.heading) : null
    })),
    alukset,
    A: puoli('A'),
    B: puoli('B')
  };
}

/* =========================================================== TEKSTISELOSTUS */

function n1(v) { return (Math.round(v * 10) / 10).toFixed(1); }
function pros(v) { return Math.round(v * 100) + ' %'; }

/**
 * Tilanne Markdownina. Tämä on se muoto joka annetaan kielimallille: se on
 * sanoiksi purettu pöytä, ei JSON-vuori. Mukana on tarkoituksella myös se
 * *miksi* jokin ase ei kanna, koska muuten vastaanottaja arvailee.
 */
function briefing(g, opts) {
  opts = opts || {};
  const a = analyse(g);
  const L = [];
  const p = (s) => L.push(s == null ? '' : String(s));

  p('# Battlefleet Gothic — pelitilanne');
  p('');
  p('**' + a.nimi + '**');
  if (g.scenario && g.scenario.notes) p('');
  if (g.scenario && g.scenario.notes) p('> ' + g.scenario.notes);
  p('');
  p('| | |');
  p('| --- | --- |');
  p('| Skenaario | Cruiser Clash (Rulebook v1.10 / Fleets WiP v0.36) |');
  p('| Pöytä | ' + a.poyta.w + ' × ' + a.poyta.h + ' cm, sijoitusvyöhyke ' + a.poyta.zone + ' cm |');
  p('| Vuoro | ' + a.vuoro + ' / ' + a.maxVuoro + ' |');
  p('| Vaiheessa | ' + a.vaihe + (a.aktiivinen ? ' · ' + sideView(a.aktiivinen).name : '') + ' |');
  p('| Voittopisteet | ' + sideView('A').short + ' ' + a.vp.A + ' — ' + sideView('B').short + ' ' + a.vp.B + ' |');
  p('| Blast markereita | ' + a.blast + ' |');
  p('');
  p('Koordinaatisto: x kasvaa oikealle, y kasvaa **alaspäin**, kulma asteina ' +
    '(0° = oikealle, 90° = alas). Kaikki mitat senttimetreinä.');
  p('');

  if (a.maasto.length) {
    p('## Maasto');
    p('');
    for (const t of a.maasto) {
      p('- **' + t.nimi + '** (' + t.tyyppi + ') keskipiste (' + t.x + ', ' + t.y + '), ' +
        'säteet ' + t.rx + ' × ' + t.ry + ' cm');
    }
    p('');
  }

  if (a.ordnanceMarkerit.length) {
    p('## Ordnance pöydällä');
    p('');
    for (const o of a.ordnanceMarkerit) {
      p('- ' + (o.tyyppi === 'torp' ? 'Torpedosalvo' : 'Attack craft') + ' (' +
        sideView(o.fleet).short + ') kohdassa (' + o.x + ', ' + o.y + ')' +
        (o.suunta != null ? ', suunta ' + o.suunta + '°' : '') + ', voimakkuus ' + o.str);
    }
    p('');
  }

  for (const fleet of ['A', 'B']) {
    const side = a[fleet];
    p('## ' + side.nimi + ' — ' + side.aluksia + ' alusta, ' + side.pisteet + ' p, ' +
      side.hits + '/' + side.hitsMax + ' vauriopistettä jäljellä');
    p('');
    for (const s of a.alukset.filter(x => x.fleet === fleet)) {
      p('### ' + s.short + ' — ' + s.name + ' (' + s.tyyppi + ', ' + s.pisteet + ' p)');
      p('');
      const tila = [];
      tila.push(s.hits + '/' + s.hitsMax + ' hits');
      if (s.hulk) tila.push('**HYLKY**' + (s.blazing ? ' (palava)' : ''));
      else if (s.crippled) tila.push('**CRIPPLED** — kilvet, turretit, aseet ja ordnance puolittuvat');
      tila.push('kilvet ' + s.kilvet + '/' + s.kilvetMax);
      tila.push('turretit ' + s.turretit);
      tila.push('Ld ' + s.ld);
      tila.push('panssari ' + s.panssari.front + '/' + s.panssari.side + '/' + s.panssari.rear +
        ' (keula/kylki/perä)');
      p('- **Tila:** ' + tila.join(' · '));
      p('- **Sijainti:** (' + n1(s.x) + ', ' + n1(s.y) + '), suunta ' + s.suunta + '°, ' +
        'nopeus ' + s.liike.nopeus + ' cm' +
        (s.liike.voiKaantya ? ' · kääntövara ' + s.liike.kaantoAste + '° (' + s.liike.kaantovali + ' cm välein)'
          : ' · **ei voi kääntyä** (' + s.liike.syy + ')') +
        ' · suoraa tilaa edessä ' + s.kiitorata + ' cm');
      if (s.orders) p('- **Käsky:** ' + s.ordersFi + (s.braceLock ? ' (lukittu — ei uutta käskyä ensi vuorolla)' : ''));
      if (s.crits.length) p('- **Kriittiset:** ' + s.crits.map(c => c.name + (c.korjattavissa ? '' : ' (ei korjattavissa)')).join(', '));
      if (s.gift) p('- **Mechanicus Gift:** ' + s.gift.name + ' — ' + s.gift.fi);
      if (s.grappled) p('- **Boarding-lukossa** aluksen ' + s.grappled + ' kanssa — ei liiku eikä ammu');
      if (s.blastKosketus) p('- **Blast markereita kosketuksessa:** ' + s.blastKosketus + ' (Ld −1, liike −5 cm, sarakesiirto +1)');
      if (s.maasto.length) p('- **Maastossa:** ' + s.maasto.join(', '));

      const ord = s.ordnance;
      if (ord.length) {
        p('- **Ordnance:** ' + ord.map(o =>
          o.nimi + ' ' + o.str + (o.valmis ? ' — valmis' : ' — ' + o.syy)).join(' · '));
      }

      // Kohde otetaan mukaan jo silloin kun jokin ase kantaa, vaikka kilvet
      // söisivät koko tuloksen — juuri se on pelaajalle olennainen tieto.
      const kantavat = s.tuli.filter(t => t.raakaVaurio > 0.05);
      if (s.hulk) {
        p('- **Tuli:** hylky ei ammu.');
      } else if (!kantavat.length) {
        p('- **Tuli:** ei yhtään kantavaa asetta. ' + parasEste(s));
      } else {
        p('- **Odotettu vaurio tässä ampumavaiheessa:**');
        for (const t of kantavat) {
          const osat = t.aseet.filter(w => w.ok).map(w =>
            w.ase + ' ' + w.dice + 'D6 ' + w.need + '+' +
            (w.col != null ? ' (sarake ' + w.col + ')' : '') +
            ' → ' + n1(w.vaurio));
          const lisa = [];
          if (t.pTappaa > 0.005) lisa.push(pros(t.pTappaa) + ' mahdollisuus tuhota');
          else if (t.pCripple > 0.005) lisa.push(pros(t.pCripple) + ' mahdollisuus crippleata');
          if (t.kilvet > 0) lisa.push(pros(t.pLapi) + ' että jotain pääsee kilpien läpi');
          p('  - **' + t.kohde + '** ' + n1(t.etaisyys) + ' cm, ' + t.orientaatio +
            ', osuu ' + t.kohdeNaytaa + 'in: ' + osat.join(' · ') +
            ' → yhteensä ' + n1(t.raakaVaurio) + ' osumaa, kilvet ' + t.kilvet +
            (t.braced ? ', Brace for Impact torjuu 4+' : '') +
            ' → **' + n1(t.vaurio) + ' vauriota läpi**' +
            (lisa.length ? ' (' + lisa.join(', ') + ')' : ''));
        }
      }

      const uhat = s.uhka.filter(t => t.vaurio > 0.05);
      if (uhat.length) {
        p('- **Uhka tälle alukselle (jos vihollinen ampuu nyt):** ' +
          uhat.map(t => t.ampuja + ' ' + n1(t.vaurio)).join(' · ') +
          ' → yhteensä ' + n1(s.vaurioSisaan) + ' vauriota, jäljellä ' +
          n1(Math.max(0, s.hits - s.vaurioSisaan)) + '/' + s.hitsMax);
      }
      p('');
    }
  }

  p('## Yhteenveto');
  p('');
  p('| | ' + sideView('A').short + ' | ' + sideView('B').short + ' |');
  p('| --- | --- | --- |');
  p('| Aluksia | ' + a.A.aluksia + ' | ' + a.B.aluksia + ' |');
  p('| Vauriopisteitä | ' + a.A.hits + '/' + a.A.hitsMax + ' | ' + a.B.hits + '/' + a.B.hitsMax + ' |');
  p('| Crippled | ' + a.A.crippled + ' | ' + a.B.crippled + ' |');
  p('| Paras yhteenlaskettu tuli | ' + n1(a.A.vaurioUlos) + ' | ' + n1(a.B.vaurioUlos) + ' |');
  p('| Voittopisteet | ' + a.vp.A + ' | ' + a.vp.B + ' |');
  p('');
  p('Voittopisteet lasketaan Cruiser Clashin mukaan: 1 VP per aiheutettu ' +
    'vauriopiste, +1 crippled-aluksesta tai +3 tuhotusta (ei molempia).');

  if (opts.kysymys) {
    p('');
    p('---');
    p('');
    p(opts.kysymys);
  }
  return L.join('\n');
}

/** ensimmäinen syy siihen ettei mikään ase kanna — lyhyt selitys */
function parasEste(s) {
  const kaikki = [];
  for (const t of s.tuli) for (const w of t.aseet) if (!w.ok && w.syy) kaikki.push(w.syy);
  if (!kaikki.length) return '';
  const laskuri = {};
  for (const k of kaikki) laskuri[k] = (laskuri[k] || 0) + 1;
  const paras = Object.keys(laskuri).sort((x, y) => laskuri[y] - laskuri[x])[0];
  return 'Yleisin este: ' + paras + '.';
}

/* ============================================== VALMIIT KYSYMYSPOHJAT LLM:LLE */

const PROMPTS = {
  analysoi: {
    nimi: 'Analysoi tilanne',
    teksti: 'Olet kokenut Battlefleet Gothic -pelaaja. Lue yllä oleva tilanne ja vastaa:\n' +
      '1. Kumpi puoli on voitolla ja miksi — perustele vauriopisteillä, asemalla ja voittopisteillä.\n' +
      '2. Mikä on kummankin puolen suurin yksittäinen uhka juuri nyt.\n' +
      '3. Mikä on vaarallisin virhe, jonka kumpikin voi tällä vuorolla tehdä.\n' +
      'Älä keksi sääntöjä joita et näe tilanteessa. Jos jokin tieto puuttuu, sano se.'
  },
  siirto: {
    nimi: 'Ehdota siirto',
    teksti: 'Olet kokenut Battlefleet Gothic -pelaaja ja pelaat puolta [TÄYTÄ: AdMech / Orkit].\n' +
      'Ehdota tälle vuorolle konkreettinen suunnitelma jokaiselle alukselleni:\n' +
      '- mikä käsky (All Ahead Full, Come to New Heading, Burn Retros, Lock On, Reload Ordnance, Brace)\n' +
      '- mihin suuntaan ja kuinka pitkälle liikkuu (cm ja aste)\n' +
      '- mitä ampuu ja miksi juuri sitä\n' +
      'Perustele jokainen valinta yllä olevilla luvuilla. Kerro myös mitä riskiä otan.'
  },
  saannot: {
    nimi: 'Sääntötarkistus',
    teksti: 'Tarkista yllä oleva tilanne Battlefleet Gothic: Remastered -sääntöjä vasten ' +
      '(Rulebook v1.10). Onko tilassa jotain sääntöjen vastaista tai epätodennäköistä ' +
      '— esimerkiksi käsky joka ei voi olla voimassa, kriittinen joka ei sovi alukselle, ' +
      'tai vauriotila joka ei täsmää? Luettele löydökset, älä korjaa niitä puolestani.'
  },
  vastapuoli: {
    nimi: 'Pelaa vastapuolta',
    teksti: 'Pelaat vastapuolta [TÄYTÄ: AdMech / Orkit]. Kerro mitä teet tällä vuorolla ja miksi. ' +
      'Anna vastauksesi siinä muodossa, että voin toteuttaa sen pöydällä: alus kerrallaan, ' +
      'käsky, liike (suunta ja matka) ja tulikohteet. Älä kysy minulta mitään — päätä itse.'
  }
};

/* ======================================================= TILANNEKUVAN MUOKKAUS
   Tilannekuvan alusten väliset viittaukset ovat indeksejä `ships`-taulukkoon
   (engine.js normalizeScenario). Kun editori poistaa aluksen tai pudottaa
   tuntemattoman avaimen, KAIKKI viittaukset on siirrettävä — muuten ne
   osoittavat väärään alukseen tai taulukon ulkopuolelle, ja moottori nollaa
   ne hiljaisesti (esim. CAP-aalto muuttuu tavalliseksi strike-aalloksi).
   Kaikki kentät ovat tässä yhdessä paikassa, jotta uusi viittauskenttä ei
   unohdu yhdestä polusta. Puhdasta dataa: ei DOMia, testattavissa Nodessa.

     ships[].grappledWith   boarding-ote (grappleAttacker nollautuu mukana)
     ships[].clawPrey       massive claws -ote (Fleets s. 420)
     ordnance[].owner       laukaissut alus
     ordnance[].target      craft-aallon kohde
     ordnance[].host        CAP:n isäntäalus (Rulebook s. 81-82; capAttached
                            nollautuu mukana)
   ordnance[].intercept on indeksi ordnance-taulukkoon (filterOrdnance). */

/** Suodattaa ordnance-taulukon ja säilyttää craft-aallon intercept-viittauksen
    (indeksi samaan taulukkoon). */
function filterOrdnance(list, keep) {
  const map = new Map(), out = [];
  (Array.isArray(list) ? list : []).forEach((m, i) => {
    if (!m || !keep(m, i)) return;
    map.set(i, out.length);
    out.push(m);
  });
  for (const m of out) {
    if (m.intercept == null) continue;
    const old = Number(m.intercept);
    m.intercept = Number.isInteger(old) && map.has(old) ? map.get(old) : null;
  }
  return out;
}

/** Siirtää tilannekuvan kaikki alusviittaukset: `map(vanha)` palauttaa uuden
    indeksin tai null (alus poistui). */
function remapShipRefs(sc, map) {
  const f = (v) => { const n = map(v); return n == null ? null : n; };
  for (const s of (sc.ships || [])) {
    if (!s) continue;
    if (s.grappledWith != null) {
      s.grappledWith = f(s.grappledWith);
      if (s.grappledWith == null) s.grappleAttacker = false;
    }
    if (s.clawPrey != null) s.clawPrey = f(s.clawPrey);
  }
  for (const m of (sc.ordnance || [])) {
    if (!m) continue;
    if (m.owner != null) m.owner = f(m.owner);
    if (m.target != null) m.target = f(m.target);
    if (m.host != null) {
      m.host = f(m.host);
      if (m.host == null) m.capAttached = false;
    }
  }
}

/** Poistaa aluksen `i` tilannekuvasta: sen laukaisema ordnance poistuu, ja
    muut viittaukset siirtyvät. Muuttaa `sc`:tä paikallaan. */
function removeScenarioShip(sc, i) {
  sc.ships.splice(i, 1);
  sc.ordnance = filterOrdnance(sc.ordnance, o => o.owner !== i);
  remapShipRefs(sc, (v) => (v === i ? null : (v > i ? v - 1 : v)));
  return sc;
}

/** Pudottaa alukset joille `known(s)` on epätosi (tuntematon key) ja siirtää
    viittaukset. Palauttaa pudotettujen määrän. Muuttaa `sc`:tä paikallaan. */
function dropUnknownShips(sc, known) {
  const map = new Map();
  const kept = [];
  (sc.ships || []).forEach((s, i) => {
    if (!s || !known(s)) return;
    map.set(i, kept.length);
    kept.push(s);
  });
  const dropped = (sc.ships || []).length - kept.length;
  sc.ships = kept;
  sc.ordnance = filterOrdnance(sc.ordnance, x => !!x);
  remapShipRefs(sc, (v) => (map.has(v) ? map.get(v) : null));
  return dropped;
}

window.BFGTilanne = {
  analyse, briefing, shipSolution, weaponSolution, ordnanceReady, movement, runway,
  filterOrdnance, remapShipRefs, removeScenarioShip, dropUnknownShips,
  PROMPTS, ARC_FI, ORIENT_FI, FACING_FI
};
})();
