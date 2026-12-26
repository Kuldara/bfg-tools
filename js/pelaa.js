/* ==========================================================================
   pelaa.js — pelattavan käyttöliittymän ohjain (ei DOM-koodia, toimii Nodessa)

   MEKANISMI: toisto siemenestä + päätösloki.

   Moottorin päätökset tulevat synkronisesti window.BFGAI.hooks-koukuista, joiden
   on palautettava arvo heti (Game.play() on generaattori, jota ei voi pysäyttää
   koukun sisältä). Ihmisen päätös toteutetaan samalla periaatteella kuin ui.js:n
   aikajanakelaus: peli ajetaan generaattorilla aina alusta. Ihmispuolen koukku
   lukee k:nnen päätöksen lokista; jos sitä ei ole, koukku tallentaa pyynnön
   (päätöstyyppi, alus, ehdokkaat, opettajan ehdotus) ja heittää NeedInput-
   poikkeuksen. Ohjain pysäyttää ajon, käyttöliittymä näyttää päätöspaneelin,
   valinta lisätään lokiin ja peli ajetaan siemenestä uudelleen lokia toistaen.
   Determinismin ansiosta tila on identtinen (02_ARKKITEHTUURI invariantti 1).

   Jokaiseen lokimerkintään tallennetaan tunniste (tyyppi + aluksen indeksi
   g.ships-taulukossa + ehdokkaiden määrä) ja toistossa tarkistetaan, että se
   täsmää; muuten ReplayMismatch. Undo = lokin katkaisu. Tallennus = JSON
   { version, setup, log }. Koukut eivät kuluta g.dice-noppia.

   Käyttö:
     const peli = new BFGPelaa.Peli(setup, log, { headless });
     peli.runAll();                 // 'input' | 'done' | 'error'
     peli.pending                   // päätöspyyntö kun state === 'input'
     peli.choose(valinta);          // lisää lokiin ja ajaa uudelleen alusta (reset)
     peli.runUntil(peli.animateFrom); peli.step() ...  // animoitu jatko
     peli.undo(); peli.toJSON(); BFGPelaa.Peli.fromJSON(obj)

   Setup:
     { seed, scenarioType: 'cruiserclash'|'fleetengagement', terrain: 'open'|'random'|…,
       sides: { A: { faction, ships, squads?, rerolls?, label }, B: {…} },
       controllers: { A: 'human'|'bot'|'nn', B: … }, maxTurns? }

   Koukkujen sopimus: js/ai.js kohdat "RL-KOUKKU" ja "PELAAJAKOUKKU", rl/js/rl_hooks.js.
   ========================================================================== */
'use strict';

(function () {
const W = typeof window !== 'undefined' ? window : global;

class NeedInput extends Error {
  constructor(request) { super('NeedInput'); this.name = 'NeedInput'; this.request = request; }
}
class ReplayMismatch extends Error {
  constructor(message) { super(message); this.name = 'ReplayMismatch'; }
}

/* Käyttöliittymän kieli on englanti (käyttäjän päätös 18.10.2026); koodin kommentit suomeksi. */
const TYPE_NAME = {
  move: 'Move', target: 'Weapon target', brace: 'Brace for Impact', torpedo: 'Torpedoes',
  craft: 'Attack craft', board: 'Boarding', ram: 'Ramming',
};
const CONTROLLER_NAME = { human: 'Human', bot: 'Bot (heuristic v3)', nn: 'Neural network' };

/** Aluksen vakaa viite toistojen välillä: indeksi g.ships-taulukossa.
    UID (ship.id) kasvaa jokaisessa Game-instanssissa, joten se ei kelpaa. */
function shipRef(g, ship) { return g.ships.indexOf(ship); }

/* ------------------------------------------------------------ asetukset */

/** Ihmiselle ei anneta automaattista irtautumista (v3:n disengage 'auto' veisi
    laivaston reunalle pelaajan päättämättä); muuten sama v3-doktriini, jotta
    opettajan ehdotus on vahvimman botin ehdotus. Botti ja neuroverkko pelaavat v5:llä
    (= v3 + tiukka reunasuoja edgeSafe 'strict', 19.10.2026: ei vahingossa pöydältä, reunasta
    pysytään kauempana). Ihmisen puoli jää v3:een, koska edgeSafe suodattaisi pelaajalta
    laillisia liikkeitä. */
function doctrineFor(controller) {
  return controller === 'human' ? { preset: 'v3', disengage: 'never' } : { preset: 'v5' };
}

/** Setup → moottorin opts. Laivueet ja re-rollit menevät mukaan, kun puolella
    on ne (rosterit); ilman niitä jokainen alus on oma laivueensa. */
function engineOptions(setup) {
  const sA = setup.sides.A, sB = setup.sides.B;
  const o = {
    scenarioType: setup.scenarioType || 'cruiserclash',
    terrain: setup.terrain || 'open',
    skills: { A: 100, B: 100 },
    factions: { A: sA.faction, B: sB.faction },
    fleets: { A: sA.ships.slice(), B: sB.ships.slice() },
    doctrine: { A: doctrineFor(setup.controllers.A), B: doctrineFor(setup.controllers.B) },
  };
  const sq = { A: Array.isArray(sA.squads) ? sA.squads : [], B: Array.isArray(sB.squads) ? sB.squads : [] };
  if (sq.A.length || sq.B.length) o.squadrons = sq;
  const rr = { A: sA.rerolls || 0, B: sB.rerolls || 0 };
  if (rr.A || rr.B) o.rerolls = rr;
  if (setup.maxTurns) o.maxTurns = setup.maxTurns;
  return o;
}

/** Puolen määrittely rosterista (global.BFG.ROSTERS) tai faktion oletuslaivastosta. */
function sideFromRoster(id) {
  const r = W.BFG.ROSTERS[id];
  if (!r) throw new Error('Tuntematon rosteri: ' + id);
  return { roster: id, faction: r.faction, ships: r.ships.slice(), squads: (r.squads || []).map(q => q.slice()),
    rerolls: r.rerolls || 0, label: r.name + ' (' + r.points + ' p)' };
}
function sideDefault(faction) {
  const d = W.BFG.DEFAULT_FLEET[faction];
  if (!d) throw new Error('Faktiolla ' + faction + ' ei ole oletuslaivastoa');
  return { faction, ships: d.ships.slice(), squads: [], rerolls: 0,
    label: W.BFG.factionInfo(faction).name + ' oletus (' + d.points + ' p)' };
}

/* -------------------------------------------------------------- ohjain */

class Peli {
  constructor(setup, log, options) {
    if (!setup || !setup.sides || !setup.controllers) throw new Error('setup puuttuu');
    this.setup = setup;
    this.seed = (Number(setup.seed) || 1) >>> 0;
    this.controllers = { A: setup.controllers.A || 'bot', B: setup.controllers.B || 'bot' };
    for (const s of ['A', 'B']) {
      if (!CONTROLLER_NAME[this.controllers[s]]) throw new Error('Unknown controller for side ' + s + ': ' + this.controllers[s]);
      if (this.controllers[s] === 'nn' && !(W.BFGRL && W.BFGRL.policy)) throw new Error('The neural network is not loaded (js/rl_policy.generated.js)');
    }
    this.headless = !!(options && options.headless);
    this.opts = engineOptions(setup);
    this.log = Array.isArray(log) ? log.map(e => Object.assign({}, e)) : [];
    this.decisionBeats = this.log.map(e => (e.b == null ? 0 : e.b));
    this.game = null; this.it = null;
    this.beat = 0;
    this.state = 'idle';           // 'running' | 'input' | 'done' | 'error'
    this.pending = null;           // päätöspyyntö kun state === 'input'
    this.error = null;
    this.k = 0;                    // seuraavan toistettavan lokimerkinnän indeksi
    this.resumeBeat = 0;           // beat, jossa viimeisin NeedInput heitettiin
    this.animateFrom = null;       // valinnan jälkeen: tästä beatista eteenpäin on uutta
    this.stats = { replays: 0, ms: 0, decisions: 0 };
    /* Automaattiset päätökset (kierros 3): autoDecider(req, game) → { value, rule } | null.
       Kun lokissa ei ole merkintää ja autoDecider vastaa, koukku kirjaa valinnan lokiin
       (a: 1) ja jatkaa heti — ei NeedInputia eikä uutta toistoa siemenestä. Determinismi
       säilyy, koska seuraava toisto lukee saman valinnan lokista. autoSince = tässä ajossa
       tehdyt automaattiset päätökset (UI:n "The AI decided for you" -rivi). */
    this.autoDecider = (options && options.autoDecider) || null;
    this.autoSince = [];
    this.hooks = this.makeHooks();
  }

  hasHuman() { return this.controllers.A === 'human' || this.controllers.B === 'human'; }
  isHuman(side) { return this.controllers[side] === 'human'; }

  /** Asettaa koukut: neuroverkko valituille puolille (BFGRL.configure asettaa
      window.BFGAI.hooks:n, siksi oma dispatcher asetetaan sen JÄLKEEN). */
  install() {
    if (W.BFGRL) W.BFGRL.configure({ A: this.controllers.A === 'nn', B: this.controllers.B === 'nn' });
    W.BFGAI.hooks = this.hooks;
  }
  uninstall() {
    if (W.BFGAI.hooks === this.hooks) W.BFGAI.hooks = null;
    if (W.BFGRL) W.BFGRL.configure(null);
  }

  /** Uusi Game siemenestä; loki toistetaan koukuissa ajon aikana. */
  reset() {
    this.install();
    const t0 = now();
    this.game = new W.BFGEngine.Game(this.seed, Object.assign({}, this.opts, { headless: this.headless }));
    this.it = this.game.play();
    this.beat = 0; this.k = 0; this.lastTarget = null;
    this.state = 'running'; this.pending = null; this.error = null;
    this.stats.replays++;
    this.stats.ms += now() - t0;
    return this;
  }

  /** Yksi moottorin tapahtuma. Palauttaa 'beat' | 'input' | 'done' | 'error'. */
  step() {
    if (this.state === 'idle') this.reset();
    if (this.state !== 'running') return this.state;
    try {
      const r = this.it.next();
      if (r.done) { this.state = 'done'; this.finishCheck(); return 'done'; }
      this.beat++;
      return 'beat';
    } catch (e) {
      if (e instanceof NeedInput) {
        this.state = 'input'; this.pending = e.request; this.resumeBeat = this.beat;
        return 'input';
      }
      this.state = 'error'; this.error = e;
      return 'error';
    }
  }

  finishCheck() {
    if (this.k < this.log.length) {
      this.state = 'error';
      this.error = new ReplayMismatch('The log is longer than the game: ' + (this.log.length - this.k) + ' decisions were not replayed');
    }
  }

  /** Ajaa kunnes beat >= n tai ajo pysähtyy. */
  runUntil(n) {
    if (this.state === 'idle') this.reset();
    let guard = 0;
    while (this.state === 'running' && this.beat < n) { this.step(); if (++guard > 400000) break; }
    return this.state;
  }

  /** Ajaa seuraavaan päätökseen tai loppuun. */
  runAll() {
    if (this.state === 'idle') this.reset();
    let guard = 0;
    while (this.state === 'running') {
      this.step();
      if (++guard > 400000) { this.state = 'error'; this.error = new Error('askelraja 400000 ylittyi'); break; }
    }
    return this.state;
  }

  /** Lokimerkintä odottavalle pyynnölle (tarkistettu). opts.auto → a: 1. */
  entryFor(value, opts) {
    const req = this.pending;
    if (!req || this.state !== 'input') throw new Error('No pending decision');
    if (!validChoice(req, value)) throw new Error('Illegal choice ' + JSON.stringify(value) + ' for request ' + req.type + ' (n=' + req.n + ')');
    const e = { t: req.type, s: req.shipIndex, n: req.n, c: value, b: this.resumeBeat };
    if (opts && opts.auto) e.a = 1;
    if (opts && opts.desc) e.d = String(opts.desc).slice(0, 140);   // kierros 4: päätöshistorian teksti (UI)
    return e;
  }

  /** Kirjaa valinnan odottavaan pyyntöön ja käynnistää toiston alusta (muuttaa tätä Peliä).
      Valinta: liike → ehdokkaan indeksi tai 'reload'; kohde/koneet → indeksi;
      torpedot → indeksi tai 'hold'; brace/boardaus/rammaus → true/false. */
  choose(value, opts) {
    const e = this.entryFor(value, opts);
    this.log.push(e);
    this.decisionBeats.push(e.b);
    this.stats.decisions++;
    this.animateFrom = e.b;
    this.autoSince = [];
    this.reset();
    return this;
  }

  /** Uusi Peli, jonka lokissa on tämä valinta; tämä Peli jää ennalleen (UI:n undo-historia ja
      spekulatiivinen esilaskenta). Uusi on 'idle' — reset() tai step() käynnistää toiston. */
  withChoice(value, opts) {
    const e = this.entryFor(value, opts);
    const next = new Peli(this.setup, this.log.concat([e]), { headless: this.headless, autoDecider: this.autoDecider });
    next.animateFrom = e.b;
    next.stats = { replays: this.stats.replays, ms: this.stats.ms, decisions: this.stats.decisions + 1 };
    return next;
  }

  /** Perui viimeisen päätöksen (lokin katkaisu). Palauttaa false jos lokia ei ole. */
  undo(count) {
    const n = Math.max(1, count || 1);
    if (!this.log.length) return false;
    for (let i = 0; i < n && this.log.length; i++) { this.log.pop(); this.decisionBeats.pop(); }
    this.animateFrom = null;
    this.autoSince = [];
    this.reset();
    return true;
  }

  /** Lokin pituus viimeisen OMAN (ei automaattisen) päätöksen kohdalla, eli mihin undo palaa;
      -1 jos omia päätöksiä ei ole. Automaattiset merkinnät ennen sitä jäävät, jälkeen poistuvat. */
  humanUndoLength() {
    for (let k = this.log.length - 1; k >= 0; k--) if (!this.log[k].a) return k;
    return -1;
  }
  /** Undo viimeiseen omaan päätökseen (automaattiset sen jälkeen poistuvat samalla). */
  undoHuman() {
    const len = this.humanUndoLength();
    if (len < 0) return false;
    return this.undo(this.log.length - len);
  }

  /** Tyhjentää lokin (esim. ReplayMismatchin jälkeen) ja aloittaa alusta. */
  restart() {
    this.log = []; this.decisionBeats = []; this.animateFrom = null;
    this.reset();
    return this;
  }

  /** Lyhyt tilannekuva paneeleille (ei muuta tilaa). */
  summary() {
    const g = this.game;
    if (!g) return null;
    return {
      turn: g.turn, maxTurns: g.maxTurns, activeFleet: g.activeFleet, phase: g.phaseName,
      vp: { A: g.vp.A, B: g.vp.B }, state: this.state, beat: this.beat, decisions: this.log.length,
      result: g.result || null,
    };
  }

  toJSON() {
    return { version: 1, kind: 'bfg-pelaa', seed: this.seed, setup: Object.assign({}, this.setup, { seed: this.seed }),
      log: this.log.map(e => Object.assign({}, e)) };
  }

  static fromJSON(obj, options) {
    if (!obj || obj.kind !== 'bfg-pelaa' || !obj.setup || !Array.isArray(obj.log)) throw new Error('The file is not a pelaa.html save');
    if (obj.version !== 1) throw new Error('Unknown save version ' + obj.version);
    for (const e of obj.log) {
      if (!TYPE_NAME[e.t] || typeof e.s !== 'number' || typeof e.n !== 'number') throw new Error('Broken log entry: ' + JSON.stringify(e));
    }
    return new Peli(Object.assign({}, obj.setup, { seed: obj.seed }), obj.log, options);
  }

  /* --------------------------------------------------------- koukut */

  /** Vaiheen tunniste (vuoro / aktiivinen puoli / vaihe) automaatioille. */
  phaseKey() { const g = this.game; return g ? g.turn + '/' + g.activeFleet + '/' + g.phaseName : ''; }

  /** Muistaa aluksen viimeisimmän kohteen tässä vaiheessa ("same target for all weapons").
      Päivittyy myös toistossa lokista, joten tila on sama kuin alkuperäisessä ajossa. */
  noteChoice(req, value) {
    if (req.type !== 'target' || !req.cands[value]) return;
    this.lastTarget = { key: this.phaseKey(), ship: req.shipIndex, target: this.game.ships.indexOf(req.cands[value]) };
  }

  /** Ihmispuolen päätös: lokista jos on, automaatio jos autoDecider vastaa, muuten pyyntö + NeedInput. */
  humanDecide(req, apply) {
    const entry = this.log[this.k];
    if (entry) {
      if (entry.t !== req.type || entry.s !== req.shipIndex || entry.n !== req.n) {
        throw new ReplayMismatch('Replay mismatch at decision ' + (this.k + 1) + ': log ' + entry.t + '/' + entry.s + '/' + entry.n +
          ', game ' + req.type + '/' + req.shipIndex + '/' + req.n);
      }
      if (!validChoice(req, entry.c)) throw new ReplayMismatch('Logged choice ' + JSON.stringify(entry.c) + ' is not legal at decision ' + (this.k + 1));
      this.k++;
      this.noteChoice(req, entry.c);
      this.lastBy = entry.a ? 'auto' : 'you';
      return apply(entry.c);
    }
    req.k = this.k;
    if (this.autoDecider) {
      const a = this.autoDecider(req, this.game, this);
      if (a && validChoice(req, a.value)) {
        const ae = { t: req.type, s: req.shipIndex, n: req.n, c: a.value, b: this.beat, a: 1 };
        if (a.desc) ae.d = String(a.desc).slice(0, 140);
        this.log.push(ae);
        this.decisionBeats.push(this.beat);
        this.autoSince.push({ req, value: a.value, rule: a.rule || 'auto' });
        this.k++;
        this.noteChoice(req, a.value);
        this.lastBy = 'auto';
        return apply(a.value);
      }
    }
    throw new NeedInput(req);
  }

  makeHooks() {
    const self = this;
    const NN = () => W.BFGRL && W.BFGRL.HOOKS;
    const kind = (side) => self.controllers[side];
    return {
      /** planMove: plans = rankedPlans [{ m, p, score, r }]; info.best = heuristiikan valinta.
          Ihmiselle lisäksi synteettinen Reload Ordnance -ehdokas (paras käskytön liike +
          order 'reload'), kun ordnance on laukaistu ja käsky on mahdollinen. */
      move(g, ship, plans, info) {
        const side = ship.fleet;
        if (kind(side) === 'nn') return NN().move(g, ship, plans, info);
        if (kind(side) !== 'human') return null;
        let teacherIdx = plans.findIndex(pl => pl.m === info.best.m);
        if (teacherIdx < 0) teacherIdx = 0;
        let plain = null;
        for (const pl of plans) if (!pl.m.order && (!plain || pl.score > plain.score)) plain = pl;
        const reloadOk = !!(plain && info.spent && info.hasOrd && info.canOrder && !info.forced && !g.secondMove);
        const reload = reloadOk ? { m: Object.assign({}, plain.m, { order: 'reload' }), p: plain.p, score: plain.score } : null;
        const req = {
          type: 'move', side, ship, shipIndex: shipRef(g, ship), n: plans.length + (reload ? 1 : 0),
          plans, teacherIdx, reload,
          teacherOrder: info.fixOrder ? info.fixOrder(info.best.m.order, info.best.p) : info.best.m.order,
          forced: !!info.forced, forceOrder: info.forced && info.ctx ? (info.ctx.forceOrder || null) : null,
          retreat: !!info.retreat, unit: info.ctx && info.ctx.unit ? info.ctx.unit : null,
        };
        return self.humanDecide(req, c => {
          if (c === 'reload') return Object.assign({ final: true }, reload);
          if (typeof c === 'string' && c.startsWith('reload:')) {
            const q = plans[Number(c.slice(7))];
            return { m: Object.assign({}, q.m, { order: 'reload' }), p: q.p, score: q.score, final: true };
          }
          const pl = plans[c];
          if (c === teacherIdx) return pl;                      // opettajan valinta = täsmälleen heuristiikan polku
          return { m: pl.m, p: pl.p, score: pl.score, final: true };
        });
      },

      /** pickTarget: cands = aseen lailliset kohteet; teacher = heuristiikan valinta.
          Tyranidit (mustTargetNearest, Fleets s. 418): moottori ampuu lähintä, ellei Vanguard
          korosta kohdetta (engine.js shootingPhase) — ihmiselle tarjotaan vain tämä laillinen
          joukko, ja jos siinä on yksi alus, ei kysytä (heuristiikan polku bitilleen). */
      target(g, ship, w, cands, teacher) {
        const side = ship.fleet;
        if (kind(side) === 'nn') return NN().target(g, ship, w, cands, teacher);
        if (kind(side) !== 'human') return null;
        let legal = cands;
        if (ship.rules && ship.rules.mustTargetNearest) {
          const nearest = cands.slice().sort((a, b) => W.BFG.dist(ship, a) - W.BFG.dist(ship, b))[0];
          legal = cands.filter(c => c === nearest || (g.isHighlighted && g.isHighlighted(ship.fleet, c)));
          if (legal.length <= 1) return null;
          if (!legal.includes(teacher)) teacher = nearest;   // moottori vaihtaisi joka tapauksessa lähimpään
        }
        const teacherIdx = Math.max(0, legal.indexOf(teacher));
        const req = { type: 'target', side, ship, shipIndex: shipRef(g, ship), n: legal.length, weapon: w, cands: legal, teacherIdx };
        /* kierros 4: kuka valitsi kohteen (js/pelaa-taistelu.js kirjaa sen laukaukseen) */
        return self.humanDecide(req, c => { g._shotBy = { s: req.shipIndex, by: self.lastBy || 'you' }; return legal[c]; });
      },

      /** wantsBrace: teacher = heuristiikan päätös. */
      brace(g, target, attacker, teacher) {
        const side = target.fleet;
        if (kind(side) === 'nn') return NN().brace(g, target, attacker, teacher);
        if (kind(side) !== 'human') return null;
        const req = { type: 'brace', side, ship: target, shipIndex: shipRef(g, target), n: 2, attacker, teacher: !!teacher,
          expected: W.BFGAI._rl.expectedIncomingDamage(g, target, attacker) };
        return self.humanDecide(req, c => !!c);
      },

      /** torpedoPlan: legal = lailliset kohteet; paluu alus, null = pidätä, undefined = ei ohitusta. */
      torpedo(g, ship, w, legal, teacher) {
        const side = ship.fleet;
        if (kind(side) === 'nn') return NN().torpedo(g, ship, w, legal, teacher);
        if (kind(side) !== 'human' || !legal.length) return undefined;
        const teacherIdx = Math.max(0, legal.indexOf(teacher));
        const req = { type: 'torpedo', side, ship, shipIndex: shipRef(g, ship), n: legal.length + 1, weapon: w, cands: legal, teacherIdx };
        return self.humanDecide(req, c => (c === 'hold' ? null : legal[c]));
      },

      /** craftPlan / doctrineCraftPlan: cands = kohde-ehdokkaat (< 80 cm). */
      craft(g, ship, w, cands, teacher) {
        const side = ship.fleet;
        if (kind(side) === 'nn') return NN().craft(g, ship, w, cands, teacher);
        if (kind(side) !== 'human' || cands.length < 2) return null;
        const teacherIdx = Math.max(0, cands.indexOf(teacher));
        const req = { type: 'craft', side, ship, shipIndex: shipRef(g, ship), n: cands.length, weapon: w, cands, teacherIdx };
        return self.humanDecide(req, c => cands[c]);
      },

      /** planMove 1: contact = { target, exp, choice }; worth = heuristiikan päätös. */
      board(g, ship, contact, worth, info) {
        const side = ship.fleet;
        if (kind(side) === 'nn') return NN().board(g, ship, contact, worth, info);
        if (kind(side) !== 'human') return null;
        const req = { type: 'board', side, ship, shipIndex: shipRef(g, ship), n: 2, target: contact.target,
          exp: contact.exp || null, choice: contact.choice || null, teacher: !!worth, info: info || {} };
        return self.humanDecide(req, c => !!c);
      },

      /** planMove 2: e = rammattava kohde keulassa; take = heuristiikan päätös. */
      ram(g, ship, e, take, info) {
        const side = ship.fleet;
        if (kind(side) === 'nn') return NN().ram(g, ship, e, take, info);
        if (kind(side) !== 'human') return null;
        const req = { type: 'ram', side, ship, shipIndex: shipRef(g, ship), n: 2, target: e, teacher: !!take, info: info || {} };
        return self.humanDecide(req, c => !!c);
      },

      /* Vaiheen 2 päätökset (irtautuminen, Reload Ordnance, Nova, koneiden tehtävä): vain neuroverkon puolella,
         ja vain jos painot osaavat ne (BFGRL.knows). Ihminen ja botti: heuristiikka (null). */
      disengage(g, alive, phase, want) {
        return kind(alive[0].fleet) === 'nn' && NN().disengage ? NN().disengage(g, alive, phase, want) : null;
      },
      order(g, ship, info) {
        return kind(ship.fleet) === 'nn' && NN().order ? NN().order(g, ship, info) : null;
      },
      nova(g, ship, legal, teacher, w) {
        return kind(ship.fleet) === 'nn' && NN().nova ? NN().nova(g, ship, legal, teacher, w) : null;
      },
      craftMix(g, ship, alts, info) {
        return kind(ship.fleet) === 'nn' && NN().craftMix ? NN().craftMix(g, ship, alts, info) : null;
      },
    };
  }
}

/* ---------------------------------------------------------------- apurit */

function now() { return (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now(); }

/** Onko valinta laillinen pyyntöön. */
function validChoice(req, c) {
  switch (req.type) {
    case 'move':
      if (c === 'reload') return !!req.reload;
      /* 'reload:i' = pelaajan oma käskytön liike i + Reload Ordnance (Rulebook s. 47: Reload sallii normaalin liikkeen) */
      if (typeof c === 'string' && c.startsWith('reload:')) {
        const i = Number(c.slice(7));
        return !!req.reload && Number.isInteger(i) && i >= 0 && i < req.plans.length && !req.plans[i].m.order;
      }
      return Number.isInteger(c) && c >= 0 && c < req.plans.length;
    case 'target': case 'craft':
      return Number.isInteger(c) && c >= 0 && c < req.cands.length;
    case 'torpedo':
      if (c === 'hold') return true;
      return Number.isInteger(c) && c >= 0 && c < req.cands.length;
    case 'brace': case 'board': case 'ram':
      return typeof c === 'boolean';
  }
  return false;
}

/** Opettajan (heuristiikka v3) ehdotus valintana. */
function suggestion(req) {
  switch (req.type) {
    case 'move': case 'target': case 'craft': case 'torpedo': return req.teacherIdx;
    case 'brace': case 'board': case 'ram': return req.teacher;
  }
  return null;
}

/** Satunnainen laillinen valinta (testit); rng palauttaa [0,1). */
function randomChoice(req, rng) {
  const pick = (n) => Math.min(n - 1, Math.floor(rng() * n));
  switch (req.type) {
    case 'move': { const i = pick(req.n); return (req.reload && i === req.plans.length) ? 'reload' : i; }
    case 'target': case 'craft': return pick(req.cands.length);
    case 'torpedo': { const i = pick(req.n); return i === req.cands.length ? 'hold' : i; }
    case 'brace': case 'board': case 'ram': return rng() < 0.5;
  }
  return null;
}

/** Liikesuunnitelman kuvaus (englanniksi): käsky, matka, käännös. Käännös: positiivinen = oikealle (myötäpäivään). */
function describePlan(m, p, ship) {
  const ORDERS = W.BFG.ORDERS;
  const order = m.order || null;
  const out = { order, orderName: order ? ORDERS[order].name : 'No order', orderSym: order ? ORDERS[order].sym : '·', dist: m.dist, turns: [] };
  if (m.absolute != null && ship) {
    const deg = Math.round(((W.BFG.norm(m.absolute - ship.heading) * 180 / Math.PI) + 360) % 360);
    out.turns = deg === 0 ? [] : [deg > 180 ? deg - 360 : deg];
    out.absoluteDeg = Math.round(((m.absolute * 180 / Math.PI) % 360 + 360) % 360);
  } else out.turns = (m.turns || []).map(t => Math.round(t));
  const turnTxt = out.turns.length ? out.turns.map(t => (t > 0 ? '↷' : '↶') + Math.abs(t) + '°').join(' ') : 'straight';
  const distTxt = order === 'aaf' ? '~' + Math.round(m.dist) + ' cm (speed + dice)' : Math.round(m.dist) + ' cm';
  out.text = out.orderName + ' · ' + distTxt + ' · ' + turnTxt + (p && p.offTable ? ' · LEAVES THE TABLE' : '');
  return out;
}

W.BFGPelaa = { Peli, NeedInput, ReplayMismatch, engineOptions, sideFromRoster, sideDefault, doctrineFor,
  suggestion, randomChoice, validChoice, describePlan, shipRef, TYPE_NAME, CONTROLLER_NAME };
})();
