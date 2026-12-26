/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Tuottaja: tools/import_fleet.js (määrittelyt: tutkimus/listat/arkkityypit.js)
   Fleet builder: Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)
   bfg_data.json sha1 410306843f92, domain.js sha1 14ae0ebf00bc, profiles.generated.js sha1 11dde4e3fae0
   Laivastoja 70: ark_in_kantama_60 (1195 p), ark_in_kantama_45 (1185 p), ark_in_kantama_30 (1195 p), ark_chaos_kantama_60 (1190 p), ark_chaos_kantama_45 (1185 p), ark_chaos_kantama_30 (1180 p), ark_in_hangaari_0 (1175 p), ark_in_hangaari_4 (1180 p), ark_in_hangaari_8 (1185 p), ark_in_hangaari_12 (1190 p), ark_in_hangaari_16 (1160 p), ark_in_hangaari_20 (1200 p), ark_chaos_hangaari_0 (1180 p), ark_chaos_hangaari_4 (1190 p), ark_chaos_hangaari_8 (1200 p), ark_chaos_hangaari_12 (1180 p), ark_chaos_hangaari_16 (1190 p), ark_chaos_hangaari_22 (1180 p), ark_tau_hangaari_0 (1180 p), ark_tau_hangaari_4 (1185 p), ark_tau_hangaari_8 (1190 p), ark_tau_hangaari_12 (1170 p), ark_tau_hangaari_16 (1200 p), ark_tau_hangaari_20 (1180 p), ark_tau_hangaari_34 (1160 p), ark_sm_hangaari_6 (1180 p), ark_sm_hangaari_8 (1180 p), ark_sm_hangaari_10 (1180 p), ark_sm_hangaari_14 (1180 p), ark_in_hp_isot (1165 p), ark_in_hp_max (1200 p), ark_chaos_hp_isot (1170 p), ark_chaos_hp_hulk (1200 p), ark_ork_hp_kk (1190 p), ark_ork_hp_hulk (1200 p), ark_ork_hp_rok (1200 p), ark_in_lahi_30 (1190 p), ark_ork_lahi_30 (1200 p), ark_in_escort_a_tykki (1185 p), ark_in_escort_a_torp (1180 p), ark_in_escort_b_tykki (1165 p), ark_in_escort_b_torp (1180 p), ark_in_escort_c (1180 p), ark_chaos_escort_a_tykki (1180 p), ark_chaos_escort_a_torp (1180 p), ark_chaos_escort_b_tykki (1180 p), ark_chaos_escort_b_torp (1160 p), ark_chaos_escort_c (1180 p), ark_eldar_escort_a_tykki (1170 p), ark_eldar_escort_a_torp (1165 p), ark_eldar_escort_b_tykki (1170 p), ark_eldar_escort_b_torp (1195 p), ark_eldar_escort_c (1175 p), ark_ork_escort_a_tykki (1180 p), ark_ork_escort_a_torp (1180 p), ark_ork_escort_b_tykki (1170 p), ark_ork_escort_b_torp (1200 p), ark_ork_escort_c (1195 p), ark_in_nova_1 (1195 p), ark_in_nova_2 (1180 p), ark_in_nova_3 (1200 p), ark_in_nova_4 (1185 p), ark_in_torpedo_max (1200 p), ark_in_torpedo_mid (1200 p), ark_in_torpedo_min (1180 p), ark_in_lanssi_lanssi (1160 p), ark_in_lanssi_seka (1160 p), ark_in_lanssi_patteri (1185 p), ark_chaos_lanssi_lanssi (1160 p), ark_chaos_lanssi_patteri (1180 p)
   Lataus: ks. tools/import_fleet.js alkukommentti (BFG_EXTRA_BUILDS / <script>). */
(function (root) {
  'use strict';
  var FILE = "tutkimus/listat/arkkityypit.builds.js";
  var B = {
 "ark_in_kantama_60_0": {
  "key": "ark_in_kantama_60_0",
  "name": "RETRIBUTION CLASS BATTLESHIP",
  "short": "RETRIBUTION",
  "type": "Battleship",
  "faction": "imperial",
  "points": 445,
  "speed": 20,
  "turn": 45,
  "shields": 4,
  "hits": 12,
  "turrets": 4,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 54,
   "fleet": "IMPERIAL NAVY",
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
    "range": 60,
    "fp": 12
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "fp": 12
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
    "str": 3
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
    "str": 9
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "special": "• The Retribution class battleship is heavy to manoeuvre and cannot use the Come to New Heading special order.",
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_kantama_60",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Retribution class battleship",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Retribution class battleship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_kantama_60_1": {
  "key": "ark_in_kantama_60_1",
  "name": "OVERLORD CLASS BATTLECRUISER",
  "short": "OVERLORD",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 66,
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
    "range": 60,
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
    "range": 60,
    "fp": 8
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
  "build": {
   "fleet": "ark_in_kantama_60",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Overlord class battlecruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Overlord class battlecruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_kantama_60_2": {
  "key": "ark_in_kantama_60_2",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 195,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
    "range": 45,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_60",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batteries with 45 cm range weapons batteries at a cost of +10 pts (like the Zealous "
   ],
   "upgrades": []
  }
 },
 "ark_in_kantama_60_3": {
  "key": "ark_in_kantama_60_3",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 195,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
    "range": 45,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_60",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batteries with 45 cm range weapons batteries at a cost of +10 pts (like the Zealous "
   ],
   "upgrades": []
  }
 },
 "ark_in_kantama_60_4": {
  "key": "ark_in_kantama_60_4",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_kantama_60",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_kantama_60": {
  "roster": true,
  "key": "__fleet_ark_in_kantama_60",
  "name": "IN · kantama 60 cm",
  "faction": "imperial",
  "points": 1195,
  "ships": [
   "ark_in_kantama_60_0",
   "ark_in_kantama_60_1",
   "ark_in_kantama_60_2",
   "ark_in_kantama_60_3",
   "ark_in_kantama_60_4",
   "ark_in_kantama_60_4",
   "ark_in_kantama_60_4",
   "ark_in_kantama_60_4"
  ],
  "squads": [
   [
    4,
    5,
    6,
    7
   ]
  ],
  "squadrons": [
   [
    4,
    5,
    6,
    7
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_kantama_45_0": {
  "key": "ark_in_kantama_45_0",
  "name": "ARMAGEDDON CLASS BATTLECRUISER",
  "short": "ARMAGEDDON",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 335,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 65,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
    "range": 45,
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
    "aw": 5,
    "range": 60,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_kantama_45",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Armageddon class battlecruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Armageddon class battlecruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_kantama_45_1": {
  "key": "ark_in_kantama_45_1",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 195,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
    "range": 45,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_45",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batteries with 45 cm range weapons batteries at a cost of +10 pts (like the Zealous "
   ],
   "upgrades": []
  }
 },
 "ark_in_kantama_45_2": {
  "key": "ark_in_kantama_45_2",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 195,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
    "range": 45,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_45",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batteries with 45 cm range weapons batteries at a cost of +10 pts (like the Zealous "
   ],
   "upgrades": []
  }
 },
 "ark_in_kantama_45_3": {
  "key": "ark_in_kantama_45_3",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 195,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
    "range": 45,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_45",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batteries with 45 cm range weapons batteries at a cost of +10 pts (like the Zealous "
   ],
   "upgrades": []
  }
 },
 "ark_in_kantama_45_4": {
  "key": "ark_in_kantama_45_4",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 195,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
    "range": 45,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_45",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batteries with 45 cm range weapons batteries at a cost of +10 pts (like the Zealous "
   ],
   "upgrades": []
  }
 },
 "ark_in_kantama_45_5": {
  "key": "ark_in_kantama_45_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_kantama_45",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_kantama_45": {
  "roster": true,
  "key": "__fleet_ark_in_kantama_45",
  "name": "IN · kantama 45 cm",
  "faction": "imperial",
  "points": 1185,
  "ships": [
   "ark_in_kantama_45_0",
   "ark_in_kantama_45_1",
   "ark_in_kantama_45_2",
   "ark_in_kantama_45_3",
   "ark_in_kantama_45_4",
   "ark_in_kantama_45_5",
   "ark_in_kantama_45_5"
  ],
  "squads": [
   [
    5,
    6
   ]
  ],
  "squadrons": [
   [
    5,
    6
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_kantama_30_0": {
  "key": "ark_in_kantama_30_0",
  "name": "AVENGER CLASS GRAND CRUISER",
  "short": "AVENGER",
  "type": "Grand Cruiser",
  "faction": "imperial",
  "points": 300,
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
   "page": 60,
   "fleet": "IMPERIAL NAVY",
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
    "range": 30,
    "fp": 16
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
    "fp": 16
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "special": "• The Avenger class grand cruiser completely ignore prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally.",
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_kantama_30",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Avenger class grand cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Avenger class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_kantama_30_1": {
  "key": "ark_in_kantama_30_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_30",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_kantama_30_2": {
  "key": "ark_in_kantama_30_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_30",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_kantama_30_3": {
  "key": "ark_in_kantama_30_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_30",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_kantama_30_4": {
  "key": "ark_in_kantama_30_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_kantama_30",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_kantama_30_5": {
  "key": "ark_in_kantama_30_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_kantama_30",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_kantama_30": {
  "roster": true,
  "key": "__fleet_ark_in_kantama_30",
  "name": "IN · kantama 30 cm",
  "faction": "imperial",
  "points": 1195,
  "ships": [
   "ark_in_kantama_30_0",
   "ark_in_kantama_30_1",
   "ark_in_kantama_30_2",
   "ark_in_kantama_30_3",
   "ark_in_kantama_30_4",
   "ark_in_kantama_30_5",
   "ark_in_kantama_30_5",
   "ark_in_kantama_30_5",
   "ark_in_kantama_30_5",
   "ark_in_kantama_30_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_kantama_60_0": {
  "key": "ark_chaos_kantama_60_0",
  "name": "DESOLATOR CLASS BATTLESHIP",
  "short": "DESOLATOR",
  "type": "Battleship",
  "faction": "chaos",
  "points": 400,
  "speed": 25,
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
   "page": 267,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 60,
    "str": 4
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "str": 4
   },
   {
    "id": "w2",
    "name": "Dorsal weapons battery",
    "fi": "Dorsal weapons battery",
    "type": "battery",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 60,
    "fp": 6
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
    "str": 9
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "special": "• May not use Come to New Heading special orders.",
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_kantama_60",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Desolator class battleship",
   "list": "Chaos — Incursion",
   "section": "Battleships",
   "row": "Desolator class battleship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_kantama_60_1": {
  "key": "ark_chaos_kantama_60_1",
  "name": "ACHERON CLASS HEAVY CRUISER",
  "short": "ACHERON",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 275,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 60,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "str": 2
   },
   {
    "id": "w2",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 45,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_kantama_60",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Acheron class heavy cruiser",
   "list": "Chaos — Incursion",
   "section": "Heavy Cruisers",
   "row": "Acheron class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_60_2": {
  "key": "ark_chaos_kantama_60_2",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_kantama_60",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_60_3": {
  "key": "ark_chaos_kantama_60_3",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_kantama_60",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_60_4": {
  "key": "ark_chaos_kantama_60_4",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_kantama_60",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_60_5": {
  "key": "ark_chaos_kantama_60_5",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_kantama_60",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_kantama_60": {
  "roster": true,
  "key": "__fleet_ark_chaos_kantama_60",
  "name": "Chaos · kantama 60 cm",
  "faction": "chaos",
  "points": 1190,
  "ships": [
   "ark_chaos_kantama_60_0",
   "ark_chaos_kantama_60_1",
   "ark_chaos_kantama_60_2",
   "ark_chaos_kantama_60_3",
   "ark_chaos_kantama_60_4",
   "ark_chaos_kantama_60_5",
   "ark_chaos_kantama_60_5"
  ],
  "squads": [
   [
    5,
    6
   ]
  ],
  "squadrons": [
   [
    5,
    6
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_kantama_45_0": {
  "key": "ark_chaos_kantama_45_0",
  "name": "REPULSIVE CLASS GRAND CRUISER",
  "short": "REPULSIVE",
  "type": "Grand Cruiser",
  "faction": "chaos",
  "points": 340,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 10,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 269,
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
    "fp": 14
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
    "fp": 14
   },
   {
    "id": "w2",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "str": 3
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
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_kantama_45",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Repulsive class grand cruiser",
   "list": "Chaos — Incursion",
   "section": "Grand Cruisers",
   "row": "Repulsive class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can be equipped with ancient targeting systems which increases the range of its dorsal lances to 45 cm at an additional "
   ],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_kantama_45_1": {
  "key": "ark_chaos_kantama_45_1",
  "name": "HADES CLASS HEAVY CRUISER",
  "short": "HADES",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 200,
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
   "page": 274,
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
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "range": 60,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_kantama_45",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Hades class heavy cruiser",
   "list": "Chaos — Incursion",
   "section": "Heavy Cruisers",
   "row": "Hades class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_45_2": {
  "key": "ark_chaos_kantama_45_2",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
   "fleet": "ark_chaos_kantama_45",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_45_3": {
  "key": "ark_chaos_kantama_45_3",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
   "fleet": "ark_chaos_kantama_45",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_45_4": {
  "key": "ark_chaos_kantama_45_4",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
   "fleet": "ark_chaos_kantama_45",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_45_5": {
  "key": "ark_chaos_kantama_45_5",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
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
   "fleet": "ark_chaos_kantama_45",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_kantama_45": {
  "roster": true,
  "key": "__fleet_ark_chaos_kantama_45",
  "name": "Chaos · kantama 45 cm",
  "faction": "chaos",
  "points": 1185,
  "ships": [
   "ark_chaos_kantama_45_0",
   "ark_chaos_kantama_45_1",
   "ark_chaos_kantama_45_2",
   "ark_chaos_kantama_45_3",
   "ark_chaos_kantama_45_4",
   "ark_chaos_kantama_45_5",
   "ark_chaos_kantama_45_5",
   "ark_chaos_kantama_45_5"
  ],
  "squads": [
   [
    5,
    6,
    7
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_kantama_30_0": {
  "key": "ark_chaos_kantama_30_0",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 265,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_kantama_30",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_kantama_30_1": {
  "key": "ark_chaos_kantama_30_1",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 165,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "build": {
   "fleet": "ark_chaos_kantama_30",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_30_2": {
  "key": "ark_chaos_kantama_30_2",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 165,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "build": {
   "fleet": "ark_chaos_kantama_30",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_30_3": {
  "key": "ark_chaos_kantama_30_3",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 165,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "build": {
   "fleet": "ark_chaos_kantama_30",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_30_4": {
  "key": "ark_chaos_kantama_30_4",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 165,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "build": {
   "fleet": "ark_chaos_kantama_30",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_30_5": {
  "key": "ark_chaos_kantama_30_5",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 165,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "build": {
   "fleet": "ark_chaos_kantama_30",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_kantama_30_6": {
  "key": "ark_chaos_kantama_30_6",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_kantama_30",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_kantama_30": {
  "roster": true,
  "key": "__fleet_ark_chaos_kantama_30",
  "name": "Chaos · kantama 30 cm",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_kantama_30_0",
   "ark_chaos_kantama_30_1",
   "ark_chaos_kantama_30_2",
   "ark_chaos_kantama_30_3",
   "ark_chaos_kantama_30_4",
   "ark_chaos_kantama_30_5",
   "ark_chaos_kantama_30_6",
   "ark_chaos_kantama_30_6",
   "ark_chaos_kantama_30_6"
  ],
  "squads": [
   [
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    6,
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hangaari_0_0": {
  "key": "ark_in_hangaari_0_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hangaari_0",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hangaari_0_1": {
  "key": "ark_in_hangaari_0_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_0",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_0_2": {
  "key": "ark_in_hangaari_0_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_0",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_0_3": {
  "key": "ark_in_hangaari_0_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_0",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_0_4": {
  "key": "ark_in_hangaari_0_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_0",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_0_5": {
  "key": "ark_in_hangaari_0_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_hangaari_0",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hangaari_0": {
  "roster": true,
  "key": "__fleet_ark_in_hangaari_0",
  "name": "IN · hangaarit 0",
  "faction": "imperial",
  "points": 1175,
  "ships": [
   "ark_in_hangaari_0_0",
   "ark_in_hangaari_0_1",
   "ark_in_hangaari_0_2",
   "ark_in_hangaari_0_3",
   "ark_in_hangaari_0_4",
   "ark_in_hangaari_0_5",
   "ark_in_hangaari_0_5",
   "ark_in_hangaari_0_5",
   "ark_in_hangaari_0_5",
   "ark_in_hangaari_0_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hangaari_4_0": {
  "key": "ark_in_hangaari_4_0",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 320,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hangaari_4",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hangaari_4_1": {
  "key": "ark_in_hangaari_4_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_4",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_4_2": {
  "key": "ark_in_hangaari_4_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_4",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_4_3": {
  "key": "ark_in_hangaari_4_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_4",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_4_4": {
  "key": "ark_in_hangaari_4_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_4",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_4_5": {
  "key": "ark_in_hangaari_4_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_hangaari_4",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hangaari_4": {
  "roster": true,
  "key": "__fleet_ark_in_hangaari_4",
  "name": "IN · hangaarit 4",
  "faction": "imperial",
  "points": 1180,
  "ships": [
   "ark_in_hangaari_4_0",
   "ark_in_hangaari_4_1",
   "ark_in_hangaari_4_2",
   "ark_in_hangaari_4_3",
   "ark_in_hangaari_4_4",
   "ark_in_hangaari_4_5",
   "ark_in_hangaari_4_5",
   "ark_in_hangaari_4_5",
   "ark_in_hangaari_4_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hangaari_8_0": {
  "key": "ark_in_hangaari_8_0",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 320,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hangaari_8",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hangaari_8_1": {
  "key": "ark_in_hangaari_8_1",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_8",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_8_2": {
  "key": "ark_in_hangaari_8_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_8",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_8_3": {
  "key": "ark_in_hangaari_8_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_8",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_8_4": {
  "key": "ark_in_hangaari_8_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_8",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_8_5": {
  "key": "ark_in_hangaari_8_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_hangaari_8",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hangaari_8": {
  "roster": true,
  "key": "__fleet_ark_in_hangaari_8",
  "name": "IN · hangaarit 8",
  "faction": "imperial",
  "points": 1185,
  "ships": [
   "ark_in_hangaari_8_0",
   "ark_in_hangaari_8_1",
   "ark_in_hangaari_8_2",
   "ark_in_hangaari_8_3",
   "ark_in_hangaari_8_4",
   "ark_in_hangaari_8_5",
   "ark_in_hangaari_8_5",
   "ark_in_hangaari_8_5"
  ],
  "squads": [
   [
    5,
    6,
    7
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hangaari_12_0": {
  "key": "ark_in_hangaari_12_0",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 320,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hangaari_12",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hangaari_12_1": {
  "key": "ark_in_hangaari_12_1",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_12",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_12_2": {
  "key": "ark_in_hangaari_12_2",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_12",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_12_3": {
  "key": "ark_in_hangaari_12_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_12",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_12_4": {
  "key": "ark_in_hangaari_12_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_12",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_12_5": {
  "key": "ark_in_hangaari_12_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_hangaari_12",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hangaari_12": {
  "roster": true,
  "key": "__fleet_ark_in_hangaari_12",
  "name": "IN · hangaarit 12",
  "faction": "imperial",
  "points": 1190,
  "ships": [
   "ark_in_hangaari_12_0",
   "ark_in_hangaari_12_1",
   "ark_in_hangaari_12_2",
   "ark_in_hangaari_12_3",
   "ark_in_hangaari_12_4",
   "ark_in_hangaari_12_5",
   "ark_in_hangaari_12_5"
  ],
  "squads": [
   [
    5,
    6
   ]
  ],
  "squadrons": [
   [
    5,
    6
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hangaari_16_0": {
  "key": "ark_in_hangaari_16_0",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 320,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hangaari_16",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hangaari_16_1": {
  "key": "ark_in_hangaari_16_1",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_16",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_16_2": {
  "key": "ark_in_hangaari_16_2",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_16",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_16_3": {
  "key": "ark_in_hangaari_16_3",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_16",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_16_4": {
  "key": "ark_in_hangaari_16_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_16",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hangaari_16": {
  "roster": true,
  "key": "__fleet_ark_in_hangaari_16",
  "name": "IN · hangaarit 16",
  "faction": "imperial",
  "points": 1160,
  "ships": [
   "ark_in_hangaari_16_0",
   "ark_in_hangaari_16_1",
   "ark_in_hangaari_16_2",
   "ark_in_hangaari_16_3",
   "ark_in_hangaari_16_4"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hangaari_20_0": {
  "key": "ark_in_hangaari_20_0",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 320,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hangaari_20",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hangaari_20_1": {
  "key": "ark_in_hangaari_20_1",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_20",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_20_2": {
  "key": "ark_in_hangaari_20_2",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_20",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_20_3": {
  "key": "ark_in_hangaari_20_3",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_20",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hangaari_20_4": {
  "key": "ark_in_hangaari_20_4",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 220,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 3,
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hangaari_20",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hangaari_20": {
  "roster": true,
  "key": "__fleet_ark_in_hangaari_20",
  "name": "IN · hangaarit 20 (max)",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "ark_in_hangaari_20_0",
   "ark_in_hangaari_20_1",
   "ark_in_hangaari_20_2",
   "ark_in_hangaari_20_3",
   "ark_in_hangaari_20_4"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hangaari_0_0": {
  "key": "ark_chaos_hangaari_0_0",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 280,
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hangaari_0",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hangaari_0_1": {
  "key": "ark_chaos_hangaari_0_1",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_0",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_0_2": {
  "key": "ark_chaos_hangaari_0_2",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_0",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_0_3": {
  "key": "ark_chaos_hangaari_0_3",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_0",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_0_4": {
  "key": "ark_chaos_hangaari_0_4",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_0",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_0_5": {
  "key": "ark_chaos_hangaari_0_5",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_hangaari_0",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hangaari_0": {
  "roster": true,
  "key": "__fleet_ark_chaos_hangaari_0",
  "name": "Chaos · hangaarit 0",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_hangaari_0_0",
   "ark_chaos_hangaari_0_1",
   "ark_chaos_hangaari_0_2",
   "ark_chaos_hangaari_0_3",
   "ark_chaos_hangaari_0_4",
   "ark_chaos_hangaari_0_5",
   "ark_chaos_hangaari_0_5",
   "ark_chaos_hangaari_0_5",
   "ark_chaos_hangaari_0_5",
   "ark_chaos_hangaari_0_5",
   "ark_chaos_hangaari_0_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9,
    10
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9,
    10
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hangaari_4_0": {
  "key": "ark_chaos_hangaari_4_0",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 290,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hangaari_4",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hangaari_4_1": {
  "key": "ark_chaos_hangaari_4_1",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_4",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_4_2": {
  "key": "ark_chaos_hangaari_4_2",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_4",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_4_3": {
  "key": "ark_chaos_hangaari_4_3",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_4",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_4_4": {
  "key": "ark_chaos_hangaari_4_4",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_4",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_4_5": {
  "key": "ark_chaos_hangaari_4_5",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_hangaari_4",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hangaari_4": {
  "roster": true,
  "key": "__fleet_ark_chaos_hangaari_4",
  "name": "Chaos · hangaarit 4",
  "faction": "chaos",
  "points": 1190,
  "ships": [
   "ark_chaos_hangaari_4_0",
   "ark_chaos_hangaari_4_1",
   "ark_chaos_hangaari_4_2",
   "ark_chaos_hangaari_4_3",
   "ark_chaos_hangaari_4_4",
   "ark_chaos_hangaari_4_5",
   "ark_chaos_hangaari_4_5",
   "ark_chaos_hangaari_4_5",
   "ark_chaos_hangaari_4_5",
   "ark_chaos_hangaari_4_5",
   "ark_chaos_hangaari_4_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9,
    10
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9,
    10
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hangaari_8_0": {
  "key": "ark_chaos_hangaari_8_0",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 290,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hangaari_8",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hangaari_8_1": {
  "key": "ark_chaos_hangaari_8_1",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_8",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_8_2": {
  "key": "ark_chaos_hangaari_8_2",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_8",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_8_3": {
  "key": "ark_chaos_hangaari_8_3",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_8",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_8_4": {
  "key": "ark_chaos_hangaari_8_4",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_8",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_8_5": {
  "key": "ark_chaos_hangaari_8_5",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_hangaari_8",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hangaari_8": {
  "roster": true,
  "key": "__fleet_ark_chaos_hangaari_8",
  "name": "Chaos · hangaarit 8",
  "faction": "chaos",
  "points": 1200,
  "ships": [
   "ark_chaos_hangaari_8_0",
   "ark_chaos_hangaari_8_1",
   "ark_chaos_hangaari_8_2",
   "ark_chaos_hangaari_8_3",
   "ark_chaos_hangaari_8_4",
   "ark_chaos_hangaari_8_5",
   "ark_chaos_hangaari_8_5",
   "ark_chaos_hangaari_8_5",
   "ark_chaos_hangaari_8_5",
   "ark_chaos_hangaari_8_5",
   "ark_chaos_hangaari_8_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9,
    10
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9,
    10
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hangaari_12_0": {
  "key": "ark_chaos_hangaari_12_0",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 290,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hangaari_12",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hangaari_12_1": {
  "key": "ark_chaos_hangaari_12_1",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_12",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_12_2": {
  "key": "ark_chaos_hangaari_12_2",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_12",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_12_3": {
  "key": "ark_chaos_hangaari_12_3",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_12",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_12_4": {
  "key": "ark_chaos_hangaari_12_4",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_12",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_12_5": {
  "key": "ark_chaos_hangaari_12_5",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_hangaari_12",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hangaari_12": {
  "roster": true,
  "key": "__fleet_ark_chaos_hangaari_12",
  "name": "Chaos · hangaarit 12",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_hangaari_12_0",
   "ark_chaos_hangaari_12_1",
   "ark_chaos_hangaari_12_2",
   "ark_chaos_hangaari_12_3",
   "ark_chaos_hangaari_12_4",
   "ark_chaos_hangaari_12_5",
   "ark_chaos_hangaari_12_5",
   "ark_chaos_hangaari_12_5",
   "ark_chaos_hangaari_12_5",
   "ark_chaos_hangaari_12_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hangaari_16_0": {
  "key": "ark_chaos_hangaari_16_0",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 290,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hangaari_16",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hangaari_16_1": {
  "key": "ark_chaos_hangaari_16_1",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_16",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_16_2": {
  "key": "ark_chaos_hangaari_16_2",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_16",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_16_3": {
  "key": "ark_chaos_hangaari_16_3",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_16",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_16_4": {
  "key": "ark_chaos_hangaari_16_4",
  "name": "INFERNO CLASS CRUISER",
  "short": "INFERNO",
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
   "page": 278,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 45,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 45,
    "str": 2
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
   "fleet": "ark_chaos_hangaari_16",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Inferno class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Inferno class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_16_5": {
  "key": "ark_chaos_hangaari_16_5",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_hangaari_16",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hangaari_16": {
  "roster": true,
  "key": "__fleet_ark_chaos_hangaari_16",
  "name": "Chaos · hangaarit 16",
  "faction": "chaos",
  "points": 1190,
  "ships": [
   "ark_chaos_hangaari_16_0",
   "ark_chaos_hangaari_16_1",
   "ark_chaos_hangaari_16_2",
   "ark_chaos_hangaari_16_3",
   "ark_chaos_hangaari_16_4",
   "ark_chaos_hangaari_16_5",
   "ark_chaos_hangaari_16_5",
   "ark_chaos_hangaari_16_5",
   "ark_chaos_hangaari_16_5",
   "ark_chaos_hangaari_16_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hangaari_22_0": {
  "key": "ark_chaos_hangaari_22_0",
  "name": "STYX CLASS HEAVY CRUISER",
  "short": "STYX",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 360,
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
    "bays": 3,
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
    "bays": 3,
    "craft": [
     "swiftdeath",
     "doomfire",
     "dreadclaw"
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
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 60,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hangaari_22",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Styx class heavy cruiser",
   "list": "Chaos — Incursion",
   "section": "Heavy Cruisers",
   "row": "Styx class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hangaari_22_1": {
  "key": "ark_chaos_hangaari_22_1",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_22",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_22_2": {
  "key": "ark_chaos_hangaari_22_2",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_22",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_22_3": {
  "key": "ark_chaos_hangaari_22_3",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_22",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_22_4": {
  "key": "ark_chaos_hangaari_22_4",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 276,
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
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 60,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 60,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_hangaari_22",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hangaari_22_5": {
  "key": "ark_chaos_hangaari_22_5",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_hangaari_22",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hangaari_22": {
  "roster": true,
  "key": "__fleet_ark_chaos_hangaari_22",
  "name": "Chaos · hangaarit 22 (max)",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_hangaari_22_0",
   "ark_chaos_hangaari_22_1",
   "ark_chaos_hangaari_22_2",
   "ark_chaos_hangaari_22_3",
   "ark_chaos_hangaari_22_4",
   "ark_chaos_hangaari_22_5",
   "ark_chaos_hangaari_22_5"
  ],
  "squads": [
   [
    5,
    6
   ]
  ],
  "squadrons": [
   [
    5,
    6
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_tau_hangaari_0_0": {
  "key": "ark_tau_hangaari_0_0",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 175,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "ldFixed": 9,
  "cmd": {
   "title": "Tau Kor’O (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Tau Kor’O (Ld 9)"
  },
  "commander": "Tau Kor’O (Ld 9)"
 },
 "ark_tau_hangaari_0_1": {
  "key": "ark_tau_hangaari_0_1",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_2": {
  "key": "ark_tau_hangaari_0_2",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_3": {
  "key": "ark_tau_hangaari_0_3",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_4": {
  "key": "ark_tau_hangaari_0_4",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_5": {
  "key": "ark_tau_hangaari_0_5",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_6": {
  "key": "ark_tau_hangaari_0_6",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_7": {
  "key": "ark_tau_hangaari_0_7",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_8": {
  "key": "ark_tau_hangaari_0_8",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_9": {
  "key": "ark_tau_hangaari_0_9",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_0",
   "unit": 9,
   "intent": 10,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_0_10": {
  "key": "ark_tau_hangaari_0_10",
  "name": "KASS’L (ORCA) GUNSHIP",
  "short": "KASS’L (ORCA) GUNSHIP",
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
   "fleet": "ark_tau_hangaari_0",
   "unit": 10,
   "intent": 11,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Orca class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_tau_hangaari_0": {
  "roster": true,
  "key": "__fleet_ark_tau_hangaari_0",
  "name": "Tau · hangaarit 0",
  "faction": "tau",
  "points": 1180,
  "ships": [
   "ark_tau_hangaari_0_0",
   "ark_tau_hangaari_0_1",
   "ark_tau_hangaari_0_2",
   "ark_tau_hangaari_0_3",
   "ark_tau_hangaari_0_4",
   "ark_tau_hangaari_0_5",
   "ark_tau_hangaari_0_6",
   "ark_tau_hangaari_0_7",
   "ark_tau_hangaari_0_8",
   "ark_tau_hangaari_0_9",
   "ark_tau_hangaari_0_10",
   "ark_tau_hangaari_0_10",
   "ark_tau_hangaari_0_10",
   "ark_tau_hangaari_0_10",
   "ark_tau_hangaari_0_10",
   "ark_tau_hangaari_0_10"
  ],
  "squads": [
   [
    10,
    11,
    12,
    13,
    14,
    15
   ]
  ],
  "squadrons": [
   [
    10,
    11,
    12,
    13,
    14,
    15
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_tau_hangaari_4_0": {
  "key": "ark_tau_hangaari_4_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 190,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "ldFixed": 9,
  "cmd": {
   "title": "Tau Kor’O (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Tau Kor’O (Ld 9)"
  },
  "commander": "Tau Kor’O (Ld 9)"
 },
 "ark_tau_hangaari_4_1": {
  "key": "ark_tau_hangaari_4_1",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_2": {
  "key": "ark_tau_hangaari_4_2",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_3": {
  "key": "ark_tau_hangaari_4_3",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_4": {
  "key": "ark_tau_hangaari_4_4",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_5": {
  "key": "ark_tau_hangaari_4_5",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_6": {
  "key": "ark_tau_hangaari_4_6",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_7": {
  "key": "ark_tau_hangaari_4_7",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_8": {
  "key": "ark_tau_hangaari_4_8",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_9": {
  "key": "ark_tau_hangaari_4_9",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_4",
   "unit": 9,
   "intent": 10,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_4_10": {
  "key": "ark_tau_hangaari_4_10",
  "name": "KASS’L (ORCA) GUNSHIP",
  "short": "KASS’L (ORCA) GUNSHIP",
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
   "fleet": "ark_tau_hangaari_4",
   "unit": 10,
   "intent": 11,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Orca class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_tau_hangaari_4": {
  "roster": true,
  "key": "__fleet_ark_tau_hangaari_4",
  "name": "Tau · hangaarit 4",
  "faction": "tau",
  "points": 1185,
  "ships": [
   "ark_tau_hangaari_4_0",
   "ark_tau_hangaari_4_1",
   "ark_tau_hangaari_4_2",
   "ark_tau_hangaari_4_3",
   "ark_tau_hangaari_4_4",
   "ark_tau_hangaari_4_5",
   "ark_tau_hangaari_4_6",
   "ark_tau_hangaari_4_7",
   "ark_tau_hangaari_4_8",
   "ark_tau_hangaari_4_9",
   "ark_tau_hangaari_4_10",
   "ark_tau_hangaari_4_10",
   "ark_tau_hangaari_4_10",
   "ark_tau_hangaari_4_10",
   "ark_tau_hangaari_4_10"
  ],
  "squads": [
   [
    10,
    11,
    12,
    13,
    14
   ]
  ],
  "squadrons": [
   [
    10,
    11,
    12,
    13,
    14
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_tau_hangaari_8_0": {
  "key": "ark_tau_hangaari_8_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 190,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "ldFixed": 9,
  "cmd": {
   "title": "Tau Kor’O (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Tau Kor’O (Ld 9)"
  },
  "commander": "Tau Kor’O (Ld 9)"
 },
 "ark_tau_hangaari_8_1": {
  "key": "ark_tau_hangaari_8_1",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_2": {
  "key": "ark_tau_hangaari_8_2",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_3": {
  "key": "ark_tau_hangaari_8_3",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_4": {
  "key": "ark_tau_hangaari_8_4",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_5": {
  "key": "ark_tau_hangaari_8_5",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_6": {
  "key": "ark_tau_hangaari_8_6",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_7": {
  "key": "ark_tau_hangaari_8_7",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_8": {
  "key": "ark_tau_hangaari_8_8",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_9": {
  "key": "ark_tau_hangaari_8_9",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_8",
   "unit": 9,
   "intent": 10,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_8_10": {
  "key": "ark_tau_hangaari_8_10",
  "name": "KASS’L (ORCA) GUNSHIP",
  "short": "KASS’L (ORCA) GUNSHIP",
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
   "fleet": "ark_tau_hangaari_8",
   "unit": 10,
   "intent": 11,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Orca class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_tau_hangaari_8": {
  "roster": true,
  "key": "__fleet_ark_tau_hangaari_8",
  "name": "Tau · hangaarit 8",
  "faction": "tau",
  "points": 1190,
  "ships": [
   "ark_tau_hangaari_8_0",
   "ark_tau_hangaari_8_1",
   "ark_tau_hangaari_8_2",
   "ark_tau_hangaari_8_3",
   "ark_tau_hangaari_8_4",
   "ark_tau_hangaari_8_5",
   "ark_tau_hangaari_8_6",
   "ark_tau_hangaari_8_7",
   "ark_tau_hangaari_8_8",
   "ark_tau_hangaari_8_9",
   "ark_tau_hangaari_8_10",
   "ark_tau_hangaari_8_10",
   "ark_tau_hangaari_8_10",
   "ark_tau_hangaari_8_10"
  ],
  "squads": [
   [
    10,
    11,
    12,
    13
   ]
  ],
  "squadrons": [
   [
    10,
    11,
    12,
    13
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_tau_hangaari_12_0": {
  "key": "ark_tau_hangaari_12_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 190,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "ldFixed": 9,
  "cmd": {
   "title": "Tau Kor’O (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Tau Kor’O (Ld 9)"
  },
  "commander": "Tau Kor’O (Ld 9)"
 },
 "ark_tau_hangaari_12_1": {
  "key": "ark_tau_hangaari_12_1",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_2": {
  "key": "ark_tau_hangaari_12_2",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_3": {
  "key": "ark_tau_hangaari_12_3",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_4": {
  "key": "ark_tau_hangaari_12_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_5": {
  "key": "ark_tau_hangaari_12_5",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_6": {
  "key": "ark_tau_hangaari_12_6",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_7": {
  "key": "ark_tau_hangaari_12_7",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_8": {
  "key": "ark_tau_hangaari_12_8",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_9": {
  "key": "ark_tau_hangaari_12_9",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_12",
   "unit": 9,
   "intent": 10,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_12_10": {
  "key": "ark_tau_hangaari_12_10",
  "name": "KASS’L (ORCA) GUNSHIP",
  "short": "KASS’L (ORCA) GUNSHIP",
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
   "fleet": "ark_tau_hangaari_12",
   "unit": 10,
   "intent": 11,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Orca class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_tau_hangaari_12": {
  "roster": true,
  "key": "__fleet_ark_tau_hangaari_12",
  "name": "Tau · hangaarit 12",
  "faction": "tau",
  "points": 1170,
  "ships": [
   "ark_tau_hangaari_12_0",
   "ark_tau_hangaari_12_1",
   "ark_tau_hangaari_12_2",
   "ark_tau_hangaari_12_3",
   "ark_tau_hangaari_12_4",
   "ark_tau_hangaari_12_5",
   "ark_tau_hangaari_12_6",
   "ark_tau_hangaari_12_7",
   "ark_tau_hangaari_12_8",
   "ark_tau_hangaari_12_9",
   "ark_tau_hangaari_12_10",
   "ark_tau_hangaari_12_10"
  ],
  "squads": [
   [
    10,
    11
   ]
  ],
  "squadrons": [
   [
    10,
    11
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_tau_hangaari_16_0": {
  "key": "ark_tau_hangaari_16_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 190,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "ldFixed": 9,
  "cmd": {
   "title": "Tau Kor’O (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Tau Kor’O (Ld 9)"
  },
  "commander": "Tau Kor’O (Ld 9)"
 },
 "ark_tau_hangaari_16_1": {
  "key": "ark_tau_hangaari_16_1",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_2": {
  "key": "ark_tau_hangaari_16_2",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_3": {
  "key": "ark_tau_hangaari_16_3",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_4": {
  "key": "ark_tau_hangaari_16_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_5": {
  "key": "ark_tau_hangaari_16_5",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_6": {
  "key": "ark_tau_hangaari_16_6",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_7": {
  "key": "ark_tau_hangaari_16_7",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_8": {
  "key": "ark_tau_hangaari_16_8",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_9": {
  "key": "ark_tau_hangaari_16_9",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — KE’LSHAN CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 95,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 462,
   "fleet": "TAU KOR’VATTRA",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Port Railgun battery",
    "fi": "Port Railgun battery",
    "type": "battery",
    "loc": "port",
    "arc": "LF",
    "aw": 3,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Starboard Railgun battery",
    "fi": "Starboard Railgun battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "FR",
    "aw": 4,
    "range": 45,
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "ark_tau_hangaari_16",
   "unit": 9,
   "intent": 10,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Merchant class starship — Ke’lshan configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Ke’lshan configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_16_10": {
  "key": "ark_tau_hangaari_16_10",
  "name": "KASS’L (ORCA) GUNSHIP",
  "short": "KASS’L (ORCA) GUNSHIP",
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
   "fleet": "ark_tau_hangaari_16",
   "unit": 10,
   "intent": 11,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Orca class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_tau_hangaari_16": {
  "roster": true,
  "key": "__fleet_ark_tau_hangaari_16",
  "name": "Tau · hangaarit 16",
  "faction": "tau",
  "points": 1200,
  "ships": [
   "ark_tau_hangaari_16_0",
   "ark_tau_hangaari_16_1",
   "ark_tau_hangaari_16_2",
   "ark_tau_hangaari_16_3",
   "ark_tau_hangaari_16_4",
   "ark_tau_hangaari_16_5",
   "ark_tau_hangaari_16_6",
   "ark_tau_hangaari_16_7",
   "ark_tau_hangaari_16_8",
   "ark_tau_hangaari_16_9",
   "ark_tau_hangaari_16_10",
   "ark_tau_hangaari_16_10"
  ],
  "squads": [
   [
    10,
    11
   ]
  ],
  "squadrons": [
   [
    10,
    11
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_tau_hangaari_20_0": {
  "key": "ark_tau_hangaari_20_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 190,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "ldFixed": 9,
  "cmd": {
   "title": "Tau Kor’O (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Tau Kor’O (Ld 9)"
  },
  "commander": "Tau Kor’O (Ld 9)"
 },
 "ark_tau_hangaari_20_1": {
  "key": "ark_tau_hangaari_20_1",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_2": {
  "key": "ark_tau_hangaari_20_2",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_3": {
  "key": "ark_tau_hangaari_20_3",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_4": {
  "key": "ark_tau_hangaari_20_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_5": {
  "key": "ark_tau_hangaari_20_5",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_6": {
  "key": "ark_tau_hangaari_20_6",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_7": {
  "key": "ark_tau_hangaari_20_7",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_8": {
  "key": "ark_tau_hangaari_20_8",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_20_9": {
  "key": "ark_tau_hangaari_20_9",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_20",
   "unit": 9,
   "intent": 10,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_tau_hangaari_20": {
  "roster": true,
  "key": "__fleet_ark_tau_hangaari_20",
  "name": "Tau · hangaarit 20",
  "faction": "tau",
  "points": 1180,
  "ships": [
   "ark_tau_hangaari_20_0",
   "ark_tau_hangaari_20_1",
   "ark_tau_hangaari_20_2",
   "ark_tau_hangaari_20_3",
   "ark_tau_hangaari_20_4",
   "ark_tau_hangaari_20_5",
   "ark_tau_hangaari_20_6",
   "ark_tau_hangaari_20_7",
   "ark_tau_hangaari_20_8",
   "ark_tau_hangaari_20_9"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_tau_hangaari_34_0": {
  "key": "ark_tau_hangaari_34_0",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
  "type": "Battleship",
  "faction": "tau",
  "points": 310,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Tau Kor’O (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_tau_hangaari_34",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Tau Kor’O (Ld 9)"
  },
  "commander": "Tau Kor’O (Ld 9)"
 },
 "ark_tau_hangaari_34_1": {
  "key": "ark_tau_hangaari_34_1",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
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
   "fleet": "ark_tau_hangaari_34",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_34_2": {
  "key": "ark_tau_hangaari_34_2",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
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
   "fleet": "ark_tau_hangaari_34",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_34_3": {
  "key": "ark_tau_hangaari_34_3",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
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
   "fleet": "ark_tau_hangaari_34",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_34_4": {
  "key": "ark_tau_hangaari_34_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — DAL’YTH CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 472,
   "fleet": "TAU KOR’OR’VESH",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
    "fp": 4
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
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 4,
    "bays": 2,
    "craft": [
     "barracuda"
    ]
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort.",
  "build": {
   "fleet": "ark_tau_hangaari_34",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Emissary class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_tau_hangaari_34_5": {
  "key": "ark_tau_hangaari_34_5",
  "name": "KASS’L (ORCA) GUNSHIP",
  "short": "KASS’L (ORCA) GUNSHIP",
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
   "fleet": "ark_tau_hangaari_34",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Orca class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Orca class gunship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_tau_hangaari_34": {
  "roster": true,
  "key": "__fleet_ark_tau_hangaari_34",
  "name": "Tau · hangaarit 34 (max)",
  "faction": "tau",
  "points": 1160,
  "ships": [
   "ark_tau_hangaari_34_0",
   "ark_tau_hangaari_34_1",
   "ark_tau_hangaari_34_2",
   "ark_tau_hangaari_34_3",
   "ark_tau_hangaari_34_4",
   "ark_tau_hangaari_34_5",
   "ark_tau_hangaari_34_5"
  ],
  "squads": [
   [
    5,
    6
   ]
  ],
  "squadrons": [
   [
    5,
    6
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_sm_hangaari_6_0": {
  "key": "ark_sm_hangaari_6_0",
  "name": "RETRIBUTION CLASS BATTLESHIP",
  "short": "RETRIBUTION",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 455,
  "speed": 20,
  "turn": 45,
  "shields": 4,
  "hits": 12,
  "turrets": 4,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 54,
   "fleet": "IMPERIAL NAVY",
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
    "range": 60,
    "fp": 12
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "fp": 12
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
    "str": 3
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
    "str": 9
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "special": "• The Retribution class battleship is heavy to manoeuvre and cannot use the Come to New Heading special order.",
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_sm_hangaari_6",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Venerable battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Venerable battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "ark_sm_hangaari_6_1": {
  "key": "ark_sm_hangaari_6_1",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_6",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_6_2": {
  "key": "ark_sm_hangaari_6_2",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_6",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_6_3": {
  "key": "ark_sm_hangaari_6_3",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_6",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_6_4": {
  "key": "ark_sm_hangaari_6_4",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
    "name": "Prow bombardment cannon battery",
    "fi": "Prow bombardment cannon battery",
    "type": "bombardment",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "fp": 5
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_6",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for a firepower-5, range 30 cm (front arc only) bombardment cannon battery for no change in "
   ],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_6_5": {
  "key": "ark_sm_hangaari_6_5",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
    "name": "Prow bombardment cannon battery",
    "fi": "Prow bombardment cannon battery",
    "type": "bombardment",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "fp": 5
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_6",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for a firepower-5, range 30 cm (front arc only) bombardment cannon battery for no change in "
   ],
   "upgrades": []
  }
 },
 "__fleet_ark_sm_hangaari_6": {
  "roster": true,
  "key": "__fleet_ark_sm_hangaari_6",
  "name": "SM · hangaarit 6 (A)",
  "faction": "spacemarines",
  "points": 1180,
  "ships": [
   "ark_sm_hangaari_6_0",
   "ark_sm_hangaari_6_1",
   "ark_sm_hangaari_6_2",
   "ark_sm_hangaari_6_3",
   "ark_sm_hangaari_6_4",
   "ark_sm_hangaari_6_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_sm_hangaari_8_0": {
  "key": "ark_sm_hangaari_8_0",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 220,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_sm_hangaari_8",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "ark_sm_hangaari_8_1": {
  "key": "ark_sm_hangaari_8_1",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_8",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_8_2": {
  "key": "ark_sm_hangaari_8_2",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_8",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_8_3": {
  "key": "ark_sm_hangaari_8_3",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_8",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_8_4": {
  "key": "ark_sm_hangaari_8_4",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
    "name": "Prow bombardment cannon battery",
    "fi": "Prow bombardment cannon battery",
    "type": "bombardment",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "fp": 5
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_8",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for a firepower-5, range 30 cm (front arc only) bombardment cannon battery for no change in "
   ],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_8_5": {
  "key": "ark_sm_hangaari_8_5",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
    "name": "Prow bombardment cannon battery",
    "fi": "Prow bombardment cannon battery",
    "type": "bombardment",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "fp": 5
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_8",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for a firepower-5, range 30 cm (front arc only) bombardment cannon battery for no change in "
   ],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_8_6": {
  "key": "ark_sm_hangaari_8_6",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
    "name": "Prow bombardment cannon battery",
    "fi": "Prow bombardment cannon battery",
    "type": "bombardment",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "fp": 5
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_8",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for a firepower-5, range 30 cm (front arc only) bombardment cannon battery for no change in "
   ],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_8_7": {
  "key": "ark_sm_hangaari_8_7",
  "name": "GLADIUS CLASS FRIGATE",
  "short": "GLADIUS",
  "type": "Escort",
  "faction": "spacemarines",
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
   "fleet": "ark_sm_hangaari_8",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Gladius class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Gladius class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_sm_hangaari_8": {
  "roster": true,
  "key": "__fleet_ark_sm_hangaari_8",
  "name": "SM · hangaarit 8 (B)",
  "faction": "spacemarines",
  "points": 1180,
  "ships": [
   "ark_sm_hangaari_8_0",
   "ark_sm_hangaari_8_1",
   "ark_sm_hangaari_8_2",
   "ark_sm_hangaari_8_3",
   "ark_sm_hangaari_8_4",
   "ark_sm_hangaari_8_5",
   "ark_sm_hangaari_8_6",
   "ark_sm_hangaari_8_7",
   "ark_sm_hangaari_8_7"
  ],
  "squads": [
   [
    7,
    8
   ]
  ],
  "squadrons": [
   [
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_sm_hangaari_10_0": {
  "key": "ark_sm_hangaari_10_0",
  "name": "RETRIBUTION CLASS BATTLESHIP",
  "short": "RETRIBUTION",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 455,
  "speed": 20,
  "turn": 45,
  "shields": 4,
  "hits": 12,
  "turrets": 4,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 54,
   "fleet": "IMPERIAL NAVY",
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
    "range": 60,
    "fp": 12
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "fp": 12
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
    "str": 3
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
    "str": 9
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "special": "• The Retribution class battleship is heavy to manoeuvre and cannot use the Come to New Heading special order.",
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_sm_hangaari_10",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Venerable battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Venerable battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "ark_sm_hangaari_10_1": {
  "key": "ark_sm_hangaari_10_1",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_10",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_10_2": {
  "key": "ark_sm_hangaari_10_2",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_10",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_10_3": {
  "key": "ark_sm_hangaari_10_3",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_10",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_10_4": {
  "key": "ark_sm_hangaari_10_4",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_10",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_10_5": {
  "key": "ark_sm_hangaari_10_5",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_10",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_sm_hangaari_10": {
  "roster": true,
  "key": "__fleet_ark_sm_hangaari_10",
  "name": "SM · hangaarit 10 (A)",
  "faction": "spacemarines",
  "points": 1180,
  "ships": [
   "ark_sm_hangaari_10_0",
   "ark_sm_hangaari_10_1",
   "ark_sm_hangaari_10_2",
   "ark_sm_hangaari_10_3",
   "ark_sm_hangaari_10_4",
   "ark_sm_hangaari_10_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_sm_hangaari_14_0": {
  "key": "ark_sm_hangaari_14_0",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 220,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_sm_hangaari_14",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "ark_sm_hangaari_14_1": {
  "key": "ark_sm_hangaari_14_1",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_14",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_14_2": {
  "key": "ark_sm_hangaari_14_2",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_14",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_14_3": {
  "key": "ark_sm_hangaari_14_3",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_14",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_14_4": {
  "key": "ark_sm_hangaari_14_4",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_14",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_14_5": {
  "key": "ark_sm_hangaari_14_5",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_14",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_14_6": {
  "key": "ark_sm_hangaari_14_6",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 145,
  "speed": 25,
  "turn": 90,
  "shields": 1,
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
   "shields": 1
  },
  "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield.",
  "build": {
   "fleet": "ark_sm_hangaari_14",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_sm_hangaari_14_7": {
  "key": "ark_sm_hangaari_14_7",
  "name": "GLADIUS CLASS FRIGATE",
  "short": "GLADIUS",
  "type": "Escort",
  "faction": "spacemarines",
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
   "fleet": "ark_sm_hangaari_14",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Gladius class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Gladius class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_sm_hangaari_14": {
  "roster": true,
  "key": "__fleet_ark_sm_hangaari_14",
  "name": "SM · hangaarit 14 (max, B)",
  "faction": "spacemarines",
  "points": 1180,
  "ships": [
   "ark_sm_hangaari_14_0",
   "ark_sm_hangaari_14_1",
   "ark_sm_hangaari_14_2",
   "ark_sm_hangaari_14_3",
   "ark_sm_hangaari_14_4",
   "ark_sm_hangaari_14_5",
   "ark_sm_hangaari_14_6",
   "ark_sm_hangaari_14_7",
   "ark_sm_hangaari_14_7"
  ],
  "squads": [
   [
    7,
    8
   ]
  ],
  "squadrons": [
   [
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hp_isot_0": {
  "key": "ark_in_hp_isot_0",
  "name": "RETRIBUTION CLASS BATTLESHIP",
  "short": "RETRIBUTION",
  "type": "Battleship",
  "faction": "imperial",
  "points": 445,
  "speed": 20,
  "turn": 45,
  "shields": 4,
  "hits": 12,
  "turrets": 4,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 54,
   "fleet": "IMPERIAL NAVY",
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
    "range": 60,
    "fp": 12
   },
   {
    "id": "w1",
    "name": "Starboard weapons battery",
    "fi": "Starboard weapons battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "fp": 12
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
    "str": 3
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
    "str": 9
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "special": "• The Retribution class battleship is heavy to manoeuvre and cannot use the Come to New Heading special order.",
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hp_isot",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Retribution class battleship",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Retribution class battleship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hp_isot_1": {
  "key": "ark_in_hp_isot_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hp_isot",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hp_isot_2": {
  "key": "ark_in_hp_isot_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hp_isot",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hp_isot_3": {
  "key": "ark_in_hp_isot_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hp_isot",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_hp_isot_4": {
  "key": "ark_in_hp_isot_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_hp_isot",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hp_isot": {
  "roster": true,
  "key": "__fleet_ark_in_hp_isot",
  "name": "IN · HP isot rungot",
  "faction": "imperial",
  "points": 1165,
  "ships": [
   "ark_in_hp_isot_0",
   "ark_in_hp_isot_1",
   "ark_in_hp_isot_2",
   "ark_in_hp_isot_3",
   "ark_in_hp_isot_4"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_hp_max_0": {
  "key": "ark_in_hp_max_0",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 210,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_hp_max",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_hp_max_1": {
  "key": "ark_in_hp_max_1",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_2": {
  "key": "ark_in_hp_max_2",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_3": {
  "key": "ark_in_hp_max_3",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_4": {
  "key": "ark_in_hp_max_4",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_5": {
  "key": "ark_in_hp_max_5",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_6": {
  "key": "ark_in_hp_max_6",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_7": {
  "key": "ark_in_hp_max_7",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_8": {
  "key": "ark_in_hp_max_8",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "ark_in_hp_max_9": {
  "key": "ark_in_hp_max_9",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 6,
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
   "fleet": "ark_in_hp_max",
   "unit": 9,
   "intent": 10,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for no additional cost. However, if this option is taken, the turning radius of these"
   ],
   "upgrades": []
  }
 },
 "__fleet_ark_in_hp_max": {
  "roster": true,
  "key": "__fleet_ark_in_hp_max",
  "name": "IN · HP max (Endeavour 6+)",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "ark_in_hp_max_0",
   "ark_in_hp_max_1",
   "ark_in_hp_max_2",
   "ark_in_hp_max_3",
   "ark_in_hp_max_4",
   "ark_in_hp_max_5",
   "ark_in_hp_max_6",
   "ark_in_hp_max_7",
   "ark_in_hp_max_8",
   "ark_in_hp_max_9"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hp_isot_0": {
  "key": "ark_chaos_hp_isot_0",
  "name": "DESOLATOR CLASS BATTLESHIP",
  "short": "DESOLATOR",
  "type": "Battleship",
  "faction": "chaos",
  "points": 400,
  "speed": 25,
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
   "page": 267,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 60,
    "str": 4
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "str": 4
   },
   {
    "id": "w2",
    "name": "Dorsal weapons battery",
    "fi": "Dorsal weapons battery",
    "type": "battery",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 60,
    "fp": 6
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
    "str": 9
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "special": "• May not use Come to New Heading special orders.",
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hp_isot",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Desolator class battleship",
   "list": "Chaos — Incursion",
   "section": "Battleships",
   "row": "Desolator class battleship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hp_isot_1": {
  "key": "ark_chaos_hp_isot_1",
  "name": "REPULSIVE CLASS GRAND CRUISER",
  "short": "REPULSIVE",
  "type": "Grand Cruiser",
  "faction": "chaos",
  "points": 230,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 10,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 269,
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
    "fp": 14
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
    "fp": 14
   },
   {
    "id": "w2",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 30,
    "str": 3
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
  "build": {
   "fleet": "ark_chaos_hp_isot",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Repulsive class grand cruiser",
   "list": "Chaos — Incursion",
   "section": "Grand Cruisers",
   "row": "Repulsive class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hp_isot_2": {
  "key": "ark_chaos_hp_isot_2",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_hp_isot",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hp_isot_3": {
  "key": "ark_chaos_hp_isot_3",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_hp_isot",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hp_isot_4": {
  "key": "ark_chaos_hp_isot_4",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_hp_isot",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hp_isot": {
  "roster": true,
  "key": "__fleet_ark_chaos_hp_isot",
  "name": "Chaos · HP isot rungot",
  "faction": "chaos",
  "points": 1170,
  "ships": [
   "ark_chaos_hp_isot_0",
   "ark_chaos_hp_isot_1",
   "ark_chaos_hp_isot_2",
   "ark_chaos_hp_isot_3",
   "ark_chaos_hp_isot_4"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_hp_hulk_0": {
  "key": "ark_chaos_hp_hulk_0",
  "name": "CHAOS SPACE HULK",
  "short": "CHAOS SPACE HULK",
  "type": "Defence",
  "faction": "chaos",
  "points": 750,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 3,
  "hits": 40,
  "turrets": 6,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 286,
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
    "fp": 12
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
    "fp": 12
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 4,
    "craft": [
     "swiftdeath",
     "doomfire",
     "dreadclaw"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 4,
    "craft": [
     "swiftdeath",
     "doomfire",
     "dreadclaw"
    ]
   },
   {
    "id": "w4",
    "name": "Port torpedoes",
    "fi": "Port torpedoes",
    "type": "torpedo",
    "loc": "port",
    "arc": "L",
    "aw": 4,
    "speed": 30,
    "str": 8
   },
   {
    "id": "w5",
    "name": "Starboard torpedoes",
    "fi": "Starboard torpedoes",
    "type": "torpedo",
    "loc": "starboard",
    "arc": "R",
    "aw": 5,
    "speed": 30,
    "str": 8
   },
   {
    "id": "w6",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "ALL",
    "aw": 6,
    "range": 60,
    "str": 4
   },
   {
    "id": "w7",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 7,
    "range": 45,
    "fp": 12
   },
   {
    "id": "w8",
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 8,
    "range": 30,
    "str": 4
   },
   {
    "id": "w9",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 9,
    "speed": 30,
    "str": 8
   },
   {
    "id": "w10",
    "name": "Aft weapons battery",
    "fi": "Aft weapons battery",
    "type": "battery",
    "loc": "hull",
    "arc": "A",
    "aw": 10,
    "range": 45,
    "fp": 12
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_hp_hulk",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Chaos Space Hulk",
   "list": "Chaos — Incursion",
   "section": "Chaos Space Hulk",
   "row": "Chaos Space Hulk",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_hp_hulk_1": {
  "key": "ark_chaos_hp_hulk_1",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 165,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "build": {
   "fleet": "ark_chaos_hp_hulk",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hp_hulk_2": {
  "key": "ark_chaos_hp_hulk_2",
  "name": "SLAUGHTER CLASS CRUISER",
  "short": "SLAUGHTER",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 165,
  "speed": 30,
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
   "page": 280,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "fp": 8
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
    "fp": 8
   },
   {
    "id": "w4",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders.",
  "build": {
   "fleet": "ark_chaos_hp_hulk",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_hp_hulk_3": {
  "key": "ark_chaos_hp_hulk_3",
  "name": "ICONOCLAST CLASS DESTROYER",
  "short": "ICONOCLAST",
  "type": "Escort",
  "faction": "chaos",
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
   "page": 283,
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
    "range": 30,
    "fp": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_hp_hulk",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_hp_hulk": {
  "roster": true,
  "key": "__fleet_ark_chaos_hp_hulk",
  "name": "Chaos · Space Hulk",
  "faction": "chaos",
  "points": 1200,
  "ships": [
   "ark_chaos_hp_hulk_0",
   "ark_chaos_hp_hulk_1",
   "ark_chaos_hp_hulk_2",
   "ark_chaos_hp_hulk_3",
   "ark_chaos_hp_hulk_3",
   "ark_chaos_hp_hulk_3",
   "ark_chaos_hp_hulk_3"
  ],
  "squads": [
   [
    3,
    4,
    5,
    6
   ]
  ],
  "squadrons": [
   [
    3,
    4,
    5,
    6
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_hp_kk_0": {
  "key": "ark_ork_hp_kk_0",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 215,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_hp_kk",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_hp_kk_1": {
  "key": "ark_ork_hp_kk_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_kk",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_kk_2": {
  "key": "ark_ork_hp_kk_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_kk",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_kk_3": {
  "key": "ark_ork_hp_kk_3",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_kk",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_kk_4": {
  "key": "ark_ork_hp_kk_4",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_kk",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_kk_5": {
  "key": "ark_ork_hp_kk_5",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_kk",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_kk_6": {
  "key": "ark_ork_hp_kk_6",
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
  "special": "• The Brute ram ship is built for smashing into an enemy vessel at top speed, hence it rolls 4 dice to damage an opposing ship when it rams.",
  "build": {
   "fleet": "ark_ork_hp_kk",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Brute ramship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Brute ramship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_kk_7": {
  "key": "ark_ork_hp_kk_7",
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
  "special": "• The Brute ram ship is built for smashing into an enemy vessel at top speed, hence it rolls 4 dice to damage an opposing ship when it rams.",
  "build": {
   "fleet": "ark_ork_hp_kk",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Brute ramship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Brute ramship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_hp_kk": {
  "roster": true,
  "key": "__fleet_ark_ork_hp_kk",
  "name": "Orkit · HP Kill Kroozerit + Brutet",
  "faction": "ork",
  "points": 1190,
  "ships": [
   "ark_ork_hp_kk_0",
   "ark_ork_hp_kk_1",
   "ark_ork_hp_kk_2",
   "ark_ork_hp_kk_3",
   "ark_ork_hp_kk_4",
   "ark_ork_hp_kk_5",
   "ark_ork_hp_kk_6",
   "ark_ork_hp_kk_6",
   "ark_ork_hp_kk_6",
   "ark_ork_hp_kk_6",
   "ark_ork_hp_kk_7",
   "ark_ork_hp_kk_7",
   "ark_ork_hp_kk_7",
   "ark_ork_hp_kk_7"
  ],
  "squads": [
   [
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12,
    13
   ]
  ],
  "squadrons": [
   [
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12,
    13
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_hp_hulk_0": {
  "key": "ark_ork_hp_hulk_0",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 660,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_hp_hulk",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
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
 "ark_ork_hp_hulk_1": {
  "key": "ark_ork_hp_hulk_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_hulk",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_hulk_2": {
  "key": "ark_ork_hp_hulk_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_hulk",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_hulk_3": {
  "key": "ark_ork_hp_hulk_3",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_hulk",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_hulk_4": {
  "key": "ark_ork_hp_hulk_4",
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
  "special": "• The Brute ram ship is built for smashing into an enemy vessel at top speed, hence it rolls 4 dice to damage an opposing ship when it rams.",
  "build": {
   "fleet": "ark_ork_hp_hulk",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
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
 "__fleet_ark_ork_hp_hulk": {
  "roster": true,
  "key": "__fleet_ark_ork_hp_hulk",
  "name": "Orkit · Space Hulk",
  "faction": "ork",
  "points": 1200,
  "ships": [
   "ark_ork_hp_hulk_0",
   "ark_ork_hp_hulk_1",
   "ark_ork_hp_hulk_2",
   "ark_ork_hp_hulk_3",
   "ark_ork_hp_hulk_4",
   "ark_ork_hp_hulk_4",
   "ark_ork_hp_hulk_4"
  ],
  "squads": [
   [
    4,
    5,
    6
   ]
  ],
  "squadrons": [
   [
    4,
    5,
    6
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_hp_rok_0": {
  "key": "ark_ork_hp_rok_0",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 215,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_hp_rok",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_hp_rok_1": {
  "key": "ark_ork_hp_rok_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_rok",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_rok_2": {
  "key": "ark_ork_hp_rok_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_rok",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_rok_3": {
  "key": "ark_ork_hp_rok_3",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_rok",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_rok_4": {
  "key": "ark_ork_hp_rok_4",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_rok",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_rok_5": {
  "key": "ark_ork_hp_rok_5",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_hp_rok",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_hp_rok_6": {
  "key": "ark_ork_hp_rok_6",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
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
   "fleet": "ark_ork_hp_rok",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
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
 "ark_ork_hp_rok_7": {
  "key": "ark_ork_hp_rok_7",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 80,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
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
   "fleet": "ark_ork_hp_rok",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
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
 "ark_ork_hp_rok_8": {
  "key": "ark_ork_hp_rok_8",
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
  "special": "• The Brute ram ship is built for smashing into an enemy vessel at top speed, hence it rolls 4 dice to damage an opposing ship when it rams.",
  "build": {
   "fleet": "ark_ork_hp_rok",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Brute ramship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Brute ramship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_hp_rok": {
  "roster": true,
  "key": "__fleet_ark_ork_hp_rok",
  "name": "Orkit · HP Kill Kroozerit + Rokit",
  "faction": "ork",
  "points": 1200,
  "ships": [
   "ark_ork_hp_rok_0",
   "ark_ork_hp_rok_1",
   "ark_ork_hp_rok_2",
   "ark_ork_hp_rok_3",
   "ark_ork_hp_rok_4",
   "ark_ork_hp_rok_5",
   "ark_ork_hp_rok_6",
   "ark_ork_hp_rok_7",
   "ark_ork_hp_rok_8",
   "ark_ork_hp_rok_8"
  ],
  "squads": [
   [
    8,
    9
   ]
  ],
  "squadrons": [
   [
    8,
    9
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_lahi_30_0": {
  "key": "ark_in_lahi_30_0",
  "name": "AVENGER CLASS GRAND CRUISER",
  "short": "AVENGER",
  "type": "Grand Cruiser",
  "faction": "imperial",
  "points": 300,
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
   "page": 60,
   "fleet": "IMPERIAL NAVY",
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
    "range": 30,
    "fp": 16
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
    "fp": 16
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "special": "• The Avenger class grand cruiser completely ignore prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally.",
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_lahi_30",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Avenger class grand cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Avenger class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_lahi_30_1": {
  "key": "ark_in_lahi_30_1",
  "name": "AVENGER CLASS GRAND CRUISER",
  "short": "AVENGER",
  "type": "Grand Cruiser",
  "faction": "imperial",
  "points": 200,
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
   "page": 60,
   "fleet": "IMPERIAL NAVY",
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
    "range": 30,
    "fp": 16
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
    "fp": 16
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "special": "• The Avenger class grand cruiser completely ignore prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally.",
  "build": {
   "fleet": "ark_in_lahi_30",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Avenger class grand cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Avenger class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lahi_30_2": {
  "key": "ark_in_lahi_30_2",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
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
   "fleet": "ark_in_lahi_30",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lahi_30_3": {
  "key": "ark_in_lahi_30_3",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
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
   "fleet": "ark_in_lahi_30",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lahi_30_4": {
  "key": "ark_in_lahi_30_4",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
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
   "fleet": "ark_in_lahi_30",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lahi_30_5": {
  "key": "ark_in_lahi_30_5",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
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
   "fleet": "ark_in_lahi_30",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lahi_30_6": {
  "key": "ark_in_lahi_30_6",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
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
   "fleet": "ark_in_lahi_30",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Endeavour Class Light Cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Endeavour Class Light Cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lahi_30_7": {
  "key": "ark_in_lahi_30_7",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_lahi_30",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_lahi_30": {
  "roster": true,
  "key": "__fleet_ark_in_lahi_30",
  "name": "IN · lähitaistelija",
  "faction": "imperial",
  "points": 1190,
  "ships": [
   "ark_in_lahi_30_0",
   "ark_in_lahi_30_1",
   "ark_in_lahi_30_2",
   "ark_in_lahi_30_3",
   "ark_in_lahi_30_4",
   "ark_in_lahi_30_5",
   "ark_in_lahi_30_6",
   "ark_in_lahi_30_7",
   "ark_in_lahi_30_7",
   "ark_in_lahi_30_7",
   "ark_in_lahi_30_7"
  ],
  "squads": [
   [
    7,
    8,
    9,
    10
   ]
  ],
  "squadrons": [
   [
    7,
    8,
    9,
    10
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_lahi_30_0": {
  "key": "ark_ork_lahi_30_0",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 215,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_lahi_30",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_lahi_30_1": {
  "key": "ark_ork_lahi_30_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_lahi_30",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_lahi_30_2": {
  "key": "ark_ork_lahi_30_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_lahi_30",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_lahi_30_3": {
  "key": "ark_ork_lahi_30_3",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_lahi_30",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_lahi_30_4": {
  "key": "ark_ork_lahi_30_4",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_lahi_30",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_lahi_30_5": {
  "key": "ark_ork_lahi_30_5",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_lahi_30",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_lahi_30_6": {
  "key": "ark_ork_lahi_30_6",
  "name": "SAVAGE GUNSHIP",
  "short": "SAVAGE GUNSHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 30,
  "speed": 25,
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
   "page": 385,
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
    "arc": "F",
    "aw": 0,
    "range": 15,
    "fp": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_ork_lahi_30",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Savage gunship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Savage gunship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_lahi_30_7": {
  "key": "ark_ork_lahi_30_7",
  "name": "SAVAGE GUNSHIP",
  "short": "SAVAGE GUNSHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 30,
  "speed": 25,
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
   "page": 385,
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
    "arc": "F",
    "aw": 0,
    "range": 15,
    "fp": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_ork_lahi_30",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Savage gunship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Savage gunship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_lahi_30": {
  "roster": true,
  "key": "__fleet_ark_ork_lahi_30",
  "name": "Orkit · lähitaistelija",
  "faction": "ork",
  "points": 1200,
  "ships": [
   "ark_ork_lahi_30_0",
   "ark_ork_lahi_30_1",
   "ark_ork_lahi_30_2",
   "ark_ork_lahi_30_3",
   "ark_ork_lahi_30_4",
   "ark_ork_lahi_30_5",
   "ark_ork_lahi_30_6",
   "ark_ork_lahi_30_6",
   "ark_ork_lahi_30_6",
   "ark_ork_lahi_30_6",
   "ark_ork_lahi_30_7",
   "ark_ork_lahi_30_7",
   "ark_ork_lahi_30_7"
  ],
  "squads": [
   [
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_escort_a_tykki_0": {
  "key": "ark_in_escort_a_tykki_0",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 135,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_escort_a_tykki_0_1": {
  "key": "ark_in_escort_a_tykki_0_1",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_tykki_1": {
  "key": "ark_in_escort_a_tykki_1",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_a_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_tykki_2": {
  "key": "ark_in_escort_a_tykki_2",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_a_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_tykki_3": {
  "key": "ark_in_escort_a_tykki_3",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_a_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_tykki_4": {
  "key": "ark_in_escort_a_tykki_4",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_a_tykki",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_tykki_5": {
  "key": "ark_in_escort_a_tykki_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_a_tykki",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_escort_a_tykki": {
  "roster": true,
  "key": "__fleet_ark_in_escort_a_tykki",
  "name": "IN · escortit (Sword)",
  "faction": "imperial",
  "points": 1185,
  "ships": [
   "ark_in_escort_a_tykki_0",
   "ark_in_escort_a_tykki_0_1",
   "ark_in_escort_a_tykki_0_1",
   "ark_in_escort_a_tykki_0_1",
   "ark_in_escort_a_tykki_0_1",
   "ark_in_escort_a_tykki_0_1",
   "ark_in_escort_a_tykki_1",
   "ark_in_escort_a_tykki_1",
   "ark_in_escort_a_tykki_1",
   "ark_in_escort_a_tykki_1",
   "ark_in_escort_a_tykki_1",
   "ark_in_escort_a_tykki_2",
   "ark_in_escort_a_tykki_2",
   "ark_in_escort_a_tykki_2",
   "ark_in_escort_a_tykki_2",
   "ark_in_escort_a_tykki_2",
   "ark_in_escort_a_tykki_3",
   "ark_in_escort_a_tykki_3",
   "ark_in_escort_a_tykki_3",
   "ark_in_escort_a_tykki_3",
   "ark_in_escort_a_tykki_3",
   "ark_in_escort_a_tykki_4",
   "ark_in_escort_a_tykki_4",
   "ark_in_escort_a_tykki_4",
   "ark_in_escort_a_tykki_4",
   "ark_in_escort_a_tykki_4",
   "ark_in_escort_a_tykki_5",
   "ark_in_escort_a_tykki_5",
   "ark_in_escort_a_tykki_5",
   "ark_in_escort_a_tykki_5",
   "ark_in_escort_a_tykki_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ],
   [
    16,
    17,
    18,
    19,
    20
   ],
   [
    21,
    22,
    23,
    24,
    25
   ],
   [
    26,
    27,
    28,
    29,
    30
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ],
   [
    16,
    17,
    18,
    19,
    20
   ],
   [
    21,
    22,
    23,
    24,
    25
   ],
   [
    26,
    27,
    28,
    29,
    30
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_escort_a_torp_0": {
  "key": "ark_in_escort_a_torp_0",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
  "type": "Escort",
  "faction": "imperial",
  "points": 130,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_escort_a_torp_0_1": {
  "key": "ark_in_escort_a_torp_0_1",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_torp_1": {
  "key": "ark_in_escort_a_torp_1",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_a_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_torp_2": {
  "key": "ark_in_escort_a_torp_2",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_a_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_torp_3": {
  "key": "ark_in_escort_a_torp_3",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_a_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_torp_4": {
  "key": "ark_in_escort_a_torp_4",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_a_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_a_torp_5": {
  "key": "ark_in_escort_a_torp_5",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_a_torp",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_escort_a_torp": {
  "roster": true,
  "key": "__fleet_ark_in_escort_a_torp",
  "name": "IN · escortit (Cobra)",
  "faction": "imperial",
  "points": 1180,
  "ships": [
   "ark_in_escort_a_torp_0",
   "ark_in_escort_a_torp_0_1",
   "ark_in_escort_a_torp_0_1",
   "ark_in_escort_a_torp_0_1",
   "ark_in_escort_a_torp_0_1",
   "ark_in_escort_a_torp_0_1",
   "ark_in_escort_a_torp_1",
   "ark_in_escort_a_torp_1",
   "ark_in_escort_a_torp_1",
   "ark_in_escort_a_torp_1",
   "ark_in_escort_a_torp_1",
   "ark_in_escort_a_torp_1",
   "ark_in_escort_a_torp_2",
   "ark_in_escort_a_torp_2",
   "ark_in_escort_a_torp_2",
   "ark_in_escort_a_torp_2",
   "ark_in_escort_a_torp_2",
   "ark_in_escort_a_torp_2",
   "ark_in_escort_a_torp_3",
   "ark_in_escort_a_torp_3",
   "ark_in_escort_a_torp_3",
   "ark_in_escort_a_torp_3",
   "ark_in_escort_a_torp_3",
   "ark_in_escort_a_torp_3",
   "ark_in_escort_a_torp_4",
   "ark_in_escort_a_torp_4",
   "ark_in_escort_a_torp_4",
   "ark_in_escort_a_torp_4",
   "ark_in_escort_a_torp_4",
   "ark_in_escort_a_torp_4",
   "ark_in_escort_a_torp_5",
   "ark_in_escort_a_torp_5",
   "ark_in_escort_a_torp_5",
   "ark_in_escort_a_torp_5",
   "ark_in_escort_a_torp_5",
   "ark_in_escort_a_torp_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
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
   ],
   [
    24,
    25,
    26,
    27,
    28,
    29
   ],
   [
    30,
    31,
    32,
    33,
    34,
    35
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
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
   ],
   [
    24,
    25,
    26,
    27,
    28,
    29
   ],
   [
    30,
    31,
    32,
    33,
    34,
    35
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_escort_b_tykki_0": {
  "key": "ark_in_escort_b_tykki_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_escort_b_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_escort_b_tykki_1": {
  "key": "ark_in_escort_b_tykki_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_b_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_tykki_2": {
  "key": "ark_in_escort_b_tykki_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_b_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_tykki_3": {
  "key": "ark_in_escort_b_tykki_3",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_b_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_tykki_4": {
  "key": "ark_in_escort_b_tykki_4",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_b_tykki",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_tykki_5": {
  "key": "ark_in_escort_b_tykki_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_escort_b_tykki",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_escort_b_tykki": {
  "roster": true,
  "key": "__fleet_ark_in_escort_b_tykki",
  "name": "IN · puolet escortteja (Sword)",
  "faction": "imperial",
  "points": 1165,
  "ships": [
   "ark_in_escort_b_tykki_0",
   "ark_in_escort_b_tykki_1",
   "ark_in_escort_b_tykki_2",
   "ark_in_escort_b_tykki_3",
   "ark_in_escort_b_tykki_3",
   "ark_in_escort_b_tykki_3",
   "ark_in_escort_b_tykki_3",
   "ark_in_escort_b_tykki_3",
   "ark_in_escort_b_tykki_4",
   "ark_in_escort_b_tykki_4",
   "ark_in_escort_b_tykki_4",
   "ark_in_escort_b_tykki_4",
   "ark_in_escort_b_tykki_4",
   "ark_in_escort_b_tykki_5",
   "ark_in_escort_b_tykki_5",
   "ark_in_escort_b_tykki_5",
   "ark_in_escort_b_tykki_5",
   "ark_in_escort_b_tykki_5"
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
    9,
    10,
    11,
    12
   ],
   [
    13,
    14,
    15,
    16,
    17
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
    9,
    10,
    11,
    12
   ],
   [
    13,
    14,
    15,
    16,
    17
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_escort_b_torp_0": {
  "key": "ark_in_escort_b_torp_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_escort_b_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_escort_b_torp_1": {
  "key": "ark_in_escort_b_torp_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_b_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_torp_2": {
  "key": "ark_in_escort_b_torp_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_b_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_torp_3": {
  "key": "ark_in_escort_b_torp_3",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_b_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_torp_4": {
  "key": "ark_in_escort_b_torp_4",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_b_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_b_torp_5": {
  "key": "ark_in_escort_b_torp_5",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_escort_b_torp",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_escort_b_torp": {
  "roster": true,
  "key": "__fleet_ark_in_escort_b_torp",
  "name": "IN · puolet escortteja (Cobra)",
  "faction": "imperial",
  "points": 1180,
  "ships": [
   "ark_in_escort_b_torp_0",
   "ark_in_escort_b_torp_1",
   "ark_in_escort_b_torp_2",
   "ark_in_escort_b_torp_3",
   "ark_in_escort_b_torp_3",
   "ark_in_escort_b_torp_3",
   "ark_in_escort_b_torp_3",
   "ark_in_escort_b_torp_3",
   "ark_in_escort_b_torp_3",
   "ark_in_escort_b_torp_4",
   "ark_in_escort_b_torp_4",
   "ark_in_escort_b_torp_4",
   "ark_in_escort_b_torp_4",
   "ark_in_escort_b_torp_4",
   "ark_in_escort_b_torp_4",
   "ark_in_escort_b_torp_5",
   "ark_in_escort_b_torp_5",
   "ark_in_escort_b_torp_5",
   "ark_in_escort_b_torp_5",
   "ark_in_escort_b_torp_5",
   "ark_in_escort_b_torp_5"
  ],
  "squads": [
   [
    3,
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12,
    13,
    14
   ],
   [
    15,
    16,
    17,
    18,
    19,
    20
   ]
  ],
  "squadrons": [
   [
    3,
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12,
    13,
    14
   ],
   [
    15,
    16,
    17,
    18,
    19,
    20
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_escort_c_0": {
  "key": "ark_in_escort_c_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_escort_c",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_escort_c_1": {
  "key": "ark_in_escort_c_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_c",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_c_2": {
  "key": "ark_in_escort_c_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_c",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_c_3": {
  "key": "ark_in_escort_c_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_c",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_c_4": {
  "key": "ark_in_escort_c_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_c",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_escort_c_5": {
  "key": "ark_in_escort_c_5",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_escort_c",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_escort_c": {
  "roster": true,
  "key": "__fleet_ark_in_escort_c",
  "name": "IN · vain capitaleja",
  "faction": "imperial",
  "points": 1180,
  "ships": [
   "ark_in_escort_c_0",
   "ark_in_escort_c_1",
   "ark_in_escort_c_2",
   "ark_in_escort_c_3",
   "ark_in_escort_c_4",
   "ark_in_escort_c_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_escort_a_tykki_0": {
  "key": "ark_chaos_escort_a_tykki_0",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
  "type": "Escort",
  "faction": "chaos",
  "points": 145,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_escort_a_tykki_0_1": {
  "key": "ark_chaos_escort_a_tykki_0_1",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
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
   "fleet": "ark_chaos_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_a_tykki_1": {
  "key": "ark_chaos_escort_a_tykki_1",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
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
   "fleet": "ark_chaos_escort_a_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_a_tykki_2": {
  "key": "ark_chaos_escort_a_tykki_2",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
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
   "fleet": "ark_chaos_escort_a_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_a_tykki_3": {
  "key": "ark_chaos_escort_a_tykki_3",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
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
   "fleet": "ark_chaos_escort_a_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_escort_a_tykki": {
  "roster": true,
  "key": "__fleet_ark_chaos_escort_a_tykki",
  "name": "Chaos · escortit (Idolator)",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_escort_a_tykki_0",
   "ark_chaos_escort_a_tykki_0_1",
   "ark_chaos_escort_a_tykki_0_1",
   "ark_chaos_escort_a_tykki_0_1",
   "ark_chaos_escort_a_tykki_0_1",
   "ark_chaos_escort_a_tykki_0_1",
   "ark_chaos_escort_a_tykki_1",
   "ark_chaos_escort_a_tykki_1",
   "ark_chaos_escort_a_tykki_1",
   "ark_chaos_escort_a_tykki_1",
   "ark_chaos_escort_a_tykki_1",
   "ark_chaos_escort_a_tykki_1",
   "ark_chaos_escort_a_tykki_2",
   "ark_chaos_escort_a_tykki_2",
   "ark_chaos_escort_a_tykki_2",
   "ark_chaos_escort_a_tykki_2",
   "ark_chaos_escort_a_tykki_2",
   "ark_chaos_escort_a_tykki_2",
   "ark_chaos_escort_a_tykki_3",
   "ark_chaos_escort_a_tykki_3",
   "ark_chaos_escort_a_tykki_3",
   "ark_chaos_escort_a_tykki_3",
   "ark_chaos_escort_a_tykki_3",
   "ark_chaos_escort_a_tykki_3"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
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
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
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
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_escort_a_torp_0": {
  "key": "ark_chaos_escort_a_torp_0",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 140,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_escort_a_torp_0_1": {
  "key": "ark_chaos_escort_a_torp_0_1",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_a_torp_1": {
  "key": "ark_chaos_escort_a_torp_1",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_a_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_a_torp_2": {
  "key": "ark_chaos_escort_a_torp_2",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_a_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_a_torp_3": {
  "key": "ark_chaos_escort_a_torp_3",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_a_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_a_torp_4": {
  "key": "ark_chaos_escort_a_torp_4",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_a_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_escort_a_torp": {
  "roster": true,
  "key": "__fleet_ark_chaos_escort_a_torp",
  "name": "Chaos · escortit (Infidel)",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_escort_a_torp_0",
   "ark_chaos_escort_a_torp_0_1",
   "ark_chaos_escort_a_torp_0_1",
   "ark_chaos_escort_a_torp_0_1",
   "ark_chaos_escort_a_torp_0_1",
   "ark_chaos_escort_a_torp_0_1",
   "ark_chaos_escort_a_torp_1",
   "ark_chaos_escort_a_torp_1",
   "ark_chaos_escort_a_torp_1",
   "ark_chaos_escort_a_torp_1",
   "ark_chaos_escort_a_torp_1",
   "ark_chaos_escort_a_torp_1",
   "ark_chaos_escort_a_torp_2",
   "ark_chaos_escort_a_torp_2",
   "ark_chaos_escort_a_torp_2",
   "ark_chaos_escort_a_torp_2",
   "ark_chaos_escort_a_torp_2",
   "ark_chaos_escort_a_torp_3",
   "ark_chaos_escort_a_torp_3",
   "ark_chaos_escort_a_torp_3",
   "ark_chaos_escort_a_torp_3",
   "ark_chaos_escort_a_torp_3",
   "ark_chaos_escort_a_torp_4",
   "ark_chaos_escort_a_torp_4",
   "ark_chaos_escort_a_torp_4",
   "ark_chaos_escort_a_torp_4",
   "ark_chaos_escort_a_torp_4"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18,
    19,
    20,
    21
   ],
   [
    22,
    23,
    24,
    25,
    26
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18,
    19,
    20,
    21
   ],
   [
    22,
    23,
    24,
    25,
    26
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_escort_b_tykki_0": {
  "key": "ark_chaos_escort_b_tykki_0",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 280,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_escort_b_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_escort_b_tykki_1": {
  "key": "ark_chaos_escort_b_tykki_1",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_b_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_b_tykki_2": {
  "key": "ark_chaos_escort_b_tykki_2",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_b_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_b_tykki_3": {
  "key": "ark_chaos_escort_b_tykki_3",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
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
   "fleet": "ark_chaos_escort_b_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_b_tykki_4": {
  "key": "ark_chaos_escort_b_tykki_4",
  "name": "IDOLATOR CLASS RAIDER",
  "short": "IDOLATOR",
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
   "fleet": "ark_chaos_escort_b_tykki",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_escort_b_tykki": {
  "roster": true,
  "key": "__fleet_ark_chaos_escort_b_tykki",
  "name": "Chaos · puolet escortteja (Idolator)",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_escort_b_tykki_0",
   "ark_chaos_escort_b_tykki_1",
   "ark_chaos_escort_b_tykki_2",
   "ark_chaos_escort_b_tykki_3",
   "ark_chaos_escort_b_tykki_3",
   "ark_chaos_escort_b_tykki_3",
   "ark_chaos_escort_b_tykki_3",
   "ark_chaos_escort_b_tykki_3",
   "ark_chaos_escort_b_tykki_3",
   "ark_chaos_escort_b_tykki_4",
   "ark_chaos_escort_b_tykki_4",
   "ark_chaos_escort_b_tykki_4",
   "ark_chaos_escort_b_tykki_4",
   "ark_chaos_escort_b_tykki_4",
   "ark_chaos_escort_b_tykki_4"
  ],
  "squads": [
   [
    3,
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12,
    13,
    14
   ]
  ],
  "squadrons": [
   [
    3,
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12,
    13,
    14
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_escort_b_torp_0": {
  "key": "ark_chaos_escort_b_torp_0",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 280,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_escort_b_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_escort_b_torp_1": {
  "key": "ark_chaos_escort_b_torp_1",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_b_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_b_torp_2": {
  "key": "ark_chaos_escort_b_torp_2",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_b_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_b_torp_3": {
  "key": "ark_chaos_escort_b_torp_3",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_b_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_b_torp_4": {
  "key": "ark_chaos_escort_b_torp_4",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_b_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_b_torp_5": {
  "key": "ark_chaos_escort_b_torp_5",
  "name": "INFIDEL CLASS RAIDER",
  "short": "INFIDEL",
  "type": "Escort",
  "faction": "chaos",
  "points": 40,
  "speed": 30,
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
   "page": 282,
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
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_chaos_escort_b_torp",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Incursion",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_escort_b_torp": {
  "roster": true,
  "key": "__fleet_ark_chaos_escort_b_torp",
  "name": "Chaos · puolet escortteja (Infidel)",
  "faction": "chaos",
  "points": 1160,
  "ships": [
   "ark_chaos_escort_b_torp_0",
   "ark_chaos_escort_b_torp_1",
   "ark_chaos_escort_b_torp_2",
   "ark_chaos_escort_b_torp_3",
   "ark_chaos_escort_b_torp_3",
   "ark_chaos_escort_b_torp_3",
   "ark_chaos_escort_b_torp_3",
   "ark_chaos_escort_b_torp_3",
   "ark_chaos_escort_b_torp_4",
   "ark_chaos_escort_b_torp_4",
   "ark_chaos_escort_b_torp_4",
   "ark_chaos_escort_b_torp_4",
   "ark_chaos_escort_b_torp_5",
   "ark_chaos_escort_b_torp_5",
   "ark_chaos_escort_b_torp_5",
   "ark_chaos_escort_b_torp_5"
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
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15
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
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_escort_c_0": {
  "key": "ark_chaos_escort_c_0",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 280,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_escort_c",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_escort_c_1": {
  "key": "ark_chaos_escort_c_1",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_c",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_c_2": {
  "key": "ark_chaos_escort_c_2",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_c",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_c_3": {
  "key": "ark_chaos_escort_c_3",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_c",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_c_4": {
  "key": "ark_chaos_escort_c_4",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_c",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_escort_c_5": {
  "key": "ark_chaos_escort_c_5",
  "name": "CARNAGE CLASS CRUISER",
  "short": "CARNAGE",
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
   "fleet": "ark_chaos_escort_c",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_escort_c": {
  "roster": true,
  "key": "__fleet_ark_chaos_escort_c",
  "name": "Chaos · vain capitaleja",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_escort_c_0",
   "ark_chaos_escort_c_1",
   "ark_chaos_escort_c_2",
   "ark_chaos_escort_c_3",
   "ark_chaos_escort_c_4",
   "ark_chaos_escort_c_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_eldar_escort_a_tykki_0": {
  "key": "ark_eldar_escort_a_tykki_0",
  "name": "ACONITE CLASS FRIGATE",
  "short": "ACONITE",
  "type": "Escort",
  "faction": "eldar",
  "points": 180,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Pirate Prince (+2 Ld)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_eldar_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "ark_eldar_escort_a_tykki_0_1": {
  "key": "ark_eldar_escort_a_tykki_0_1",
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
   "fleet": "ark_eldar_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_a_tykki_1": {
  "key": "ark_eldar_escort_a_tykki_1",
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
   "fleet": "ark_eldar_escort_a_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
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
 "ark_eldar_escort_a_tykki_2": {
  "key": "ark_eldar_escort_a_tykki_2",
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
   "fleet": "ark_eldar_escort_a_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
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
 "ark_eldar_escort_a_tykki_3": {
  "key": "ark_eldar_escort_a_tykki_3",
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
   "fleet": "ark_eldar_escort_a_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_eldar_escort_a_tykki": {
  "roster": true,
  "key": "__fleet_ark_eldar_escort_a_tykki",
  "name": "Eldar · escortit (Aconite)",
  "faction": "eldar",
  "points": 1170,
  "ships": [
   "ark_eldar_escort_a_tykki_0",
   "ark_eldar_escort_a_tykki_0_1",
   "ark_eldar_escort_a_tykki_0_1",
   "ark_eldar_escort_a_tykki_0_1",
   "ark_eldar_escort_a_tykki_0_1",
   "ark_eldar_escort_a_tykki_1",
   "ark_eldar_escort_a_tykki_1",
   "ark_eldar_escort_a_tykki_1",
   "ark_eldar_escort_a_tykki_1",
   "ark_eldar_escort_a_tykki_1",
   "ark_eldar_escort_a_tykki_2",
   "ark_eldar_escort_a_tykki_2",
   "ark_eldar_escort_a_tykki_2",
   "ark_eldar_escort_a_tykki_2",
   "ark_eldar_escort_a_tykki_2",
   "ark_eldar_escort_a_tykki_3",
   "ark_eldar_escort_a_tykki_3",
   "ark_eldar_escort_a_tykki_3",
   "ark_eldar_escort_a_tykki_3"
  ],
  "squads": [
   [
    0,
    1,
    2,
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
    12,
    13,
    14
   ],
   [
    15,
    16,
    17,
    18
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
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
    12,
    13,
    14
   ],
   [
    15,
    16,
    17,
    18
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
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_eldar_escort_a_torp_0": {
  "key": "ark_eldar_escort_a_torp_0",
  "name": "NIGHTSHADE CLASS DESTROYER",
  "short": "NIGHTSHADE",
  "type": "Escort",
  "faction": "eldar",
  "points": 165,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Pirate Prince (+2 Ld)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_eldar_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "ark_eldar_escort_a_torp_0_1": {
  "key": "ark_eldar_escort_a_torp_0_1",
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
   "fleet": "ark_eldar_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_a_torp_1": {
  "key": "ark_eldar_escort_a_torp_1",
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
   "fleet": "ark_eldar_escort_a_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_a_torp_2": {
  "key": "ark_eldar_escort_a_torp_2",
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
   "fleet": "ark_eldar_escort_a_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_a_torp_3": {
  "key": "ark_eldar_escort_a_torp_3",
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
   "fleet": "ark_eldar_escort_a_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_a_torp_4": {
  "key": "ark_eldar_escort_a_torp_4",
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
   "fleet": "ark_eldar_escort_a_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_eldar_escort_a_torp": {
  "roster": true,
  "key": "__fleet_ark_eldar_escort_a_torp",
  "name": "Eldar · escortit (Nightshade)",
  "faction": "eldar",
  "points": 1165,
  "ships": [
   "ark_eldar_escort_a_torp_0",
   "ark_eldar_escort_a_torp_0_1",
   "ark_eldar_escort_a_torp_0_1",
   "ark_eldar_escort_a_torp_0_1",
   "ark_eldar_escort_a_torp_0_1",
   "ark_eldar_escort_a_torp_0_1",
   "ark_eldar_escort_a_torp_1",
   "ark_eldar_escort_a_torp_1",
   "ark_eldar_escort_a_torp_1",
   "ark_eldar_escort_a_torp_1",
   "ark_eldar_escort_a_torp_1",
   "ark_eldar_escort_a_torp_2",
   "ark_eldar_escort_a_torp_2",
   "ark_eldar_escort_a_torp_2",
   "ark_eldar_escort_a_torp_2",
   "ark_eldar_escort_a_torp_2",
   "ark_eldar_escort_a_torp_3",
   "ark_eldar_escort_a_torp_3",
   "ark_eldar_escort_a_torp_3",
   "ark_eldar_escort_a_torp_3",
   "ark_eldar_escort_a_torp_3",
   "ark_eldar_escort_a_torp_4",
   "ark_eldar_escort_a_torp_4",
   "ark_eldar_escort_a_torp_4",
   "ark_eldar_escort_a_torp_4",
   "ark_eldar_escort_a_torp_4"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ],
   [
    16,
    17,
    18,
    19,
    20
   ],
   [
    21,
    22,
    23,
    24,
    25
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ],
   [
    16,
    17,
    18,
    19,
    20
   ],
   [
    21,
    22,
    23,
    24,
    25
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
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_eldar_escort_b_tykki_0": {
  "key": "ark_eldar_escort_b_tykki_0",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 335,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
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
   "fleet": "ark_eldar_escort_b_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "ark_eldar_escort_b_tykki_1": {
  "key": "ark_eldar_escort_b_tykki_1",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 210,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_b_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_b_tykki_2": {
  "key": "ark_eldar_escort_b_tykki_2",
  "name": "SOLARIS CLASS LIGHT CRUISER",
  "short": "SOLARIS",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 130,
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
  "hits": 4,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 324,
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
    "fp": 8
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_b_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Solaris class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Solaris class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_b_tykki_3": {
  "key": "ark_eldar_escort_b_tykki_3",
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
   "fleet": "ark_eldar_escort_b_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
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
 "ark_eldar_escort_b_tykki_4": {
  "key": "ark_eldar_escort_b_tykki_4",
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
   "fleet": "ark_eldar_escort_b_tykki",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_eldar_escort_b_tykki": {
  "roster": true,
  "key": "__fleet_ark_eldar_escort_b_tykki",
  "name": "Eldar · puolet escortteja (Aconite)",
  "faction": "eldar",
  "points": 1170,
  "ships": [
   "ark_eldar_escort_b_tykki_0",
   "ark_eldar_escort_b_tykki_1",
   "ark_eldar_escort_b_tykki_2",
   "ark_eldar_escort_b_tykki_3",
   "ark_eldar_escort_b_tykki_3",
   "ark_eldar_escort_b_tykki_3",
   "ark_eldar_escort_b_tykki_3",
   "ark_eldar_escort_b_tykki_3",
   "ark_eldar_escort_b_tykki_4",
   "ark_eldar_escort_b_tykki_4",
   "ark_eldar_escort_b_tykki_4",
   "ark_eldar_escort_b_tykki_4"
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
    9,
    10,
    11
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
    9,
    10,
    11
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
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_eldar_escort_b_torp_0": {
  "key": "ark_eldar_escort_b_torp_0",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 335,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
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
   "fleet": "ark_eldar_escort_b_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "ark_eldar_escort_b_torp_1": {
  "key": "ark_eldar_escort_b_torp_1",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 210,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_b_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_b_torp_2": {
  "key": "ark_eldar_escort_b_torp_2",
  "name": "SOLARIS CLASS LIGHT CRUISER",
  "short": "SOLARIS",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 130,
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
  "hits": 4,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 324,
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
    "fp": 8
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_b_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Solaris class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Solaris class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_b_torp_3": {
  "key": "ark_eldar_escort_b_torp_3",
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
   "fleet": "ark_eldar_escort_b_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_b_torp_4": {
  "key": "ark_eldar_escort_b_torp_4",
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
   "fleet": "ark_eldar_escort_b_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_b_torp_5": {
  "key": "ark_eldar_escort_b_torp_5",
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
   "fleet": "ark_eldar_escort_b_torp",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_eldar_escort_b_torp": {
  "roster": true,
  "key": "__fleet_ark_eldar_escort_b_torp",
  "name": "Eldar · puolet escortteja (Nightshade)",
  "faction": "eldar",
  "points": 1195,
  "ships": [
   "ark_eldar_escort_b_torp_0",
   "ark_eldar_escort_b_torp_1",
   "ark_eldar_escort_b_torp_2",
   "ark_eldar_escort_b_torp_3",
   "ark_eldar_escort_b_torp_3",
   "ark_eldar_escort_b_torp_3",
   "ark_eldar_escort_b_torp_3",
   "ark_eldar_escort_b_torp_3",
   "ark_eldar_escort_b_torp_4",
   "ark_eldar_escort_b_torp_4",
   "ark_eldar_escort_b_torp_4",
   "ark_eldar_escort_b_torp_4",
   "ark_eldar_escort_b_torp_5",
   "ark_eldar_escort_b_torp_5",
   "ark_eldar_escort_b_torp_5",
   "ark_eldar_escort_b_torp_5"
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
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15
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
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15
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
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_eldar_escort_c_0": {
  "key": "ark_eldar_escort_c_0",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 335,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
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
   "fleet": "ark_eldar_escort_c",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "ark_eldar_escort_c_1": {
  "key": "ark_eldar_escort_c_1",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 210,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_c",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_c_2": {
  "key": "ark_eldar_escort_c_2",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 210,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_c",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_c_3": {
  "key": "ark_eldar_escort_c_3",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 210,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_c",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_eldar_escort_c_4": {
  "key": "ark_eldar_escort_c_4",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 210,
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
  "hits": 6,
  "turrets": 0,
  "armour": {
   "front": 4,
   "side": 4,
   "rear": 4
  },
  "source": {
   "page": 322,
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
    "str": 4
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
    "fp": 12
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "ark_eldar_escort_c",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Shadow class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Shadow class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_eldar_escort_c": {
  "roster": true,
  "key": "__fleet_ark_eldar_escort_c",
  "name": "Eldar · vain capitaleja",
  "faction": "eldar",
  "points": 1175,
  "ships": [
   "ark_eldar_escort_c_0",
   "ark_eldar_escort_c_1",
   "ark_eldar_escort_c_2",
   "ark_eldar_escort_c_3",
   "ark_eldar_escort_c_4"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_escort_a_tykki_0": {
  "key": "ark_ork_escort_a_tykki_0",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 95,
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_escort_a_tykki_0_1": {
  "key": "ark_ork_escort_a_tykki_0_1",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_tykki_1": {
  "key": "ark_ork_escort_a_tykki_1",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_tykki_2": {
  "key": "ark_ork_escort_a_tykki_2",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_tykki_3": {
  "key": "ark_ork_escort_a_tykki_3",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_tykki_4": {
  "key": "ark_ork_escort_a_tykki_4",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_tykki",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_tykki_5": {
  "key": "ark_ork_escort_a_tykki_5",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_tykki",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_escort_a_tykki": {
  "roster": true,
  "key": "__fleet_ark_ork_escort_a_tykki",
  "name": "Orkit · escortit (Onslaught)",
  "faction": "ork",
  "points": 1180,
  "ships": [
   "ark_ork_escort_a_tykki_0",
   "ark_ork_escort_a_tykki_0_1",
   "ark_ork_escort_a_tykki_0_1",
   "ark_ork_escort_a_tykki_0_1",
   "ark_ork_escort_a_tykki_0_1",
   "ark_ork_escort_a_tykki_0_1",
   "ark_ork_escort_a_tykki_1",
   "ark_ork_escort_a_tykki_1",
   "ark_ork_escort_a_tykki_1",
   "ark_ork_escort_a_tykki_1",
   "ark_ork_escort_a_tykki_1",
   "ark_ork_escort_a_tykki_1",
   "ark_ork_escort_a_tykki_2",
   "ark_ork_escort_a_tykki_2",
   "ark_ork_escort_a_tykki_2",
   "ark_ork_escort_a_tykki_2",
   "ark_ork_escort_a_tykki_2",
   "ark_ork_escort_a_tykki_3",
   "ark_ork_escort_a_tykki_3",
   "ark_ork_escort_a_tykki_3",
   "ark_ork_escort_a_tykki_3",
   "ark_ork_escort_a_tykki_3",
   "ark_ork_escort_a_tykki_4",
   "ark_ork_escort_a_tykki_4",
   "ark_ork_escort_a_tykki_4",
   "ark_ork_escort_a_tykki_4",
   "ark_ork_escort_a_tykki_4",
   "ark_ork_escort_a_tykki_5",
   "ark_ork_escort_a_tykki_5",
   "ark_ork_escort_a_tykki_5",
   "ark_ork_escort_a_tykki_5",
   "ark_ork_escort_a_tykki_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18,
    19,
    20,
    21
   ],
   [
    22,
    23,
    24,
    25,
    26
   ],
   [
    27,
    28,
    29,
    30,
    31
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18,
    19,
    20,
    21
   ],
   [
    22,
    23,
    24,
    25,
    26
   ],
   [
    27,
    28,
    29,
    30,
    31
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_escort_a_torp_0": {
  "key": "ark_ork_escort_a_torp_0",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 100,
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_escort_a_torp_0_1": {
  "key": "ark_ork_escort_a_torp_0_1",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_torp_1": {
  "key": "ark_ork_escort_a_torp_1",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_torp_2": {
  "key": "ark_ork_escort_a_torp_2",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_torp_3": {
  "key": "ark_ork_escort_a_torp_3",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_a_torp_4": {
  "key": "ark_ork_escort_a_torp_4",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_a_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_escort_a_torp": {
  "roster": true,
  "key": "__fleet_ark_ork_escort_a_torp",
  "name": "Orkit · escortit (Ravager)",
  "faction": "ork",
  "points": 1180,
  "ships": [
   "ark_ork_escort_a_torp_0",
   "ark_ork_escort_a_torp_0_1",
   "ark_ork_escort_a_torp_0_1",
   "ark_ork_escort_a_torp_0_1",
   "ark_ork_escort_a_torp_0_1",
   "ark_ork_escort_a_torp_0_1",
   "ark_ork_escort_a_torp_1",
   "ark_ork_escort_a_torp_1",
   "ark_ork_escort_a_torp_1",
   "ark_ork_escort_a_torp_1",
   "ark_ork_escort_a_torp_1",
   "ark_ork_escort_a_torp_1",
   "ark_ork_escort_a_torp_2",
   "ark_ork_escort_a_torp_2",
   "ark_ork_escort_a_torp_2",
   "ark_ork_escort_a_torp_2",
   "ark_ork_escort_a_torp_2",
   "ark_ork_escort_a_torp_2",
   "ark_ork_escort_a_torp_3",
   "ark_ork_escort_a_torp_3",
   "ark_ork_escort_a_torp_3",
   "ark_ork_escort_a_torp_3",
   "ark_ork_escort_a_torp_3",
   "ark_ork_escort_a_torp_4",
   "ark_ork_escort_a_torp_4",
   "ark_ork_escort_a_torp_4",
   "ark_ork_escort_a_torp_4",
   "ark_ork_escort_a_torp_4"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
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
    22
   ],
   [
    23,
    24,
    25,
    26,
    27
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3,
    4,
    5
   ],
   [
    6,
    7,
    8,
    9,
    10,
    11
   ],
   [
    12,
    13,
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
    22
   ],
   [
    23,
    24,
    25,
    26,
    27
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_escort_b_tykki_0": {
  "key": "ark_ork_escort_b_tykki_0",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 215,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_escort_b_tykki",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_escort_b_tykki_1": {
  "key": "ark_ork_escort_b_tykki_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_b_tykki",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_tykki_2": {
  "key": "ark_ork_escort_b_tykki_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_b_tykki",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_tykki_3": {
  "key": "ark_ork_escort_b_tykki_3",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_b_tykki",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_tykki_4": {
  "key": "ark_ork_escort_b_tykki_4",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_b_tykki",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_tykki_5": {
  "key": "ark_ork_escort_b_tykki_5",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_b_tykki",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_tykki_6": {
  "key": "ark_ork_escort_b_tykki_6",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "ark_ork_escort_b_tykki",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_escort_b_tykki": {
  "roster": true,
  "key": "__fleet_ark_ork_escort_b_tykki",
  "name": "Orkit · puolet escortteja (Onslaught)",
  "faction": "ork",
  "points": 1170,
  "ships": [
   "ark_ork_escort_b_tykki_0",
   "ark_ork_escort_b_tykki_1",
   "ark_ork_escort_b_tykki_2",
   "ark_ork_escort_b_tykki_3",
   "ark_ork_escort_b_tykki_4",
   "ark_ork_escort_b_tykki_4",
   "ark_ork_escort_b_tykki_4",
   "ark_ork_escort_b_tykki_4",
   "ark_ork_escort_b_tykki_4",
   "ark_ork_escort_b_tykki_5",
   "ark_ork_escort_b_tykki_5",
   "ark_ork_escort_b_tykki_5",
   "ark_ork_escort_b_tykki_5",
   "ark_ork_escort_b_tykki_5",
   "ark_ork_escort_b_tykki_6",
   "ark_ork_escort_b_tykki_6",
   "ark_ork_escort_b_tykki_6",
   "ark_ork_escort_b_tykki_6"
  ],
  "squads": [
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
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
   ]
  ],
  "squadrons": [
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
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
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_escort_b_torp_0": {
  "key": "ark_ork_escort_b_torp_0",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 215,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_escort_b_torp",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_escort_b_torp_1": {
  "key": "ark_ork_escort_b_torp_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_b_torp",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_torp_2": {
  "key": "ark_ork_escort_b_torp_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_b_torp",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_torp_3": {
  "key": "ark_ork_escort_b_torp_3",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_b_torp",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_torp_4": {
  "key": "ark_ork_escort_b_torp_4",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_b_torp",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_torp_5": {
  "key": "ark_ork_escort_b_torp_5",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_b_torp",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_b_torp_6": {
  "key": "ark_ork_escort_b_torp_6",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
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
   "fleet": "ark_ork_escort_b_torp",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_escort_b_torp": {
  "roster": true,
  "key": "__fleet_ark_ork_escort_b_torp",
  "name": "Orkit · puolet escortteja (Ravager)",
  "faction": "ork",
  "points": 1200,
  "ships": [
   "ark_ork_escort_b_torp_0",
   "ark_ork_escort_b_torp_1",
   "ark_ork_escort_b_torp_2",
   "ark_ork_escort_b_torp_3",
   "ark_ork_escort_b_torp_4",
   "ark_ork_escort_b_torp_4",
   "ark_ork_escort_b_torp_4",
   "ark_ork_escort_b_torp_4",
   "ark_ork_escort_b_torp_4",
   "ark_ork_escort_b_torp_5",
   "ark_ork_escort_b_torp_5",
   "ark_ork_escort_b_torp_5",
   "ark_ork_escort_b_torp_5",
   "ark_ork_escort_b_torp_6",
   "ark_ork_escort_b_torp_6",
   "ark_ork_escort_b_torp_6",
   "ark_ork_escort_b_torp_6"
  ],
  "squads": [
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12
   ],
   [
    13,
    14,
    15,
    16
   ]
  ],
  "squadrons": [
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10,
    11,
    12
   ],
   [
    13,
    14,
    15,
    16
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_ork_escort_c_0": {
  "key": "ark_ork_escort_c_0",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_c",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_c_1": {
  "key": "ark_ork_escort_c_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_c",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_c_2": {
  "key": "ark_ork_escort_c_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_c",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_c_3": {
  "key": "ark_ork_escort_c_3",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 155,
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
   "page": 382,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 15,
    "fp": 4
   },
   {
    "id": "w2",
    "name": "Port gunz",
    "fi": "Port gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 2,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w3",
    "name": "Starboard gunz",
    "fi": "Starboard gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 3,
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 0
    }
   },
   {
    "id": "w4",
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "range": 15,
    "fp": 6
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
   "fleet": "ark_ork_escort_c",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_ork_escort_c_4": {
  "key": "ark_ork_escort_c_4",
  "name": "KROOLBOY BATTLESHIP",
  "short": "KROOLBOY BATTLESHIP",
  "type": "Battleship",
  "faction": "ork",
  "points": 330,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 379,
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
    "name": "Prow heavy gunz",
    "fi": "Prow heavy gunz",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 15,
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
     "plus": 2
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
     "plus": 2
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• When Leadership values are generated for the Ork fleet, Kroolboy can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass Kroolboy may not use Come to New Heading special orders. • Kroolboy is equipped with powerful ‘Soopa Enginez’ and may roll 4D6 when making an All Ahead Full special order, as opposed to the 2D6 normally rolled by Ork vessels.",
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_ork_escort_c",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Kroolboy",
   "list": "Orks — Waaagh!",
   "section": "BATTLESHIPS & BATTLEKROOZERS",
   "row": "Kroolboy",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "ark_ork_escort_c_5": {
  "key": "ark_ork_escort_c_5",
  "name": "HAMMER CLASS BATTLEKROOZER",
  "short": "HAMMER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 245,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 10,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 374,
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
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "strDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    }
   },
   {
    "id": "w3",
    "name": "Dorsal launch bays",
    "fi": "Dorsal launch bays",
    "type": "bay",
    "loc": "dorsal",
    "aw": 3,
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
    "id": "w4",
    "name": "Port heavy gunz",
    "fi": "Port heavy gunz",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 4,
    "range": 15,
    "fp": 6
   },
   {
    "id": "w5",
    "name": "Starboard heavy gunz",
    "fi": "Starboard heavy gunz",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 5,
    "range": 15,
    "fp": 6
   },
   {
    "id": "w6",
    "name": "Port gunz battery",
    "fi": "Port gunz battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 6,
    "range": 30,
    "fpDice": {
     "n": 1,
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
    "range": 30,
    "fpDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    }
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "special": "• When Leadership values are generated for the Ork fleet, Hammer class battlekroozers can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass a Hammer class battlekroozer may not use Come to New Heading special orders. • In each turn, these launchas can either fire torpedoes or be used as a bombardment cannon. The launchas must be reloaded using the Reload Ordnance special order after each shot and can only fire if they are loaded.",
  "build": {
   "fleet": "ark_ork_escort_c",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Hammer class battlekroozer",
   "list": "Orks — Waaagh!",
   "section": "BATTLESHIPS & BATTLEKROOZERS",
   "row": "Hammer class battlekroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_ork_escort_c": {
  "roster": true,
  "key": "__fleet_ark_ork_escort_c",
  "name": "Orkit · vain capitaleja",
  "faction": "ork",
  "points": 1195,
  "ships": [
   "ark_ork_escort_c_0",
   "ark_ork_escort_c_1",
   "ark_ork_escort_c_2",
   "ark_ork_escort_c_3",
   "ark_ork_escort_c_4",
   "ark_ork_escort_c_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_nova_1_0": {
  "key": "ark_in_nova_1_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 300,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_nova_1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_nova_1_1": {
  "key": "ark_in_nova_1_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_1_2": {
  "key": "ark_in_nova_1_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_1_3": {
  "key": "ark_in_nova_1_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_1_4": {
  "key": "ark_in_nova_1_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_1_5": {
  "key": "ark_in_nova_1_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_nova_1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_nova_1": {
  "roster": true,
  "key": "__fleet_ark_in_nova_1",
  "name": "IN · Nova Cannon ×1",
  "faction": "imperial",
  "points": 1195,
  "ships": [
   "ark_in_nova_1_0",
   "ark_in_nova_1_1",
   "ark_in_nova_1_2",
   "ark_in_nova_1_3",
   "ark_in_nova_1_4",
   "ark_in_nova_1_5",
   "ark_in_nova_1_5",
   "ark_in_nova_1_5",
   "ark_in_nova_1_5",
   "ark_in_nova_1_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8,
    9
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_nova_2_0": {
  "key": "ark_in_nova_2_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 300,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_nova_2",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_nova_2_1": {
  "key": "ark_in_nova_2_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 200,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_2",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": []
  }
 },
 "ark_in_nova_2_2": {
  "key": "ark_in_nova_2_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_2",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_2_3": {
  "key": "ark_in_nova_2_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_2",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_2_4": {
  "key": "ark_in_nova_2_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_2",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_2_5": {
  "key": "ark_in_nova_2_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_nova_2",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_nova_2": {
  "roster": true,
  "key": "__fleet_ark_in_nova_2",
  "name": "IN · Nova Cannon ×2",
  "faction": "imperial",
  "points": 1180,
  "ships": [
   "ark_in_nova_2_0",
   "ark_in_nova_2_1",
   "ark_in_nova_2_2",
   "ark_in_nova_2_3",
   "ark_in_nova_2_4",
   "ark_in_nova_2_5",
   "ark_in_nova_2_5",
   "ark_in_nova_2_5",
   "ark_in_nova_2_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_nova_3_0": {
  "key": "ark_in_nova_3_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 300,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_nova_3",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_nova_3_1": {
  "key": "ark_in_nova_3_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 200,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_3",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": []
  }
 },
 "ark_in_nova_3_2": {
  "key": "ark_in_nova_3_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 200,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_3",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": []
  }
 },
 "ark_in_nova_3_3": {
  "key": "ark_in_nova_3_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_3",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_3_4": {
  "key": "ark_in_nova_3_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_3",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_3_5": {
  "key": "ark_in_nova_3_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_nova_3",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_nova_3": {
  "roster": true,
  "key": "__fleet_ark_in_nova_3",
  "name": "IN · Nova Cannon ×3",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "ark_in_nova_3_0",
   "ark_in_nova_3_1",
   "ark_in_nova_3_2",
   "ark_in_nova_3_3",
   "ark_in_nova_3_4",
   "ark_in_nova_3_5",
   "ark_in_nova_3_5",
   "ark_in_nova_3_5",
   "ark_in_nova_3_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_nova_4_0": {
  "key": "ark_in_nova_4_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 300,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_nova_4",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_nova_4_1": {
  "key": "ark_in_nova_4_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 200,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_4",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": []
  }
 },
 "ark_in_nova_4_2": {
  "key": "ark_in_nova_4_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 200,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_4",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": []
  }
 },
 "ark_in_nova_4_3": {
  "key": "ark_in_nova_4_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 200,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_4",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a nova cannon at an additional cost of +20 pts (like the Minotaur and the Lord Daros"
   ],
   "upgrades": []
  }
 },
 "ark_in_nova_4_4": {
  "key": "ark_in_nova_4_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_nova_4",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_nova_4_5": {
  "key": "ark_in_nova_4_5",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_nova_4",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_nova_4": {
  "roster": true,
  "key": "__fleet_ark_in_nova_4",
  "name": "IN · Nova Cannon ×4",
  "faction": "imperial",
  "points": 1185,
  "ships": [
   "ark_in_nova_4_0",
   "ark_in_nova_4_1",
   "ark_in_nova_4_2",
   "ark_in_nova_4_3",
   "ark_in_nova_4_4",
   "ark_in_nova_4_5",
   "ark_in_nova_4_5",
   "ark_in_nova_4_5"
  ],
  "squads": [
   [
    5,
    6,
    7
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_torpedo_max_0": {
  "key": "ark_in_torpedo_max_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_torpedo_max",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_torpedo_max_1": {
  "key": "ark_in_torpedo_max_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_torpedo_max",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_max_2": {
  "key": "ark_in_torpedo_max_2",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_max",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace their prow lances with prow torpedoes (Strength 6) at no additional points cost (like Vigilant and Havock)."
   ],
   "upgrades": []
  }
 },
 "ark_in_torpedo_max_3": {
  "key": "ark_in_torpedo_max_3",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_max",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace their prow lances with prow torpedoes (Strength 6) at no additional points cost (like Vigilant and Havock)."
   ],
   "upgrades": []
  }
 },
 "ark_in_torpedo_max_4": {
  "key": "ark_in_torpedo_max_4",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_max",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace their prow lances with prow torpedoes (Strength 6) at no additional points cost (like Vigilant and Havock)."
   ],
   "upgrades": []
  }
 },
 "ark_in_torpedo_max_5": {
  "key": "ark_in_torpedo_max_5",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_max",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace their prow lances with prow torpedoes (Strength 6) at no additional points cost (like Vigilant and Havock)."
   ],
   "upgrades": []
  }
 },
 "ark_in_torpedo_max_6": {
  "key": "ark_in_torpedo_max_6",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_torpedo_max",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_max_7": {
  "key": "ark_in_torpedo_max_7",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_torpedo_max",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_torpedo_max": {
  "roster": true,
  "key": "__fleet_ark_in_torpedo_max",
  "name": "IN · torpedot max",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "ark_in_torpedo_max_0",
   "ark_in_torpedo_max_1",
   "ark_in_torpedo_max_2",
   "ark_in_torpedo_max_3",
   "ark_in_torpedo_max_4",
   "ark_in_torpedo_max_5",
   "ark_in_torpedo_max_6",
   "ark_in_torpedo_max_6",
   "ark_in_torpedo_max_6",
   "ark_in_torpedo_max_6",
   "ark_in_torpedo_max_6",
   "ark_in_torpedo_max_7",
   "ark_in_torpedo_max_7",
   "ark_in_torpedo_max_7",
   "ark_in_torpedo_max_7",
   "ark_in_torpedo_max_7"
  ],
  "squads": [
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ]
  ],
  "squadrons": [
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_torpedo_mid_0": {
  "key": "ark_in_torpedo_mid_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_torpedo_mid",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_torpedo_mid_1": {
  "key": "ark_in_torpedo_mid_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_torpedo_mid",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_mid_2": {
  "key": "ark_in_torpedo_mid_2",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_mid",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_mid_3": {
  "key": "ark_in_torpedo_mid_3",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_mid",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_mid_4": {
  "key": "ark_in_torpedo_mid_4",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_mid",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_mid_5": {
  "key": "ark_in_torpedo_mid_5",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_mid",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_mid_6": {
  "key": "ark_in_torpedo_mid_6",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_torpedo_mid",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_mid_7": {
  "key": "ark_in_torpedo_mid_7",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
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
   "fleet": "ark_in_torpedo_mid",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_torpedo_mid": {
  "roster": true,
  "key": "__fleet_ark_in_torpedo_mid",
  "name": "IN · torpedot keskitaso",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "ark_in_torpedo_mid_0",
   "ark_in_torpedo_mid_1",
   "ark_in_torpedo_mid_2",
   "ark_in_torpedo_mid_3",
   "ark_in_torpedo_mid_4",
   "ark_in_torpedo_mid_5",
   "ark_in_torpedo_mid_6",
   "ark_in_torpedo_mid_6",
   "ark_in_torpedo_mid_6",
   "ark_in_torpedo_mid_6",
   "ark_in_torpedo_mid_6",
   "ark_in_torpedo_mid_7",
   "ark_in_torpedo_mid_7",
   "ark_in_torpedo_mid_7",
   "ark_in_torpedo_mid_7",
   "ark_in_torpedo_mid_7"
  ],
  "squads": [
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ]
  ],
  "squadrons": [
   [
    6,
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_torpedo_min_0": {
  "key": "ark_in_torpedo_min_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_torpedo_min",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_torpedo_min_1": {
  "key": "ark_in_torpedo_min_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_torpedo_min",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_min_2": {
  "key": "ark_in_torpedo_min_2",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_min",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_min_3": {
  "key": "ark_in_torpedo_min_3",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_min",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_min_4": {
  "key": "ark_in_torpedo_min_4",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_min",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_min_5": {
  "key": "ark_in_torpedo_min_5",
  "name": "DAUNTLESS CLASS LIGHT CRUISER",
  "short": "DAUNTLESS",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 110,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 6,
  "turrets": 1,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 77,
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
    "name": "Prow lances",
    "fi": "Prow lances",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 3
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders).",
  "build": {
   "fleet": "ark_in_torpedo_min",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_min_6": {
  "key": "ark_in_torpedo_min_6",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_torpedo_min",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_torpedo_min_7": {
  "key": "ark_in_torpedo_min_7",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "imperial",
  "points": 35,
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
   "page": 82,
   "fleet": "IMPERIAL NAVY",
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
   "fleet": "ark_in_torpedo_min",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Sword class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Sword class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_torpedo_min": {
  "roster": true,
  "key": "__fleet_ark_in_torpedo_min",
  "name": "IN · torpedot min",
  "faction": "imperial",
  "points": 1180,
  "ships": [
   "ark_in_torpedo_min_0",
   "ark_in_torpedo_min_1",
   "ark_in_torpedo_min_2",
   "ark_in_torpedo_min_3",
   "ark_in_torpedo_min_4",
   "ark_in_torpedo_min_5",
   "ark_in_torpedo_min_6",
   "ark_in_torpedo_min_6",
   "ark_in_torpedo_min_6",
   "ark_in_torpedo_min_6",
   "ark_in_torpedo_min_7",
   "ark_in_torpedo_min_7",
   "ark_in_torpedo_min_7",
   "ark_in_torpedo_min_7"
  ],
  "squads": [
   [
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12,
    13
   ]
  ],
  "squadrons": [
   [
    6,
    7,
    8,
    9
   ],
   [
    10,
    11,
    12,
    13
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_lanssi_lanssi_0": {
  "key": "ark_in_lanssi_lanssi_0",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 70,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 4
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 4
   },
   {
    "id": "w2",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_lanssi_lanssi",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Gothic class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_lanssi_lanssi_1": {
  "key": "ark_in_lanssi_lanssi_1",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 70,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 4
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 4
   },
   {
    "id": "w2",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_lanssi",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Gothic class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_lanssi_2": {
  "key": "ark_in_lanssi_lanssi_2",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 70,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 4
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 4
   },
   {
    "id": "w2",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_lanssi",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Gothic class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_lanssi_3": {
  "key": "ark_in_lanssi_lanssi_3",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 70,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 4
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 4
   },
   {
    "id": "w2",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_lanssi",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Gothic class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_lanssi_4": {
  "key": "ark_in_lanssi_lanssi_4",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 70,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 4
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 4
   },
   {
    "id": "w2",
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "speed": 30,
    "str": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_lanssi",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Gothic class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_lanssi_5": {
  "key": "ark_in_lanssi_lanssi_5",
  "name": "FIRESTORM CLASS FRIGATE",
  "short": "FIRESTORM",
  "type": "Escort",
  "faction": "imperial",
  "points": 40,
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
   "page": 79,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow lance",
    "fi": "Prow lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "str": 1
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
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_in_lanssi_lanssi",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_lanssi_lanssi": {
  "roster": true,
  "key": "__fleet_ark_in_lanssi_lanssi",
  "name": "IN · lanssit (Gothic)",
  "faction": "imperial",
  "points": 1160,
  "ships": [
   "ark_in_lanssi_lanssi_0",
   "ark_in_lanssi_lanssi_1",
   "ark_in_lanssi_lanssi_2",
   "ark_in_lanssi_lanssi_3",
   "ark_in_lanssi_lanssi_4",
   "ark_in_lanssi_lanssi_5",
   "ark_in_lanssi_lanssi_5",
   "ark_in_lanssi_lanssi_5",
   "ark_in_lanssi_lanssi_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_lanssi_seka_0": {
  "key": "ark_in_lanssi_seka_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 280,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_lanssi_seka",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_lanssi_seka_1": {
  "key": "ark_in_lanssi_seka_1",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_seka",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_seka_2": {
  "key": "ark_in_lanssi_seka_2",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_seka",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_seka_3": {
  "key": "ark_in_lanssi_seka_3",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_seka",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_seka_4": {
  "key": "ark_in_lanssi_seka_4",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 180,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 71,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 30,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 30,
    "str": 2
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_seka",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_seka_5": {
  "key": "ark_in_lanssi_seka_5",
  "name": "FIRESTORM CLASS FRIGATE",
  "short": "FIRESTORM",
  "type": "Escort",
  "faction": "imperial",
  "points": 40,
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
   "page": 79,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow lance",
    "fi": "Prow lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "str": 1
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
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_in_lanssi_seka",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_lanssi_seka": {
  "roster": true,
  "key": "__fleet_ark_in_lanssi_seka",
  "name": "IN · seka (Lunar)",
  "faction": "imperial",
  "points": 1160,
  "ships": [
   "ark_in_lanssi_seka_0",
   "ark_in_lanssi_seka_1",
   "ark_in_lanssi_seka_2",
   "ark_in_lanssi_seka_3",
   "ark_in_lanssi_seka_4",
   "ark_in_lanssi_seka_5",
   "ark_in_lanssi_seka_5",
   "ark_in_lanssi_seka_5",
   "ark_in_lanssi_seka_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_in_lanssi_patteri_0": {
  "key": "ark_in_lanssi_patteri_0",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 285,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Admiral (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_in_lanssi_patteri",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Admiral (Ld 9)"
  },
  "commander": "Admiral (Ld 9)"
 },
 "ark_in_lanssi_patteri_1": {
  "key": "ark_in_lanssi_patteri_1",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 185,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_patteri",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_patteri_2": {
  "key": "ark_in_lanssi_patteri_2",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 185,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_patteri",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_patteri_3": {
  "key": "ark_in_lanssi_patteri_3",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 185,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_patteri",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_patteri_4": {
  "key": "ark_in_lanssi_patteri_4",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 185,
  "speed": 20,
  "turn": 45,
  "shields": 2,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 69,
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
    "range": 45,
    "fp": 4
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_in_lanssi_patteri",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_in_lanssi_patteri_5": {
  "key": "ark_in_lanssi_patteri_5",
  "name": "FIRESTORM CLASS FRIGATE",
  "short": "FIRESTORM",
  "type": "Escort",
  "faction": "imperial",
  "points": 40,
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
   "page": 79,
   "fleet": "IMPERIAL NAVY",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Prow lance",
    "fi": "Prow lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "str": 1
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
    "fp": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "ark_in_lanssi_patteri",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_in_lanssi_patteri": {
  "roster": true,
  "key": "__fleet_ark_in_lanssi_patteri",
  "name": "IN · patterit (Tyrant)",
  "faction": "imperial",
  "points": 1185,
  "ships": [
   "ark_in_lanssi_patteri_0",
   "ark_in_lanssi_patteri_1",
   "ark_in_lanssi_patteri_2",
   "ark_in_lanssi_patteri_3",
   "ark_in_lanssi_patteri_4",
   "ark_in_lanssi_patteri_5",
   "ark_in_lanssi_patteri_5",
   "ark_in_lanssi_patteri_5",
   "ark_in_lanssi_patteri_5"
  ],
  "squads": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    5,
    6,
    7,
    8
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_lanssi_lanssi_0": {
  "key": "ark_chaos_lanssi_lanssi_0",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
    "range": 45,
    "fp": 4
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
   },
   {
    "id": "w3",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": -1,
    "range": 45,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": -1,
    "range": 45,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_lanssi_lanssi",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its Firepower 10 weapons batteries with Firepower 4 weapons batteries and Strength 2 lance batteries (all 45"
   ],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_lanssi_1": {
  "key": "ark_chaos_lanssi_lanssi_1",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
    "range": 45,
    "fp": 4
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
   },
   {
    "id": "w3",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": -1,
    "range": 45,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": -1,
    "range": 45,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_lanssi_lanssi",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its Firepower 10 weapons batteries with Firepower 4 weapons batteries and Strength 2 lance batteries (all 45"
   ],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_lanssi_2": {
  "key": "ark_chaos_lanssi_lanssi_2",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
    "range": 45,
    "fp": 4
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
   },
   {
    "id": "w3",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": -1,
    "range": 45,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": -1,
    "range": 45,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_lanssi_lanssi",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its Firepower 10 weapons batteries with Firepower 4 weapons batteries and Strength 2 lance batteries (all 45"
   ],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_lanssi_3": {
  "key": "ark_chaos_lanssi_lanssi_3",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
    "range": 45,
    "fp": 4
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
   },
   {
    "id": "w3",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": -1,
    "range": 45,
    "str": 2
   },
   {
    "id": "w4",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": -1,
    "range": 45,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_lanssi_lanssi",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its Firepower 10 weapons batteries with Firepower 4 weapons batteries and Strength 2 lance batteries (all 45"
   ],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_lanssi_4": {
  "key": "ark_chaos_lanssi_lanssi_4",
  "name": "ACHERON CLASS HEAVY CRUISER",
  "short": "ACHERON",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 290,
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
   "page": 275,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 60,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "str": 2
   },
   {
    "id": "w2",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 45,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_lanssi_lanssi",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Acheron class heavy cruiser",
   "list": "Chaos — Incursion",
   "section": "Heavy Cruisers",
   "row": "Acheron class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_lanssi_lanssi_5": {
  "key": "ark_chaos_lanssi_lanssi_5",
  "name": "ACHERON CLASS HEAVY CRUISER",
  "short": "ACHERON",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 190,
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
   "page": 275,
   "fleet": "CHAOS",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Port lance battery",
    "fi": "Port lance battery",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 0,
    "range": 60,
    "str": 2
   },
   {
    "id": "w1",
    "name": "Starboard lance battery",
    "fi": "Starboard lance battery",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 1,
    "range": 60,
    "str": 2
   },
   {
    "id": "w2",
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 2,
    "range": 45,
    "str": 2
   },
   {
    "id": "w3",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 45,
    "fp": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_lanssi_lanssi",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Acheron class heavy cruiser",
   "list": "Chaos — Incursion",
   "section": "Heavy Cruisers",
   "row": "Acheron class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_lanssi_lanssi": {
  "roster": true,
  "key": "__fleet_ark_chaos_lanssi_lanssi",
  "name": "Chaos · lanssit (Murder-lanssi + Acheron)",
  "faction": "chaos",
  "points": 1160,
  "ships": [
   "ark_chaos_lanssi_lanssi_0",
   "ark_chaos_lanssi_lanssi_1",
   "ark_chaos_lanssi_lanssi_2",
   "ark_chaos_lanssi_lanssi_3",
   "ark_chaos_lanssi_lanssi_4",
   "ark_chaos_lanssi_lanssi_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
  }
 },
 "ark_chaos_lanssi_patteri_0": {
  "key": "ark_chaos_lanssi_patteri_0",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
   "fleet": "ark_chaos_lanssi_patteri",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_patteri_1": {
  "key": "ark_chaos_lanssi_patteri_1",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
   "fleet": "ark_chaos_lanssi_patteri",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_patteri_2": {
  "key": "ark_chaos_lanssi_patteri_2",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
   "fleet": "ark_chaos_lanssi_patteri",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_patteri_3": {
  "key": "ark_chaos_lanssi_patteri_3",
  "name": "MURDER CLASS CRUISER",
  "short": "MURDER",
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
   "fleet": "ark_chaos_lanssi_patteri",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Incursion",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "ark_chaos_lanssi_patteri_4": {
  "key": "ark_chaos_lanssi_patteri_4",
  "name": "HADES CLASS HEAVY CRUISER",
  "short": "HADES",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 300,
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
   "page": 274,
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
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "range": 60,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Chaos Warmaster (Ld 9)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "ark_chaos_lanssi_patteri",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Hades class heavy cruiser",
   "list": "Chaos — Incursion",
   "section": "Heavy Cruisers",
   "row": "Hades class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld 9)"
  },
  "commander": "Chaos Warmaster (Ld 9)"
 },
 "ark_chaos_lanssi_patteri_5": {
  "key": "ark_chaos_lanssi_patteri_5",
  "name": "HADES CLASS HEAVY CRUISER",
  "short": "HADES",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 200,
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
   "page": 274,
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
    "name": "Prow lance battery",
    "fi": "Prow lance battery",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "range": 60,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "ark_chaos_lanssi_patteri",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/arkkityypit.builds.js",
   "label": "Hades class heavy cruiser",
   "list": "Chaos — Incursion",
   "section": "Heavy Cruisers",
   "row": "Hades class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_ark_chaos_lanssi_patteri": {
  "roster": true,
  "key": "__fleet_ark_chaos_lanssi_patteri",
  "name": "Chaos · patterit (Murder + Hades)",
  "faction": "chaos",
  "points": 1180,
  "ships": [
   "ark_chaos_lanssi_patteri_0",
   "ark_chaos_lanssi_patteri_1",
   "ark_chaos_lanssi_patteri_2",
   "ark_chaos_lanssi_patteri_3",
   "ark_chaos_lanssi_patteri_4",
   "ark_chaos_lanssi_patteri_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Incursion",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "410306843f92",
   "defs": "tutkimus/listat/arkkityypit.js"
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
