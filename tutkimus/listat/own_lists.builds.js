/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Tuottaja: tools/import_fleet.js (määrittelyt: tutkimus/listat/own_lists.js)
   Fleet builder: Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)
   bfg_data.json sha1 410306843f92, domain.js sha1 14ae0ebf00bc, profiles.generated.js sha1 11dde4e3fae0
   Laivastoja 11: fb_own_eldar (1200 p), fb_own_tyranids (1170 p), fb_opp_tyranids (1200 p), fb_own_orks (1200 p), fb_own_admech (1180 p), fb_own_chaos (1190 p), fb_own_spacemarines (1195 p), fb_own_necrons (1200 p), fb_own_bastion (1200 p), fb_own_darkeldar (1185 p), fb_own_tau (1200 p)
   Lataus: ks. tools/import_fleet.js alkukommentti (BFG_EXTRA_BUILDS / <script>). */
(function (root) {
  'use strict';
  var FILE = "tutkimus/listat/own_lists.builds.js";
  var B = {
 "fb_own_eldar_0": {
  "key": "fb_own_eldar_0",
  "name": "Bright Star",
  "short": "Bright Star",
  "type": "Battleship",
  "faction": "eldar",
  "points": 505,
  "speed": 20,
  "turn": 180,
  "speeds": [
   10,
   20,
   25
  ],
  "solarSails": true,
  "freeTurn": true,
  "shields": 0,
  "hits": 10,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 320,
   "fleet": "ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Keel launch bays",
    "fi": "Keel launch bays",
    "type": "bay",
    "loc": "keel",
    "aw": 0,
    "bays": 4,
    "craft": [
     "darkstar",
     "eagle"
    ]
   },
   {
    "id": "w1",
    "name": "Keel weapons battery",
    "fi": "Keel weapons battery",
    "type": "battery",
    "loc": "keel",
    "arc": "LFR",
    "aw": 1,
    "range": 45,
    "fp": 8
   },
   {
    "id": "w2",
    "name": "Prow pulsar lances",
    "fi": "Prow pulsar lances",
    "type": "lance",
    "loc": "prow",
    "arc": "LF",
    "aw": 2,
    "range": 45,
    "str": 2,
    "pulsar": 3
   },
   {
    "id": "w3",
    "name": "Prow pulsar lances",
    "fi": "Prow pulsar lances",
    "type": "lance",
    "loc": "prow",
    "arc": "FR",
    "aw": 3,
    "range": 45,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Pirate Prince (+2 Ld)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_eldar",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Bright Star",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Battleships",
   "row": "Void Stalker class battleship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "fb_own_eldar_1": {
  "key": "fb_own_eldar_1",
  "name": "NIGHTSHADE CLASS DESTROYER",
  "short": "NIGHTSHADE",
  "type": "Escort",
  "faction": "eldar",
  "points": 40,
  "speed": 20,
  "turn": 180,
  "speeds": [
   15,
   20,
   30
  ],
  "solarSails": true,
  "freeTurn": true,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 328,
   "fleet": "ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Keel torpedoes",
    "fi": "Keel torpedoes",
    "type": "torpedo",
    "loc": "keel",
    "arc": "F",
    "aw": 0,
    "speed": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "fp": 1
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "fb_own_eldar",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_eldar_2": {
  "key": "fb_own_eldar_2",
  "name": "NIGHTSHADE CLASS DESTROYER",
  "short": "NIGHTSHADE",
  "type": "Escort",
  "faction": "eldar",
  "points": 40,
  "speed": 20,
  "turn": 180,
  "speeds": [
   15,
   20,
   30
  ],
  "solarSails": true,
  "freeTurn": true,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 328,
   "fleet": "ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Keel torpedoes",
    "fi": "Keel torpedoes",
    "type": "torpedo",
    "loc": "keel",
    "arc": "F",
    "aw": 0,
    "speed": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "fp": 1
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "fb_own_eldar",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_eldar_3": {
  "key": "fb_own_eldar_3",
  "name": "HELLEBORE CLASS FRIGATE",
  "short": "HELLEBORE",
  "type": "Escort",
  "faction": "eldar",
  "points": 65,
  "speed": 20,
  "turn": 180,
  "speeds": [
   10,
   20,
   30
  ],
  "solarSails": true,
  "freeTurn": true,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 325,
   "fleet": "ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "str": 1,
    "pulsar": 3
   },
   {
    "id": "w1",
    "name": "Keel torpedoes",
    "fi": "Keel torpedoes",
    "type": "torpedo",
    "loc": "keel",
    "arc": "F",
    "aw": 1,
    "speed": 30,
    "str": 2
   },
   {
    "id": "w2",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "fp": 1
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "fb_own_eldar",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hellebore class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Hellebore class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_eldar_4": {
  "key": "fb_own_eldar_4",
  "name": "HELLEBORE CLASS FRIGATE",
  "short": "HELLEBORE",
  "type": "Escort",
  "faction": "eldar",
  "points": 65,
  "speed": 20,
  "turn": 180,
  "speeds": [
   10,
   20,
   30
  ],
  "solarSails": true,
  "freeTurn": true,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 325,
   "fleet": "ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "str": 1,
    "pulsar": 3
   },
   {
    "id": "w1",
    "name": "Keel torpedoes",
    "fi": "Keel torpedoes",
    "type": "torpedo",
    "loc": "keel",
    "arc": "F",
    "aw": 1,
    "speed": 30,
    "str": 2
   },
   {
    "id": "w2",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "fp": 1
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "fb_own_eldar",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hellebore class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Hellebore class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_eldar_5": {
  "key": "fb_own_eldar_5",
  "name": "ACONITE CLASS FRIGATE",
  "short": "ACONITE",
  "type": "Escort",
  "faction": "eldar",
  "points": 55,
  "speed": 20,
  "turn": 180,
  "speeds": [
   10,
   20,
   30
  ],
  "solarSails": true,
  "freeTurn": true,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 326,
   "fleet": "ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 5
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "fb_own_eldar",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_fb_own_eldar": {
  "roster": true,
  "key": "__fleet_fb_own_eldar",
  "name": "Eldar Corsairs (builder)",
  "faction": "eldar",
  "points": 1200,
  "ships": [
   "fb_own_eldar_0",
   "fb_own_eldar_1",
   "fb_own_eldar_1",
   "fb_own_eldar_2",
   "fb_own_eldar_2",
   "fb_own_eldar_3",
   "fb_own_eldar_3",
   "fb_own_eldar_4",
   "fb_own_eldar_4",
   "fb_own_eldar_5",
   "fb_own_eldar_5",
   "fb_own_eldar_5",
   "fb_own_eldar_5",
   "fb_own_eldar_5"
  ],
  "squads": [
   [
    1,
    2,
    5,
    6
   ],
   [
    3,
    4,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12,
    13
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    5,
    6
   ],
   [
    3,
    4,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12,
    13
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_tyranids_0": {
  "key": "fb_own_tyranids_0",
  "name": "Hive Ship A",
  "short": "Hive Ship A",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 335,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 10,
  "turrets": 4,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 432,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Boarding torpedoes",
    "fi": "Boarding torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 15,
    "str": 8,
    "boarding": true
   },
   {
    "id": "w1",
    "name": "Launch bays",
    "fi": "Launch bays",
    "type": "bay",
    "loc": "thorax",
    "aw": 6,
    "bays": 2,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w3",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w4",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w5",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w6",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w7",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "special": "• Hive ships are large and cumbersome, and hence may not use Come to New Heading special orders. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "ldFixed": 8,
  "cmd": {
   "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hive Ship A",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Launch bays",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Launch bays",
    "Port/starboard set 3 — Launch bays"
   ],
   "upgrades": [
    "Hive Mind Influence re-roll"
   ]
  }
 },
 "fb_own_tyranids_1": {
  "key": "fb_own_tyranids_1",
  "name": "Hive Ship B",
  "short": "Hive Ship B",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 335,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 10,
  "turrets": 4,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 432,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Boarding torpedoes",
    "fi": "Boarding torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 15,
    "str": 8,
    "boarding": true
   },
   {
    "id": "w1",
    "name": "Launch bays",
    "fi": "Launch bays",
    "type": "bay",
    "loc": "thorax",
    "aw": 6,
    "bays": 2,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w3",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w4",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w5",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w6",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w7",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "special": "• Hive ships are large and cumbersome, and hence may not use Come to New Heading special orders. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "ldFixed": 8,
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hive Ship B",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Launch bays",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Launch bays",
    "Port/starboard set 3 — Launch bays"
   ],
   "upgrades": [
    "Hive Mind Influence re-roll"
   ]
  }
 },
 "fb_own_tyranids_2": {
  "key": "fb_own_tyranids_2",
  "name": "Escort Drone pyro",
  "short": "Escort Drone pyro",
  "type": "Escort",
  "faction": "tyranid",
  "points": 20,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 437,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Escort Drone pyro",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 4,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "fb_own_tyranids_3": {
  "key": "fb_own_tyranids_3",
  "name": "Escort Drone pyro",
  "short": "Escort Drone pyro",
  "type": "Escort",
  "faction": "tyranid",
  "points": 20,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 437,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Escort Drone pyro",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "fb_own_tyranids_4": {
  "key": "fb_own_tyranids_4",
  "name": "Escort Drone pyro",
  "short": "Escort Drone pyro",
  "type": "Escort",
  "faction": "tyranid",
  "points": 20,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 437,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Escort Drone pyro",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "fb_own_tyranids_5": {
  "key": "fb_own_tyranids_5",
  "name": "Escort Drone bio-plasma",
  "short": "Escort Drone bio-plasma",
  "type": "Escort",
  "faction": "tyranid",
  "points": 15,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 437,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Bio-plasma discharge",
    "fi": "Bio-plasma discharge",
    "type": "lance",
    "loc": "hull",
    "arc": "F",
    "aw": 2,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Escort Drone bio-plasma",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 6,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": []
  }
 },
 "fb_own_tyranids_6": {
  "key": "fb_own_tyranids_6",
  "name": "Kraken claws",
  "short": "Kraken claws",
  "type": "Escort",
  "faction": "tyranid",
  "points": 35,
  "speed": 25,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 435,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Massive claws",
    "fi": "Massive claws",
    "type": "contact",
    "loc": "hull",
    "arc": "F",
    "aw": 2,
    "mode": "claws",
    "pairs": 1
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 4,
   "always": true,
   "note": "Kraken 4+ (Fleets s. 435)"
  },
  "special": "• Kraken have no spore cysts but are amazingly durable and capable of regenerating damage. As such Kraken count as always being on Brace for Impact special orders when they take damage, receiving a 4+ save against each hit sustained, including those sustained when rolling a 6 for moving through blast markers. This ability in no way affects the Kraken and they may use other special orders as normal. • As Tyranid Kraken do not have spores, they cannot evolve the ability to use spores and thus cannot take the additional spore cysts refit.",
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Kraken claws",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Kraken",
   "hulls": 4,
   "note": null,
   "options": [
    "Weapon — Massive claws"
   ],
   "upgrades": []
  }
 },
 "fb_own_tyranids_7": {
  "key": "fb_own_tyranids_7",
  "name": "Vanguard Drone",
  "short": "Vanguard Drone",
  "type": "Escort",
  "faction": "tyranid",
  "points": 25,
  "speed": 25,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 436,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Feeder tentacles",
    "fi": "Feeder tentacles",
    "type": "contact",
    "loc": "hull",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "special": "• Enemies within 15 cm of a Vanguard drone ship can always be targeted by other Tyranid vessels.",
  "build": {
   "fleet": "fb_own_tyranids",
   "unit": 7,
   "intent": 7,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Vanguard Drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 6,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "__fleet_fb_own_tyranids": {
  "roster": true,
  "key": "__fleet_fb_own_tyranids",
  "name": "Hive Fleet B (builder)",
  "faction": "tyranid",
  "points": 1170,
  "ships": [
   "fb_own_tyranids_0",
   "fb_own_tyranids_1",
   "fb_own_tyranids_2",
   "fb_own_tyranids_2",
   "fb_own_tyranids_2",
   "fb_own_tyranids_2",
   "fb_own_tyranids_3",
   "fb_own_tyranids_4",
   "fb_own_tyranids_5",
   "fb_own_tyranids_5",
   "fb_own_tyranids_5",
   "fb_own_tyranids_5",
   "fb_own_tyranids_5",
   "fb_own_tyranids_5",
   "fb_own_tyranids_6",
   "fb_own_tyranids_6",
   "fb_own_tyranids_6",
   "fb_own_tyranids_6",
   "fb_own_tyranids_7",
   "fb_own_tyranids_7",
   "fb_own_tyranids_7",
   "fb_own_tyranids_7",
   "fb_own_tyranids_7",
   "fb_own_tyranids_7"
  ],
  "squads": [
   [
    2,
    3,
    4,
    5
   ],
   [
    6
   ],
   [
    7
   ],
   [
    8,
    9,
    10,
    11,
    12,
    13
   ],
   [
    14,
    15,
    16,
    17
   ],
   [
    18,
    19,
    20,
    21,
    22,
    23
   ]
  ],
  "squadrons": [
   [
    2,
    3,
    4,
    5
   ],
   [
    6
   ],
   [
    7
   ],
   [
    8,
    9,
    10,
    11,
    12,
    13
   ],
   [
    14,
    15,
    16,
    17
   ],
   [
    18,
    19,
    20,
    21,
    22,
    23
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_opp_tyranids_0": {
  "key": "fb_opp_tyranids_0",
  "name": "Hive Ship Ld9",
  "short": "Hive Ship Ld9",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 375,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 10,
  "turrets": 4,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 432,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Boarding torpedoes",
    "fi": "Boarding torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 15,
    "str": 8,
    "boarding": true
   },
   {
    "id": "w1",
    "name": "Launch bays",
    "fi": "Launch bays",
    "type": "bay",
    "loc": "thorax",
    "aw": 6,
    "bays": 2,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w3",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w4",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w5",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w6",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w7",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "special": "• Hive ships are large and cumbersome, and hence may not use Come to New Heading special orders. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "ldFixed": 9,
  "cmd": {
   "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 1,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "fb_opp_tyranids",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hive Ship Ld9",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Launch bays",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Launch bays",
    "Port/starboard set 3 — Launch bays"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll"
   ]
  }
 },
 "fb_opp_tyranids_1": {
  "key": "fb_opp_tyranids_1",
  "name": "Hive Ship Ld8",
  "short": "Hive Ship Ld8",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 305,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 10,
  "turrets": 4,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 432,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Boarding torpedoes",
    "fi": "Boarding torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 15,
    "str": 8,
    "boarding": true
   },
   {
    "id": "w1",
    "name": "Launch bays",
    "fi": "Launch bays",
    "type": "bay",
    "loc": "thorax",
    "aw": 6,
    "bays": 2,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w3",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w4",
    "name": "Port launch bays",
    "fi": "vasen hangaari",
    "type": "bay",
    "loc": "port",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w5",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w6",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   },
   {
    "id": "w7",
    "name": "Starboard launch bays",
    "fi": "oikea hangaari",
    "type": "bay",
    "loc": "starboard",
    "aw": 11,
    "bays": 1,
    "craft": [
     "tyranidFighter",
     "tyranidAssault"
    ]
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "special": "• Hive ships are large and cumbersome, and hence may not use Come to New Heading special orders. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "ldFixed": 8,
  "build": {
   "fleet": "fb_opp_tyranids",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hive Ship Ld8",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Launch bays",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Launch bays",
    "Port/starboard set 3 — Launch bays"
   ],
   "upgrades": []
  }
 },
 "fb_opp_tyranids_2": {
  "key": "fb_opp_tyranids_2",
  "name": "Vanguard Drone",
  "short": "Vanguard Drone",
  "type": "Escort",
  "faction": "tyranid",
  "points": 25,
  "speed": 25,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 436,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Feeder tentacles",
    "fi": "Feeder tentacles",
    "type": "contact",
    "loc": "hull",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "special": "• Enemies within 15 cm of a Vanguard drone ship can always be targeted by other Tyranid vessels.",
  "build": {
   "fleet": "fb_opp_tyranids",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Vanguard Drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 8,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "fb_opp_tyranids_3": {
  "key": "fb_opp_tyranids_3",
  "name": "Escort Drone pyro",
  "short": "Escort Drone pyro",
  "type": "Escort",
  "faction": "tyranid",
  "points": 20,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 437,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "build": {
   "fleet": "fb_opp_tyranids",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Escort Drone pyro",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 11,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "fb_opp_tyranids_4": {
  "key": "fb_opp_tyranids_4",
  "name": "Escort Drone pyro",
  "short": "Escort Drone pyro",
  "type": "Escort",
  "faction": "tyranid",
  "points": 20,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 437,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "build": {
   "fleet": "fb_opp_tyranids",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Escort Drone pyro",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "fb_opp_tyranids_5": {
  "key": "fb_opp_tyranids_5",
  "name": "Escort Drone pyro",
  "short": "Escort Drone pyro",
  "type": "Escort",
  "faction": "tyranid",
  "points": 20,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 437,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel.",
  "build": {
   "fleet": "fb_opp_tyranids",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Escort Drone pyro",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "fb_opp_tyranids_6": {
  "key": "fb_opp_tyranids_6",
  "name": "Kraken tentacles",
  "short": "Kraken tentacles",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 25,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 435,
   "fleet": "TYRANID",
   "turretLabel": "SPORES"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Feeder tentacles",
    "fi": "Feeder tentacles",
    "type": "contact",
    "loc": "hull",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 4,
   "always": true,
   "note": "Kraken 4+ (Fleets s. 435)"
  },
  "special": "• Kraken have no spore cysts but are amazingly durable and capable of regenerating damage. As such Kraken count as always being on Brace for Impact special orders when they take damage, receiving a 4+ save against each hit sustained, including those sustained when rolling a 6 for moving through blast markers. This ability in no way affects the Kraken and they may use other special orders as normal. • As Tyranid Kraken do not have spores, they cannot evolve the ability to use spores and thus cannot take the additional spore cysts refit.",
  "build": {
   "fleet": "fb_opp_tyranids",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Kraken tentacles",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Kraken",
   "hulls": 2,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "__fleet_fb_opp_tyranids": {
  "roster": true,
  "key": "__fleet_fb_opp_tyranids",
  "name": "Hive Fleet A (builder)",
  "faction": "tyranid",
  "points": 1200,
  "ships": [
   "fb_opp_tyranids_0",
   "fb_opp_tyranids_1",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_2",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_3",
   "fb_opp_tyranids_4",
   "fb_opp_tyranids_5",
   "fb_opp_tyranids_6",
   "fb_opp_tyranids_6"
  ],
  "squads": [
   [
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20
   ],
   [
    21
   ],
   [
    22
   ],
   [
    23,
    24
   ]
  ],
  "squadrons": [
   [
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12,
    13,
    14,
    15,
    16,
    17,
    18,
    19,
    20
   ],
   [
    21
   ],
   [
    22
   ],
   [
    23,
    24
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_orks_0": {
  "key": "fb_own_orks_0",
  "name": "Dethdeala",
  "short": "Dethdeala",
  "type": "Battleship",
  "faction": "ork",
  "points": 400,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 5,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 376,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow gunz battery",
    "fi": "Prow gunz battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w1",
    "name": "Prow bombardment cannon",
    "fi": "Prow bombardment cannon",
    "type": "bombardment",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "fp": 6
   },
   {
    "id": "w2",
    "name": "Dorsal launch bays",
    "fi": "Dorsal launch bays",
    "type": "bay",
    "loc": "dorsal",
    "aw": 2,
    "baysDice": {
     "n": 1,
     "d": 3,
     "plus": 1
    },
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w3",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 3,
    "range": 15,
    "fp": 6
   },
   {
    "id": "w4",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 4,
    "range": 15,
    "fp": 6
   },
   {
    "id": "w5",
    "name": "Port gunz battery",
    "fi": "Port gunz battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 5,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 4
    }
   },
   {
    "id": "w6",
    "name": "Starboard gunz battery",
    "fi": "Starboard gunz battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 6,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 4
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "special": "• The Dethdeala is a unique vessel. Only one may be included in a fleet. • When Leadership values are generated for the Ork fleet, Dethdeala can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass Dethdeala may not use Come to New Heading special orders. • Dethdeala is equipped with powerful ‘Soopa Enginez’ and may roll 4D6 when making an All Ahead Full special order, as opposed to the 2D6 normally rolled by Ork vessels.",
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_orks",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Dethdeala",
   "list": "Orks — Waaagh!",
   "section": "BATTLESHIPS & BATTLEKROOZERS",
   "row": "Dethdeala",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "fb_own_orks_1": {
  "key": "fb_own_orks_1",
  "name": "Terror Ship",
  "short": "Terror Ship",
  "type": "Cruiser",
  "faction": "ork",
  "points": 185,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 10,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 4
  },
  "source": {
   "page": 380,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w1",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 2,
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 2,
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w4",
    "name": "Prow torpedo launcha",
    "fi": "Prow torpedo launcha",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "speed": 30,
    "strDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    }
   },
   {
    "id": "w5",
    "name": "Prow gunz",
    "fi": "Prow gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 5,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "fb_own_orks",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Terror Ship",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Terror ship",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery with a torpedo launcha (Speed 30 cm, Strength D6+2) at no extra points cost."
   ],
   "upgrades": []
  }
 },
 "fb_own_orks_2": {
  "key": "fb_own_orks_2",
  "name": "Terror Ship",
  "short": "Terror Ship",
  "type": "Cruiser",
  "faction": "ork",
  "points": 185,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 10,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 4
  },
  "source": {
   "page": 380,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w1",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 2,
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 2,
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w4",
    "name": "Prow torpedo launcha",
    "fi": "Prow torpedo launcha",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "speed": 30,
    "strDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    }
   },
   {
    "id": "w5",
    "name": "Prow gunz",
    "fi": "Prow gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 5,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "fb_own_orks",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Terror Ship",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Terror ship",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery with a torpedo launcha (Speed 30 cm, Strength D6+2) at no extra points cost."
   ],
   "upgrades": []
  }
 },
 "fb_own_orks_3": {
  "key": "fb_own_orks_3",
  "name": "Onslaught",
  "short": "Onslaught",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 384,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "fb_own_orks",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Onslaught",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_orks_4": {
  "key": "fb_own_orks_4",
  "name": "Ravager",
  "short": "Ravager",
  "type": "Escort",
  "faction": "ork",
  "points": 40,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 386,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "F",
    "aw": 1,
    "speed": 30,
    "strDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "fb_own_orks",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Ravager",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_orks_5": {
  "key": "fb_own_orks_5",
  "name": "Brute Ramship",
  "short": "Brute Ramship",
  "type": "Escort",
  "faction": "ork",
  "points": 25,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 387,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• The Brute ram ship is built for smashing into an enemy vessel at top speed, hence it rolls 4 dice to damage an opposing ship when it rams.",
  "build": {
   "fleet": "fb_own_orks",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Brute Ramship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Brute ramship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_orks_6": {
  "key": "fb_own_orks_6",
  "name": "Brute Ramship",
  "short": "Brute Ramship",
  "type": "Escort",
  "faction": "ork",
  "points": 25,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 387,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• The Brute ram ship is built for smashing into an enemy vessel at top speed, hence it rolls 4 dice to damage an opposing ship when it rams.",
  "build": {
   "fleet": "fb_own_orks",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Brute Ramship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Brute ramship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_fb_own_orks": {
  "roster": true,
  "key": "__fleet_fb_own_orks",
  "name": "Orks (builder)",
  "faction": "ork",
  "points": 1200,
  "ships": [
   "fb_own_orks_0",
   "fb_own_orks_1",
   "fb_own_orks_2",
   "fb_own_orks_3",
   "fb_own_orks_3",
   "fb_own_orks_3",
   "fb_own_orks_3",
   "fb_own_orks_3",
   "fb_own_orks_4",
   "fb_own_orks_4",
   "fb_own_orks_5",
   "fb_own_orks_5",
   "fb_own_orks_5",
   "fb_own_orks_5",
   "fb_own_orks_6",
   "fb_own_orks_6",
   "fb_own_orks_6"
  ],
  "squads": [
   [
    3,
    4,
    5,
    6,
    7
   ],
   [
    8,
    9
   ],
   [
    10,
    11,
    12,
    13
   ],
   [
    14,
    15,
    16
   ]
  ],
  "squadrons": [
   [
    3,
    4,
    5,
    6,
    7
   ],
   [
    8,
    9
   ],
   [
    10,
    11,
    12,
    13
   ],
   [
    14,
    15,
    16
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_admech_0": {
  "key": "fb_own_admech_0",
  "name": "Dictator",
  "short": "Dictator",
  "type": "Cruiser",
  "faction": "admech",
  "points": 355,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 4,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 67,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 2,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 2,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w2",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fp": 6
   },
   {
    "id": "w3",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fp": 6
   },
   {
    "id": "w4",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "speed": 30,
    "str": 6
   },
   {
    "id": "w5",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": -1,
    "range": 60,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 8,
  "cmd": {
   "title": "Archmagos Explorator (Ld 8)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_admech",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Dictator",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ],
   "commander": "Archmagos Explorator (Ld 8)"
  },
  "commander": "Archmagos Explorator (Ld 8)"
 },
 "fb_own_admech_1": {
  "key": "fb_own_admech_1",
  "name": "Defiant",
  "short": "Defiant",
  "type": "Cruiser",
  "faction": "admech",
  "points": 130,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 76,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w2",
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Defiant light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_admech",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Defiant",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Defiant class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)"
   ]
  }
 },
 "fb_own_admech_2": {
  "key": "fb_own_admech_2",
  "name": "Defiant",
  "short": "Defiant",
  "type": "Cruiser",
  "faction": "admech",
  "points": 130,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 76,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w2",
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Defiant light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_admech",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Defiant",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Defiant class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)"
   ]
  }
 },
 "fb_own_admech_3": {
  "key": "fb_own_admech_3",
  "name": "Endeavour",
  "short": "Endeavour",
  "type": "Cruiser",
  "faction": "admech",
  "points": 135,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 72,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w2",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w3",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Endeavour light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_admech",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Endeavour",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Plasma-boosted batteries"
   ]
  }
 },
 "fb_own_admech_4": {
  "key": "fb_own_admech_4",
  "name": "Endeavour",
  "short": "Endeavour",
  "type": "Cruiser",
  "faction": "admech",
  "points": 135,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 72,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w2",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w3",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Endeavour light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_admech",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Endeavour",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Plasma-boosted batteries"
   ]
  }
 },
 "fb_own_admech_5": {
  "key": "fb_own_admech_5",
  "name": "Hunter",
  "short": "Hunter",
  "type": "Escort",
  "faction": "admech",
  "points": 35,
  "speed": 35,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 109,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "speed": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Weapons battery",
    "fi": "Weapons battery",
    "type": "battery",
    "loc": "hull",
    "arc": "LFR",
    "aw": 1,
    "range": 30,
    "fp": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "fb_own_admech",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hunter",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Hunter Class Destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_admech_6": {
  "key": "fb_own_admech_6",
  "name": "Gladius",
  "short": "Gladius",
  "type": "Escort",
  "faction": "admech",
  "points": 40,
  "speed": 30,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 108,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Weapons battery",
    "fi": "Weapons battery",
    "type": "battery",
    "loc": "hull",
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "fb_own_admech",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Gladius",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Gladius Class Frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_fb_own_admech": {
  "roster": true,
  "key": "__fleet_fb_own_admech",
  "name": "Adeptus Mechanicus (builder)",
  "faction": "admech",
  "points": 1180,
  "ships": [
   "fb_own_admech_0",
   "fb_own_admech_1",
   "fb_own_admech_2",
   "fb_own_admech_3",
   "fb_own_admech_4",
   "fb_own_admech_5",
   "fb_own_admech_5",
   "fb_own_admech_5",
   "fb_own_admech_5",
   "fb_own_admech_5",
   "fb_own_admech_6",
   "fb_own_admech_6",
   "fb_own_admech_6"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    3,
    4
   ],
   [
    5,
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ],
   [
    3,
    4
   ],
   [
    5,
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Port launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Starboard launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Port launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Starboard launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[moottori] DICTATOR CLASS CRUISER (komentaja Archmagos Explorator (Ld 8)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_chaos_0": {
  "key": "fb_own_chaos_0",
  "name": "Despoiler",
  "short": "Despoiler",
  "type": "Battleship",
  "faction": "chaos",
  "points": 520,
  "speed": 20,
  "turn": 45,
  "shields": 4,
  "hits": 12,
  "turrets": 4,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 266,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 4,
    "craft": [
     "swiftdeath",
     "doomfire",
     "dreadclaw"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 4,
    "craft": [
     "swiftdeath",
     "doomfire",
     "dreadclaw"
    ]
   },
   {
    "id": "w2",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "fp": 6
   },
   {
    "id": "w3",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "fp": 6
   },
   {
    "id": "w4",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 60,
    "str": 3
   },
   {
    "id": "w5",
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 5,
    "range": 30,
    "str": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "special": "• May not use Come to New Heading special orders.",
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_chaos",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Despoiler",
   "list": "Chaos — Khorne",
   "section": "Battleships",
   "row": "Despoiler class battleship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "fb_own_chaos_1": {
  "key": "fb_own_chaos_1",
  "name": "Hecate",
  "short": "Hecate",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 230,
  "speed": 25,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 273,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 2,
    "craft": [
     "swiftdeath",
     "doomfire",
     "dreadclaw"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 2,
    "craft": [
     "swiftdeath",
     "doomfire",
     "dreadclaw"
    ]
   },
   {
    "id": "w2",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 45,
    "fp": 4
   },
   {
    "id": "w3",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 45,
    "fp": 4
   },
   {
    "id": "w4",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 60,
    "str": 2
   },
   {
    "id": "w5",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 5,
    "range": 45,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "fb_own_chaos",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Hecate",
   "list": "Chaos — Khorne",
   "section": "Heavy Cruisers",
   "row": "Hecate class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_chaos_2": {
  "key": "fb_own_chaos_2",
  "name": "Carnage",
  "short": "Carnage",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 180,
  "speed": 25,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 277,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w2",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "fp": 4
   },
   {
    "id": "w3",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "fp": 4
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 60,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "fb_own_chaos",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Carnage",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_chaos_3": {
  "key": "fb_own_chaos_3",
  "name": "Murder",
  "short": "Murder",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 170,
  "speed": 25,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 279,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "fp": 10
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "fp": 10
   },
   {
    "id": "w2",
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 60,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "fb_own_chaos",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Murder",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_chaos_4": {
  "key": "fb_own_chaos_4",
  "name": "Idolator",
  "short": "Idolator",
  "type": "Escort",
  "faction": "chaos",
  "points": 45,
  "speed": 30,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 281,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Weapons battery",
    "fi": "Weapons battery",
    "type": "battery",
    "loc": "hull",
    "arc": "LFR",
    "aw": 0,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Does not suffer a column shift for firing over 30 cm.",
  "build": {
   "fleet": "fb_own_chaos",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Idolator",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_fb_own_chaos": {
  "roster": true,
  "key": "__fleet_fb_own_chaos",
  "name": "Chaos World Eaters (builder)",
  "faction": "chaos",
  "points": 1190,
  "ships": [
   "fb_own_chaos_0",
   "fb_own_chaos_1",
   "fb_own_chaos_2",
   "fb_own_chaos_3",
   "fb_own_chaos_4",
   "fb_own_chaos_4"
  ],
  "squads": [
   [
    4,
    5
   ]
  ],
  "squadrons": [
   [
    4,
    5
   ]
  ],
  "rerolls": 1,
  "note": "Chosen Terminators (+10) pois: builder vaatii CSM-miehistön (Fleets s. 244), R7 6.2.",
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_spacemarines_0": {
  "key": "fb_own_spacemarines_0",
  "name": "First Covenant (Venerable Battle Barge)",
  "short": "First Covenant (Venerable Battle Barge)",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 395,
  "speed": 25,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 272,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 2,
    "craft": [
     "thunderhawk"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 2,
    "craft": [
     "thunderhawk"
    ]
   },
   {
    "id": "w2",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_spacemarines",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "First Covenant (Venerable Battle Barge)",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Venerable battle barge",
   "hulls": 1,
   "note": null,
   "options": [
    "Venerable refit: may replace the prow weapon with strength-6 torpedo tubes (speed 30 cm) for no change in cost (Fleets p"
   ],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "fb_own_spacemarines_1": {
  "key": "fb_own_spacemarines_1",
  "name": "Strike Cruiser · carrier",
  "short": "Strike Cruiser · carrier",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 160,
  "speed": 25,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 105,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 2,
    "craft": [
     "thunderhawk"
    ]
   },
   {
    "id": "w3",
    "name": "Prow bombardment cannon",
    "fi": "Prow bombardment cannon",
    "type": "bombardment",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "fb_own_spacemarines",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Strike Cruiser · carrier",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May take an additional shield for +15 points."
   ],
   "upgrades": []
  }
 },
 "fb_own_spacemarines_2": {
  "key": "fb_own_spacemarines_2",
  "name": "Strike Cruiser · carrier",
  "short": "Strike Cruiser · carrier",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 160,
  "speed": 25,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 105,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 2,
    "craft": [
     "thunderhawk"
    ]
   },
   {
    "id": "w3",
    "name": "Prow bombardment cannon",
    "fi": "Prow bombardment cannon",
    "type": "bombardment",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "fb_own_spacemarines",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Strike Cruiser · carrier",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May take an additional shield for +15 points."
   ],
   "upgrades": []
  }
 },
 "fb_own_spacemarines_3": {
  "key": "fb_own_spacemarines_3",
  "name": "Strike Cruiser · carrier",
  "short": "Strike Cruiser · carrier",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 160,
  "speed": 25,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 105,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 2,
    "craft": [
     "thunderhawk"
    ]
   },
   {
    "id": "w3",
    "name": "Prow bombardment cannon",
    "fi": "Prow bombardment cannon",
    "type": "bombardment",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "fb_own_spacemarines",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Strike Cruiser · carrier",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May take an additional shield for +15 points."
   ],
   "upgrades": []
  }
 },
 "fb_own_spacemarines_4": {
  "key": "fb_own_spacemarines_4",
  "name": "Strike Cruiser · torpedo",
  "short": "Strike Cruiser · torpedo",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 160,
  "speed": 25,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 105,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow torpedo tubes",
    "fi": "Prow torpedo tubes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   },
   {
    "id": "w3",
    "name": "Prow bombardment cannon",
    "fi": "Prow bombardment cannon",
    "type": "bombardment",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "fb_own_spacemarines",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Strike Cruiser · torpedo",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for strength-6, speed: 30 cm torpedo tubes, which may fire normal or boarding torpedoes.",
    "May take an additional shield for +15 points."
   ],
   "upgrades": []
  }
 },
 "fb_own_spacemarines_5": {
  "key": "fb_own_spacemarines_5",
  "name": "Strike Cruiser · torpedo",
  "short": "Strike Cruiser · torpedo",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 160,
  "speed": 25,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 105,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow torpedo tubes",
    "fi": "Prow torpedo tubes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   },
   {
    "id": "w3",
    "name": "Prow bombardment cannon",
    "fi": "Prow bombardment cannon",
    "type": "bombardment",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "fb_own_spacemarines",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Strike Cruiser · torpedo",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for strength-6, speed: 30 cm torpedo tubes, which may fire normal or boarding torpedoes.",
    "May take an additional shield for +15 points."
   ],
   "upgrades": []
  }
 },
 "__fleet_fb_own_spacemarines": {
  "roster": true,
  "key": "__fleet_fb_own_spacemarines",
  "name": "Space Marines Crusade (builder)",
  "faction": "spacemarines",
  "points": 1195,
  "ships": [
   "fb_own_spacemarines_0",
   "fb_own_spacemarines_1",
   "fb_own_spacemarines_2",
   "fb_own_spacemarines_3",
   "fb_own_spacemarines_4",
   "fb_own_spacemarines_5"
  ],
  "squads": [
   [
    0,
    4,
    5
   ],
   [
    1,
    2,
    3
   ]
  ],
  "squadrons": [
   [
    0,
    4,
    5
   ],
   [
    1,
    2,
    3
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_necrons_0": {
  "key": "fb_own_necrons_0",
  "name": "Cairn + Sepulchre",
  "short": "Cairn + Sepulchre",
  "type": "Battleship",
  "faction": "necron",
  "points": 550,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 12,
  "turrets": 4,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 405,
   "fleet": "NECRON",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Lightning arc",
    "fi": "Lightning arc",
    "type": "battery",
    "loc": "hull",
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 20,
    "lightningArc": true
   },
   {
    "id": "w1",
    "name": "Gauss particle whip",
    "fi": "Gauss particle whip",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "str": 6,
    "particleWhip": true
   },
   {
    "id": "w2",
    "name": "Portal",
    "fi": "Portal",
    "type": "portal",
    "loc": "hull",
    "arc": "ALL",
    "aw": 3,
    "range": 10,
    "portals": 3
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 4
  },
  "starPulse": 20,
  "ldFixed": 10,
  "sepulchre": 20,
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 1,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "fb_own_necrons",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Cairn + Sepulchre",
   "list": "Necrons — Harvest Fleet",
   "section": "Tombships",
   "row": "Cairn class tombship",
   "hulls": 1,
   "note": null,
   "options": [
    "A single tombship may be upgraded to carry a Sepulchre for +50 points. There is no requirement for a Necron fleet to inc"
   ],
   "upgrades": []
  }
 },
 "fb_own_necrons_1": {
  "key": "fb_own_necrons_1",
  "name": "Scythe",
  "short": "Scythe",
  "type": "Cruiser",
  "faction": "necron",
  "points": 275,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 8,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 406,
   "fleet": "NECRON",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lightning arc",
    "fi": "Lightning arc",
    "type": "battery",
    "loc": "hull",
    "arc": "LR",
    "aw": 0,
    "range": 30,
    "fp": 8,
    "lightningArc": true
   },
   {
    "id": "w1",
    "name": "Gauss particle whip",
    "fi": "Gauss particle whip",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "str": 4,
    "particleWhip": true
   },
   {
    "id": "w2",
    "name": "Portal",
    "fi": "Portal",
    "type": "portal",
    "loc": "hull",
    "arc": "LFR",
    "aw": 3,
    "range": 10,
    "portals": 2
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "starPulse": 20,
  "build": {
   "fleet": "fb_own_necrons",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Scythe",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_necrons_2": {
  "key": "fb_own_necrons_2",
  "name": "Scythe",
  "short": "Scythe",
  "type": "Cruiser",
  "faction": "necron",
  "points": 275,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 8,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 406,
   "fleet": "NECRON",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lightning arc",
    "fi": "Lightning arc",
    "type": "battery",
    "loc": "hull",
    "arc": "LR",
    "aw": 0,
    "range": 30,
    "fp": 8,
    "lightningArc": true
   },
   {
    "id": "w1",
    "name": "Gauss particle whip",
    "fi": "Gauss particle whip",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "str": 4,
    "particleWhip": true
   },
   {
    "id": "w2",
    "name": "Portal",
    "fi": "Portal",
    "type": "portal",
    "loc": "hull",
    "arc": "LFR",
    "aw": 3,
    "range": 10,
    "portals": 2
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "starPulse": 20,
  "build": {
   "fleet": "fb_own_necrons",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Scythe",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_necrons_3": {
  "key": "fb_own_necrons_3",
  "name": "Jackal",
  "short": "Jackal",
  "type": "Escort",
  "faction": "necron",
  "points": 50,
  "speed": 40,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 408,
   "fleet": "NECRON",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lightning arc",
    "fi": "Lightning arc",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 4,
    "lightningArc": true
   },
   {
    "id": "w1",
    "name": "Portal",
    "fi": "Portal",
    "type": "portal",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 10,
    "portals": 1
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "fb_own_necrons",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Jackal",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_fb_own_necrons": {
  "roster": true,
  "key": "__fleet_fb_own_necrons",
  "name": "Necrons Harvest Fleet (builder)",
  "faction": "necron",
  "points": 1200,
  "ships": [
   "fb_own_necrons_0",
   "fb_own_necrons_1",
   "fb_own_necrons_2",
   "fb_own_necrons_3",
   "fb_own_necrons_3"
  ],
  "squads": [
   [
    3,
    4
   ]
  ],
  "squadrons": [
   [
    3,
    4
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [
   "[ase] CAIRN CLASS TOMBSHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[moottori] CAIRN CLASS TOMBSHIP: Sepulchren Ld-testihyökkäys (kohteen Ld −1 ja käskylukko, s. 400) puuttuu moottorista (R2 5.2 #9)",
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_bastion_0": {
  "key": "fb_own_bastion_0",
  "name": "Exorcist",
  "short": "Exorcist",
  "type": "Grand Cruiser",
  "faction": "imperial",
  "points": 330,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 10,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 59,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "fp": 8
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "fp": 8
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 2,
    "craft": [
     "fury",
     "starhawk",
     "shark"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 2,
    "craft": [
     "fury",
     "starhawk",
     "shark"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ignoresProwCrit": true,
  "special": "• The Exorcist class grand cruiser completely ignores prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally.",
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_bastion",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Exorcist",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Exorcist class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "fb_own_bastion_1": {
  "key": "fb_own_bastion_1",
  "name": "Exorcist",
  "short": "Exorcist",
  "type": "Grand Cruiser",
  "faction": "imperial",
  "points": 230,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 10,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 59,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "fp": 8
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "fp": 8
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 2,
    "craft": [
     "fury",
     "starhawk",
     "shark"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 2,
    "craft": [
     "fury",
     "starhawk",
     "shark"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ignoresProwCrit": true,
  "special": "• The Exorcist class grand cruiser completely ignores prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally.",
  "build": {
   "fleet": "fb_own_bastion",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Exorcist",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Exorcist class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_bastion_2": {
  "key": "fb_own_bastion_2",
  "name": "Endeavour",
  "short": "Endeavour",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 72,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fp": 6
   },
   {
    "id": "w2",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w3",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Endeavour light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_bastion",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Endeavour",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_bastion_3": {
  "key": "fb_own_bastion_3",
  "name": "Endeavour",
  "short": "Endeavour",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 72,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port weapons battery",
    "fi": "Port weapons battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "fp": 6
   },
   {
    "id": "w2",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w3",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Endeavour light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_bastion",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Endeavour",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_bastion_4": {
  "key": "fb_own_bastion_4",
  "name": "Defiant",
  "short": "Defiant",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 120,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 76,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w2",
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Defiant light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_bastion",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Defiant",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Defiant Class Light Cruiser*",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_bastion_5": {
  "key": "fb_own_bastion_5",
  "name": "Defiant",
  "short": "Defiant",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 120,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 76,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 0,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w1",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 1,
    "bays": 1,
    "craft": [
     "fury",
     "starhawk"
    ]
   },
   {
    "id": "w2",
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "special": "• Defiant light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship.",
  "build": {
   "fleet": "fb_own_bastion",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Defiant",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Defiant Class Light Cruiser*",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_bastion_6": {
  "key": "fb_own_bastion_6",
  "name": "Cobra",
  "short": "Cobra",
  "type": "Escort",
  "faction": "imperial",
  "points": 30,
  "speed": 30,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 84,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "speed": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Weapons battery",
    "fi": "Weapons battery",
    "type": "battery",
    "loc": "hull",
    "arc": "LFR",
    "aw": 1,
    "range": 30,
    "fp": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "fb_own_bastion",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Cobra",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_fb_own_bastion": {
  "roster": true,
  "key": "__fleet_fb_own_bastion",
  "name": "IN Bastion Fleet (builder)",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "fb_own_bastion_0",
   "fb_own_bastion_1",
   "fb_own_bastion_2",
   "fb_own_bastion_3",
   "fb_own_bastion_4",
   "fb_own_bastion_5",
   "fb_own_bastion_6",
   "fb_own_bastion_6",
   "fb_own_bastion_6",
   "fb_own_bastion_6",
   "fb_own_bastion_6",
   "fb_own_bastion_6"
  ],
  "squads": [
   [
    6,
    7,
    8,
    9,
    10,
    11
   ]
  ],
  "squadrons": [
   [
    6,
    7,
    8,
    9,
    10,
    11
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Port launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Starboard launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Port launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Starboard launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk"
  ],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_darkeldar_0": {
  "key": "fb_own_darkeldar_0",
  "name": "Torture carrier",
  "short": "Torture carrier",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 420,
  "speed": 35,
  "turn": 90,
  "shields": 0,
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 352,
   "fleet": "DARK ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 12
   },
   {
    "id": "w1",
    "name": "Launch bays",
    "fi": "Launch bays",
    "type": "bay",
    "loc": "hull",
    "aw": 1,
    "bays": 4,
    "craft": [
     "raptor",
     "razorwing",
     "slavebringer"
    ]
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "mimic": true,
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_darkeldar",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Torture carrier",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — launch bays",
    "May add Mimic engines for +20 pts"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "fb_own_darkeldar_1": {
  "key": "fb_own_darkeldar_1",
  "name": "Torture carrier",
  "short": "Torture carrier",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 270,
  "speed": 35,
  "turn": 90,
  "shields": 0,
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 352,
   "fleet": "DARK ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 12
   },
   {
    "id": "w1",
    "name": "Launch bays",
    "fi": "Launch bays",
    "type": "bay",
    "loc": "hull",
    "aw": 1,
    "bays": 4,
    "craft": [
     "raptor",
     "razorwing",
     "slavebringer"
    ]
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "mimic": true,
  "build": {
   "fleet": "fb_own_darkeldar",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Torture carrier",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — launch bays",
    "May add Mimic engines for +20 pts"
   ],
   "upgrades": []
  }
 },
 "fb_own_darkeldar_2": {
  "key": "fb_own_darkeldar_2",
  "name": "Corsair WB",
  "short": "Corsair WB",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 55,
  "speed": 40,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 353,
   "fleet": "DARK ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "mimic": true,
  "build": {
   "fleet": "fb_own_darkeldar",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Corsair WB",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 5,
   "note": null,
   "options": [
    "Additional armament — weapons battery",
    "May add Mimic engines for +5 pts"
   ],
   "upgrades": []
  }
 },
 "fb_own_darkeldar_3": {
  "key": "fb_own_darkeldar_3",
  "name": "Corsair Impaler",
  "short": "Corsair Impaler",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 55,
  "speed": 40,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 353,
   "fleet": "DARK ELDAR",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Impaler assault module",
    "fi": "Impaler assault module",
    "loc": "prow",
    "type": "impaler",
    "speed": 30,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "mimic": true,
  "build": {
   "fleet": "fb_own_darkeldar",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Corsair Impaler",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 4,
   "note": null,
   "options": [
    "Additional armament — Impaler module",
    "May add Mimic engines for +5 pts"
   ],
   "upgrades": []
  }
 },
 "__fleet_fb_own_darkeldar": {
  "roster": true,
  "key": "__fleet_fb_own_darkeldar",
  "name": "Dark Eldar Pirates (builder)",
  "faction": "darkeldar",
  "points": 1185,
  "ships": [
   "fb_own_darkeldar_0",
   "fb_own_darkeldar_1",
   "fb_own_darkeldar_2",
   "fb_own_darkeldar_2",
   "fb_own_darkeldar_2",
   "fb_own_darkeldar_2",
   "fb_own_darkeldar_2",
   "fb_own_darkeldar_3",
   "fb_own_darkeldar_3",
   "fb_own_darkeldar_3",
   "fb_own_darkeldar_3"
  ],
  "squads": [
   [
    2,
    3,
    4,
    5,
    6
   ],
   [
    7,
    8,
    9,
    10
   ]
  ],
  "squadrons": [
   [
    2,
    3,
    4,
    5,
    6
   ],
   [
    7,
    8,
    9,
    10
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 },
 "fb_own_tau_0": {
  "key": "fb_own_tau_0",
  "name": "Custodian",
  "short": "Custodian",
  "type": "Battleship",
  "faction": "tau",
  "points": 450,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 10,
  "turrets": 4,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 468,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 0,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 1,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 45,
    "str": 1
   },
   {
    "id": "w3",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 3,
    "range": 45,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 5,
    "bays": 3,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w5",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 6,
    "bays": 3,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w6",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 8,
    "arc": "F",
    "aw": 7
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "tracking": 20,
  "noCnh": true,
  "deflectorFront": true,
  "special": "• The gravitic hooks of Custodian battleships are enclosed in a single shrouded, hangar- type enclosure specifically designed for Kir’la (Warden) gunships and are unsuitable for the transport of or to count for other escort types. • Custodian battleships cannot undergo Come To New Heading special orders. • Custodian battleships are equipped with a deflector that raises its prow armour to 6+. This is disabled whenever the vessel suffers a prow critical hit (repairable normally). • The Custodian has an integrated Tracking System coupled to an extremely sophisticated sensor suite. It has a range of 20 cm (instead of 10 cm).",
  "ignoreBlastLd": true,
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "fb_own_tau",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Custodian",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Custodian class starship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Improved Logic Engines"
   ],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "fb_own_tau_1": {
  "key": "fb_own_tau_1",
  "name": "Explorer A",
  "short": "Explorer A",
  "type": "Battleship",
  "faction": "tau",
  "points": 230,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 12,
  "turrets": 5,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 4
  },
  "source": {
   "page": 458,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 0,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 1,
    "bays": 4,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w2",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 2,
    "bays": 4,
    "craft": [
     "barracuda",
     "manta"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "special": "• To equip a Gal’leath class vessel with a gravitic launcher requires the replacement of one segment of launch bays with additional stowage for the drone guided missiles, reducing the vessel’s launch capacity.",
  "build": {
   "fleet": "fb_own_tau",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Explorer A",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_tau_2": {
  "key": "fb_own_tau_2",
  "name": "Explorer B",
  "short": "Explorer B",
  "type": "Battleship",
  "faction": "tau",
  "points": 230,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 12,
  "turrets": 5,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 4
  },
  "source": {
   "page": 458,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 0,
    "range": 45,
    "fp": 6
   },
   {
    "id": "w1",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 1,
    "bays": 4,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w2",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 2,
    "bays": 4,
    "craft": [
     "barracuda",
     "manta"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "special": "• To equip a Gal’leath class vessel with a gravitic launcher requires the replacement of one segment of launch bays with additional stowage for the drone guided missiles, reducing the vessel’s launch capacity.",
  "build": {
   "fleet": "fb_own_tau",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Explorer B",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_tau_3": {
  "key": "fb_own_tau_3",
  "name": "Warden",
  "short": "Warden",
  "type": "Escort",
  "faction": "tau",
  "points": 30,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 475,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Prow ion cannon",
    "fi": "Prow ion cannon",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 1,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Any Tau fleet may bring Wardens to battle on gravitic hooks instead of Orcas. • Any ship equipped with Wardens can only be equipped with Wardens and may not have other hook-transported escorts. • These then form an independent squadron in all respects (including separate leadership), as they are Kor’or’vesh vessels and not necessarily related to the parent vessel transporting them. They may squadron with Castellan escorts in the fleet if present (max. six per squadron) but not with any other escort types.",
  "build": {
   "fleet": "fb_own_tau",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Warden",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Warden class gunship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "fb_own_tau_4": {
  "key": "fb_own_tau_4",
  "name": "Orca (Explorer A)",
  "short": "Orca (Explorer A)",
  "type": "Escort",
  "faction": "tau",
  "points": 25,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 466,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Prow ion cannon",
    "fi": "Prow ion cannon",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "special": "• You may not have more Orcas than the gravitic hook capacity of the fleet. Each Orca costs 25 points as much of their cost is included in the value of the parent ship. • Orcas are transported to battle on gravitic hooks. However, this has no effect in game terms – Orcas do not start a game attached to their parent ship, and can never be docked during a game. Likewise, the number of gravitic hooks is unimportant when calculating victory points (your opponent does not get VPs for surviving orcas just because there aren’t enough gravitic hooks to notionally transport them to safety).",
  "build": {
   "fleet": "fb_own_tau",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Orca (Explorer A)",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  },
  "ldParentKey": "fb_own_tau_1"
 },
 "fb_own_tau_5": {
  "key": "fb_own_tau_5",
  "name": "Orca (Explorer B)",
  "short": "Orca (Explorer B)",
  "type": "Escort",
  "faction": "tau",
  "points": 25,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 466,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Prow ion cannon",
    "fi": "Prow ion cannon",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "special": "• You may not have more Orcas than the gravitic hook capacity of the fleet. Each Orca costs 25 points as much of their cost is included in the value of the parent ship. • Orcas are transported to battle on gravitic hooks. However, this has no effect in game terms – Orcas do not start a game attached to their parent ship, and can never be docked during a game. Likewise, the number of gravitic hooks is unimportant when calculating victory points (your opponent does not get VPs for surviving orcas just because there aren’t enough gravitic hooks to notionally transport them to safety).",
  "build": {
   "fleet": "fb_own_tau",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Orca (Explorer B)",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  },
  "ldParentKey": "fb_own_tau_2"
 },
 "fb_own_tau_6": {
  "key": "fb_own_tau_6",
  "name": "Messenger",
  "short": "Messenger",
  "type": "Escort",
  "faction": "tau",
  "points": 50,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 465,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "tracking": 10,
  "special": "• The Messenger is an exception to normal Escort rules as it is not always deployed in squadrons, and can function independently. • The Skether’qan is equipped with a Tracking System.",
  "build": {
   "fleet": "fb_own_tau",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/own_lists.builds.js",
   "label": "Messenger",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Messenger class starship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_fb_own_tau": {
  "roster": true,
  "key": "__fleet_fb_own_tau",
  "name": "Tau Commerce Protection (builder)",
  "faction": "tau",
  "points": 1200,
  "ships": [
   "fb_own_tau_0",
   "fb_own_tau_1",
   "fb_own_tau_2",
   "fb_own_tau_3",
   "fb_own_tau_3",
   "fb_own_tau_3",
   "fb_own_tau_4",
   "fb_own_tau_4",
   "fb_own_tau_4",
   "fb_own_tau_5",
   "fb_own_tau_5",
   "fb_own_tau_5",
   "fb_own_tau_6"
  ],
  "squads": [
   [
    3,
    4,
    5
   ],
   [
    6,
    7,
    8
   ],
   [
    9,
    10,
    11
   ],
   [
    12
   ]
  ],
  "squadrons": [
   [
    3,
    4,
    5
   ],
   [
    6,
    7,
    8
   ],
   [
    9,
    10,
    11
   ],
   [
    12
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/own_lists.js"
  }
 }
};
  var dst = root.BFG_BUILDS || (root.BFG_BUILDS = {});
  var G = root.BFG && root.BFG.PROFILES && root.BFG.ROSTERS ? root.BFG : null;
  Object.keys(B).forEach(function (k) {
    var p = B[k], prev = dst[k] || (G && (p.roster ? G.ROSTERS[k.replace(/^__fleet_/, '')] : G.PROFILES[k]));
    if (prev && !(prev.build && prev.build.file === FILE) && !(prev.source && prev.source.file === FILE)) {
      throw new Error('builds-avain ' + k + ' on jo ladattu toisesta tiedostosta (' + FILE + ')');
    }
    if (p.roster) p.source.file = FILE;
    dst[k] = p;
    if (!G) return;
    if (p.roster) { G.ROSTERS[k.replace(/^__fleet_/, '')] = p; return; }
    G.PROFILES[k] = p;
    if (G.FLEET_CATALOG) {
      var cat = G.FLEET_CATALOG[p.faction] || (G.FLEET_CATALOG[p.faction] = []);
      if (cat.indexOf(k) < 0) cat.unshift(k);
    }
  });
})(typeof window !== 'undefined' ? window : globalThis);
