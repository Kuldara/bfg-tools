/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Tuottaja: rl/tee_orkit_paras.js (lähde: tutkimus/orkit, viides ajo 21.10.2026)
   Laivastoja 2:
   O1200_0128 (1195 p, paras 1200 p (78 %)): ROK, ORK HULK, ROK, ROK, ROK, ROK, ROK
   BASE_w_1200 (1195 p, SM-varma 1200 p (73 %)): BRUTE RAM SHIP, BRUTE RAM SHIP, BRUTE RAM SHIP, ROK, ORK HULK, ROK, ROK, ROK, ROK
   Lataus: BFG_EXTRA_BUILDS (erotin path.delimiter, Windowsissa ;), ks. rl/LUEMINUT.md. */
(function (root) {
  'use strict';
  var FILE = "rl/configs/orkit_paras.builds.js";
  var B = {
 "O1200_0128_0": {
  "key": "O1200_0128_0",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "O1200_0128",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "O1200_0128_1": {
  "key": "O1200_0128_1",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 715,
  "speed": 10,
  "turn": 45,
  "moveMode": "hulk",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "noAaf": true,
  "noSpeedLoss": true,
  "noCripple": true,
  "ldFixed": 6,
  "critMode": "orkHulk",
  "catastrophicMode": "spaceHulk",
  "noWarlordBoardingDouble": true,
  "upgradeOneSystem": true,
  "shields": 3,
  "hits": 40,
  "turrets": 6,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 389,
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
     "n": 2,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w1",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "speed": 30,
    "strDice": {
     "n": 2,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w2",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 15,
    "fp": 8
   },
   {
    "id": "w3",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "ALL",
    "aw": 3,
    "range": 60,
    "str": 4
   },
   {
    "id": "w4",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 4,
    "baysDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    },
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w5",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 5,
    "baysDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    },
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w6",
    "name": "Port gunz battery",
    "fi": "Port gunz battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 6,
    "range": 45,
    "fpDice": {
     "n": 2,
     "d": 6,
     "plus": 2
    }
   },
   {
    "id": "w7",
    "name": "Starboard gunz battery",
    "fi": "Starboard gunz battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 7,
    "range": 45,
    "fpDice": {
     "n": 2,
     "d": 6,
     "plus": 2
    }
   },
   {
    "id": "w8",
    "name": "Port torpedoes",
    "fi": "Port torpedoes",
    "type": "torpedo",
    "loc": "port",
    "arc": "L",
    "aw": 8,
    "speed": 30,
    "strDice": {
     "n": 2,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w9",
    "name": "Starboard torpedoes",
    "fi": "Starboard torpedoes",
    "type": "torpedo",
    "loc": "starboard",
    "arc": "R",
    "aw": 9,
    "speed": 30,
    "strDice": {
     "n": 2,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w10",
    "name": "Aft gunz battery",
    "fi": "Aft gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "A",
    "aw": 10,
    "range": 45,
    "fpDice": {
     "n": 2,
     "d": 6,
     "plus": 6
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "maniacGunners": true,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "O1200_0128",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Ork hulk",
   "list": "Orks — Waaagh!",
   "section": "SPACE HULKS",
   "row": "Ork hulk",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "O1200_0128_2": {
  "key": "O1200_0128_2",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "O1200_0128",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "O1200_0128_3": {
  "key": "O1200_0128_3",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "O1200_0128",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "O1200_0128_4": {
  "key": "O1200_0128_4",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "O1200_0128",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "O1200_0128_5": {
  "key": "O1200_0128_5",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "O1200_0128",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "O1200_0128_6": {
  "key": "O1200_0128_6",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "O1200_0128",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_O1200_0128": {
  "roster": true,
  "key": "__fleet_O1200_0128",
  "name": "Orks — Waaagh! · O1200_0128",
  "faction": "ork",
  "points": 1195,
  "ships": [
   "O1200_0128_0",
   "O1200_0128_1",
   "O1200_0128_2",
   "O1200_0128_3",
   "O1200_0128_4",
   "O1200_0128_5",
   "O1200_0128_6"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 3,
  "note": "paras 1200 p (78 %)",
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "773413858207",
   "defs": "tutkimus/orkit/g1200/defs.json",
   "from": "tutkimus/orkit/g1200/candidates.builds.js"
  }
 },
 "BASE_w_1200_0": {
  "key": "BASE_w_1200_0",
  "name": "BRUTE RAM SHIP",
  "short": "BRUTE RAM SHIP",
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
  "build": {
   "fleet": "BASE_w_1200",
   "unit": 0,
   "intent": 2,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Brute ramship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Brute ramship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "BASE_w_1200_1": {
  "key": "BASE_w_1200_1",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 120,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "BASE_w_1200",
   "unit": 1,
   "intent": 3,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "BASE_w_1200_2": {
  "key": "BASE_w_1200_2",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 680,
  "speed": 10,
  "turn": 45,
  "moveMode": "hulk",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "noAaf": true,
  "noSpeedLoss": true,
  "noCripple": true,
  "ldFixed": 6,
  "critMode": "orkHulk",
  "catastrophicMode": "spaceHulk",
  "noWarlordBoardingDouble": true,
  "upgradeOneSystem": true,
  "shields": 3,
  "hits": 40,
  "turrets": 6,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 389,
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
     "n": 2,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w1",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "speed": 30,
    "strDice": {
     "n": 2,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w2",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 15,
    "fp": 8
   },
   {
    "id": "w3",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "ALL",
    "aw": 3,
    "range": 60,
    "str": 4
   },
   {
    "id": "w4",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 4,
    "baysDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    },
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w5",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 5,
    "baysDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    },
    "craft": [
     "fightabomma",
     "assault"
    ]
   },
   {
    "id": "w6",
    "name": "Port gunz battery",
    "fi": "Port gunz battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 6,
    "range": 45,
    "fpDice": {
     "n": 2,
     "d": 6,
     "plus": 2
    }
   },
   {
    "id": "w7",
    "name": "Starboard gunz battery",
    "fi": "Starboard gunz battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 7,
    "range": 45,
    "fpDice": {
     "n": 2,
     "d": 6,
     "plus": 2
    }
   },
   {
    "id": "w8",
    "name": "Port torpedoes",
    "fi": "Port torpedoes",
    "type": "torpedo",
    "loc": "port",
    "arc": "L",
    "aw": 8,
    "speed": 30,
    "strDice": {
     "n": 2,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w9",
    "name": "Starboard torpedoes",
    "fi": "Starboard torpedoes",
    "type": "torpedo",
    "loc": "starboard",
    "arc": "R",
    "aw": 9,
    "speed": 30,
    "strDice": {
     "n": 2,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w10",
    "name": "Aft gunz battery",
    "fi": "Aft gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "A",
    "aw": 10,
    "range": 45,
    "fpDice": {
     "n": 2,
     "d": 6,
     "plus": 6
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "BASE_w_1200",
   "unit": 2,
   "intent": 4,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Ork hulk",
   "list": "Orks — Waaagh!",
   "section": "SPACE HULKS",
   "row": "Ork hulk",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "BASE_w_1200_3": {
  "key": "BASE_w_1200_3",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "BASE_w_1200",
   "unit": 3,
   "intent": 5,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "BASE_w_1200_4": {
  "key": "BASE_w_1200_4",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "BASE_w_1200",
   "unit": 4,
   "intent": 6,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "BASE_w_1200_5": {
  "key": "BASE_w_1200_5",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "BASE_w_1200",
   "unit": 5,
   "intent": 7,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "BASE_w_1200_6": {
  "key": "BASE_w_1200_6",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 0,
  "moveMode": "rok",
  "fixedMove": 10,
  "noCnh": true,
  "noBr": true,
  "aafSlide": true,
  "noSpeedLoss": true,
  "critMode": "damage",
  "catastrophicMode": "blast4",
  "shields": 1,
  "hits": 8,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 392,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Heavy gunz battery",
    "fi": "Heavy gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Gunz battery",
    "fi": "Gunz battery",
    "type": "battery",
    "loc": "hull",
    "arc": "ALL",
    "aw": 1,
    "range": 45,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 6
    }
   },
   {
    "id": "w2",
    "name": "Torpedoes",
    "fi": "Torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "ALL",
    "aw": 2,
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
   "fleet": "BASE_w_1200",
   "unit": 6,
   "intent": 8,
   "file": "tutkimus/orkit/g1200/candidates.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_BASE_w_1200": {
  "roster": true,
  "key": "__fleet_BASE_w_1200",
  "name": "Orks — Waaagh! · O1200_0114",
  "faction": "ork",
  "points": 1195,
  "ships": [
   "BASE_w_1200_0",
   "BASE_w_1200_0",
   "BASE_w_1200_0",
   "BASE_w_1200_1",
   "BASE_w_1200_2",
   "BASE_w_1200_3",
   "BASE_w_1200_4",
   "BASE_w_1200_5",
   "BASE_w_1200_6"
  ],
  "squads": [
   [
    0,
    1,
    2
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ]
  ],
  "rerolls": 4,
  "note": "SM-varma 1200 p (73 %)",
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "773413858207",
   "defs": "tutkimus/orkit/g1200/defs.json",
   "from": "tutkimus/orkit/g1200/candidates.builds.js"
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
