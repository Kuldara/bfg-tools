/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Tuottaja: tools/import_fleet.js (määrittelyt: tutkimus/listat/satunnaiset_1200.json)
   Fleet builder: Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)
   bfg_data.json sha1 a790d8fcb9c2, domain.js sha1 ea2db3f31b54, profiles.generated.js sha1 11dde4e3fae0
   Laivastoja 80: gen_imperial_mix_s1 (1195 p), gen_imperial_carrier_s1 (1155 p), gen_imperial_lance_s1 (1185 p), gen_imperial_torpedo_s1 (1175 p), gen_imperial_brawler30_s1 (1185 p), gen_imperial_escort_s1 (1190 p), gen_imperial_maxhp_s1 (1200 p), gen_imperial_capital_s1 (1200 p), gen_spacemarines_mix_s1 (1185 p), gen_spacemarines_carrier_s1 (1170 p), gen_spacemarines_lance_s1 (1195 p), gen_spacemarines_torpedo_s1 (1175 p), gen_spacemarines_brawler30_s1 (1190 p), gen_spacemarines_escort_s1 (1195 p), gen_spacemarines_maxhp_s1 (1185 p), gen_spacemarines_capital_s1 (1195 p), gen_admech_mix_s1 (1190 p), gen_admech_carrier_s1 (1185 p), gen_admech_lance_s1 (1200 p), gen_admech_torpedo_s1 (1190 p), gen_admech_brawler30_s1 (1195 p), gen_admech_escort_s1 (1150 p), gen_admech_maxhp_s1 (1195 p), gen_admech_capital_s1 (1195 p), gen_chaos_mix_s1 (1170 p), gen_chaos_carrier_s1 (1185 p), gen_chaos_lance_s1 (1175 p), gen_chaos_torpedo_s1 (1190 p), gen_chaos_brawler30_s1 (1195 p), gen_chaos_escort_s1 (1185 p), gen_chaos_maxhp_s1 (1200 p), gen_chaos_capital_s1 (1175 p), gen_ork_mix_s1 (1195 p), gen_ork_carrier_s1 (1165 p), gen_ork_lance_s1 (1195 p), gen_ork_torpedo_s1 (1185 p), gen_ork_brawler30_s1 (1200 p), gen_ork_escort_s1 (1195 p), gen_ork_maxhp_s1 (1175 p), gen_ork_capital_s1 (1190 p), gen_eldar_mix_s1 (1200 p), gen_eldar_carrier_s1 (1200 p), gen_eldar_lance_s1 (1190 p), gen_eldar_torpedo_s1 (1190 p), gen_eldar_brawler30_s1 (1180 p), gen_eldar_escort_s1 (1200 p), gen_eldar_maxhp_s1 (1200 p), gen_eldar_capital_s1 (1200 p), gen_darkeldar_mix_s1 (1200 p), gen_darkeldar_carrier_s1 (1200 p), gen_darkeldar_lance_s1 (1110 p), gen_darkeldar_torpedo_s1 (1110 p), gen_darkeldar_brawler30_s1 (1110 p), gen_darkeldar_escort_s1 (1150 p), gen_darkeldar_maxhp_s1 (1200 p), gen_darkeldar_capital_s1 (1180 p), gen_necron_mix_s1 (1130 p), gen_necron_carrier_s1 (1130 p), gen_necron_lance_s1 (1170 p), gen_necron_torpedo_s1 (1130 p), gen_necron_brawler30_s1 (1185 p), gen_necron_escort_s1 (1185 p), gen_necron_maxhp_s1 (1165 p), gen_necron_capital_s1 (1130 p), gen_tau_mix_s1 (1180 p), gen_tau_carrier_s1 (1155 p), gen_tau_lance_s1 (1195 p), gen_tau_torpedo_s1 (1180 p), gen_tau_brawler30_s1 (1195 p), gen_tau_escort_s1 (1130 p), gen_tau_maxhp_s1 (1200 p), gen_tau_capital_s1 (1180 p), gen_tyranid_mix_s1 (1200 p), gen_tyranid_carrier_s1 (1200 p), gen_tyranid_lance_s1 (1195 p), gen_tyranid_torpedo_s1 (1195 p), gen_tyranid_brawler30_s1 (1195 p), gen_tyranid_escort_s1 (1200 p), gen_tyranid_maxhp_s1 (1200 p), gen_tyranid_capital_s1 (1200 p)
   Lataus: ks. tools/import_fleet.js alkukommentti (BFG_EXTRA_BUILDS / <script>). */
(function (root) {
  'use strict';
  var FILE = "tutkimus/listat/satunnaiset_1200.builds.js";
  var B = {
 "gen_imperial_mix_s1_0": {
  "key": "gen_imperial_mix_s1_0",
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
   "fleet": "gen_imperial_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_mix_s1_1": {
  "key": "gen_imperial_mix_s1_1",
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
   "fleet": "gen_imperial_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_mix_s1_2": {
  "key": "gen_imperial_mix_s1_2",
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
  "build": {
   "fleet": "gen_imperial_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_mix_s1_3": {
  "key": "gen_imperial_mix_s1_3",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 410,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "gen_imperial_mix_s1_4": {
  "key": "gen_imperial_mix_s1_4",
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
   "fleet": "gen_imperial_mix_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_mix_s1_5": {
  "key": "gen_imperial_mix_s1_5",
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
   "fleet": "gen_imperial_mix_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_imperial_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_mix_s1",
  "name": "Imperial Navy — Bastion Fleets · mix · s1",
  "faction": "imperial",
  "points": 1195,
  "ships": [
   "gen_imperial_mix_s1_0",
   "gen_imperial_mix_s1_1",
   "gen_imperial_mix_s1_1",
   "gen_imperial_mix_s1_1",
   "gen_imperial_mix_s1_1",
   "gen_imperial_mix_s1_2",
   "gen_imperial_mix_s1_3",
   "gen_imperial_mix_s1_4",
   "gen_imperial_mix_s1_5",
   "gen_imperial_mix_s1_5",
   "gen_imperial_mix_s1_5",
   "gen_imperial_mix_s1_5",
   "gen_imperial_mix_s1_5"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ],
   [
    8,
    9,
    10,
    11,
    12
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ],
   [
    8,
    9,
    10,
    11,
    12
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_imperial_carrier_s1_0": {
  "key": "gen_imperial_carrier_s1_0",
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
   "fleet": "gen_imperial_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_carrier_s1_1": {
  "key": "gen_imperial_carrier_s1_1",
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
   "fleet": "gen_imperial_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_carrier_s1_2": {
  "key": "gen_imperial_carrier_s1_2",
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
   "fleet": "gen_imperial_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_carrier_s1_3": {
  "key": "gen_imperial_carrier_s1_3",
  "name": "RETRIBUTION CLASS BATTLESHIP",
  "short": "RETRIBUTION",
  "type": "Battleship",
  "faction": "imperial",
  "points": 570,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Retribution class battleship",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Retribution class battleship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "__fleet_gen_imperial_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_carrier_s1",
  "name": "Imperial Navy — Bastion Fleets · carrier · s1",
  "faction": "imperial",
  "points": 1155,
  "ships": [
   "gen_imperial_carrier_s1_0",
   "gen_imperial_carrier_s1_1",
   "gen_imperial_carrier_s1_2",
   "gen_imperial_carrier_s1_3"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_imperial_lance_s1_0": {
  "key": "gen_imperial_lance_s1_0",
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
  "build": {
   "fleet": "gen_imperial_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dauntless class light cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dauntless class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace their prow lances with prow "
   ],
   "upgrades": []
  }
 },
 "gen_imperial_lance_s1_1": {
  "key": "gen_imperial_lance_s1_1",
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
   "fleet": "gen_imperial_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_lance_s1_2": {
  "key": "gen_imperial_lance_s1_2",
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
   "fleet": "gen_imperial_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_lance_s1_3": {
  "key": "gen_imperial_lance_s1_3",
  "name": "OVERLORD CLASS BATTLECRUISER",
  "short": "OVERLORD",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 445,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Overlord class battlecruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Overlord class battlecruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "gen_imperial_lance_s1_4": {
  "key": "gen_imperial_lance_s1_4",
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
   "fleet": "gen_imperial_lance_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_lance_s1_5": {
  "key": "gen_imperial_lance_s1_5",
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
  "build": {
   "fleet": "gen_imperial_lance_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_imperial_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_lance_s1",
  "name": "Imperial Navy — Bastion Fleets · lance · s1",
  "faction": "imperial",
  "points": 1185,
  "ships": [
   "gen_imperial_lance_s1_0",
   "gen_imperial_lance_s1_1",
   "gen_imperial_lance_s1_1",
   "gen_imperial_lance_s1_1",
   "gen_imperial_lance_s1_1",
   "gen_imperial_lance_s1_2",
   "gen_imperial_lance_s1_3",
   "gen_imperial_lance_s1_4",
   "gen_imperial_lance_s1_5"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_imperial_torpedo_s1_0": {
  "key": "gen_imperial_torpedo_s1_0",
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
   "fleet": "gen_imperial_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a no"
   ],
   "upgrades": []
  }
 },
 "gen_imperial_torpedo_s1_1": {
  "key": "gen_imperial_torpedo_s1_1",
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
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_imperial_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 4,
   "note": null,
   "options": [
    "Squadrons can carry experimental long ra"
   ],
   "upgrades": []
  }
 },
 "gen_imperial_torpedo_s1_2": {
  "key": "gen_imperial_torpedo_s1_2",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 445,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dictator class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "gen_imperial_torpedo_s1_3": {
  "key": "gen_imperial_torpedo_s1_3",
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
   "fleet": "gen_imperial_torpedo_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_imperial_torpedo_s1_4": {
  "key": "gen_imperial_torpedo_s1_4",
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
   "fleet": "gen_imperial_torpedo_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Lunar class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a no"
   ],
   "upgrades": []
  }
 },
 "gen_imperial_torpedo_s1_5": {
  "key": "gen_imperial_torpedo_s1_5",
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
   "fleet": "gen_imperial_torpedo_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_imperial_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_torpedo_s1",
  "name": "Imperial Navy — Bastion Fleets · torpedo · s1",
  "faction": "imperial",
  "points": 1175,
  "ships": [
   "gen_imperial_torpedo_s1_0",
   "gen_imperial_torpedo_s1_1",
   "gen_imperial_torpedo_s1_1",
   "gen_imperial_torpedo_s1_1",
   "gen_imperial_torpedo_s1_1",
   "gen_imperial_torpedo_s1_2",
   "gen_imperial_torpedo_s1_3",
   "gen_imperial_torpedo_s1_3",
   "gen_imperial_torpedo_s1_3",
   "gen_imperial_torpedo_s1_4",
   "gen_imperial_torpedo_s1_5",
   "gen_imperial_torpedo_s1_5",
   "gen_imperial_torpedo_s1_5",
   "gen_imperial_torpedo_s1_5"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ],
   [
    6,
    7,
    8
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
    1,
    2,
    3,
    4
   ],
   [
    6,
    7,
    8
   ],
   [
    10,
    11,
    12,
    13
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_imperial_brawler30_s1_0": {
  "key": "gen_imperial_brawler30_s1_0",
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
  "build": {
   "fleet": "gen_imperial_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_brawler30_s1_1": {
  "key": "gen_imperial_brawler30_s1_1",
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
   "fleet": "gen_imperial_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_brawler30_s1_2": {
  "key": "gen_imperial_brawler30_s1_2",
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
   "fleet": "gen_imperial_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_brawler30_s1_3": {
  "key": "gen_imperial_brawler30_s1_3",
  "name": "AVENGER CLASS GRAND CRUISER",
  "short": "AVENGER",
  "type": "Grand Cruiser",
  "faction": "imperial",
  "points": 425,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Avenger class grand cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Battleships",
   "row": "Avenger class grand cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "gen_imperial_brawler30_s1_4": {
  "key": "gen_imperial_brawler30_s1_4",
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
  "build": {
   "fleet": "gen_imperial_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_brawler30_s1_5": {
  "key": "gen_imperial_brawler30_s1_5",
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
  "build": {
   "fleet": "gen_imperial_brawler30_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_brawler30_s1_6": {
  "key": "gen_imperial_brawler30_s1_6",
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
  "build": {
   "fleet": "gen_imperial_brawler30_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_imperial_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_brawler30_s1",
  "name": "Imperial Navy — Bastion Fleets · brawler30 · s1",
  "faction": "imperial",
  "points": 1185,
  "ships": [
   "gen_imperial_brawler30_s1_0",
   "gen_imperial_brawler30_s1_1",
   "gen_imperial_brawler30_s1_1",
   "gen_imperial_brawler30_s1_1",
   "gen_imperial_brawler30_s1_1",
   "gen_imperial_brawler30_s1_2",
   "gen_imperial_brawler30_s1_3",
   "gen_imperial_brawler30_s1_4",
   "gen_imperial_brawler30_s1_5",
   "gen_imperial_brawler30_s1_6"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_imperial_escort_s1_0": {
  "key": "gen_imperial_escort_s1_0",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_imperial_escort_s1_1": {
  "key": "gen_imperial_escort_s1_1",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_escort_s1_2": {
  "key": "gen_imperial_escort_s1_2",
  "name": "FIRESTORM CLASS FRIGATE",
  "short": "FIRESTORM",
  "type": "Escort",
  "faction": "imperial",
  "points": 265,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "gen_imperial_escort_s1_2_1": {
  "key": "gen_imperial_escort_s1_2_1",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_imperial_escort_s1_3": {
  "key": "gen_imperial_escort_s1_3",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_imperial_escort_s1_4": {
  "key": "gen_imperial_escort_s1_4",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_imperial_escort_s1_5": {
  "key": "gen_imperial_escort_s1_5",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_imperial_escort_s1_6": {
  "key": "gen_imperial_escort_s1_6",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_escort_s1_7": {
  "key": "gen_imperial_escort_s1_7",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cobra class destroyer",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Cobra class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_imperial_escort_s1_8": {
  "key": "gen_imperial_escort_s1_8",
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
   "fleet": "gen_imperial_escort_s1",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm class frigate",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "ESCORTS",
   "row": "Firestorm class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_imperial_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_escort_s1",
  "name": "Imperial Navy — Bastion Fleets · escort · s1",
  "faction": "imperial",
  "points": 1190,
  "ships": [
   "gen_imperial_escort_s1_0",
   "gen_imperial_escort_s1_0",
   "gen_imperial_escort_s1_0",
   "gen_imperial_escort_s1_0",
   "gen_imperial_escort_s1_1",
   "gen_imperial_escort_s1_1",
   "gen_imperial_escort_s1_2",
   "gen_imperial_escort_s1_2_1",
   "gen_imperial_escort_s1_3",
   "gen_imperial_escort_s1_3",
   "gen_imperial_escort_s1_3",
   "gen_imperial_escort_s1_4",
   "gen_imperial_escort_s1_4",
   "gen_imperial_escort_s1_5",
   "gen_imperial_escort_s1_5",
   "gen_imperial_escort_s1_5",
   "gen_imperial_escort_s1_6",
   "gen_imperial_escort_s1_6",
   "gen_imperial_escort_s1_6",
   "gen_imperial_escort_s1_6",
   "gen_imperial_escort_s1_6",
   "gen_imperial_escort_s1_7",
   "gen_imperial_escort_s1_7",
   "gen_imperial_escort_s1_7",
   "gen_imperial_escort_s1_7",
   "gen_imperial_escort_s1_8",
   "gen_imperial_escort_s1_8"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5
   ],
   [
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
    11,
    12
   ],
   [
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
    24
   ],
   [
    25,
    26
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5
   ],
   [
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
    11,
    12
   ],
   [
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
    24
   ],
   [
    25,
    26
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_imperial_maxhp_s1_0": {
  "key": "gen_imperial_maxhp_s1_0",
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
   "fleet": "gen_imperial_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_maxhp_s1_1": {
  "key": "gen_imperial_maxhp_s1_1",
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
   "fleet": "gen_imperial_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_maxhp_s1_2": {
  "key": "gen_imperial_maxhp_s1_2",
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
  "build": {
   "fleet": "gen_imperial_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_maxhp_s1_3": {
  "key": "gen_imperial_maxhp_s1_3",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 410,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "gen_imperial_maxhp_s1_4": {
  "key": "gen_imperial_maxhp_s1_4",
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
   "fleet": "gen_imperial_maxhp_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_maxhp_s1_5": {
  "key": "gen_imperial_maxhp_s1_5",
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
  "build": {
   "fleet": "gen_imperial_maxhp_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_maxhp_s1_6": {
  "key": "gen_imperial_maxhp_s1_6",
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
   "fleet": "gen_imperial_maxhp_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_imperial_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_maxhp_s1",
  "name": "Imperial Navy — Bastion Fleets · maxhp · s1",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "gen_imperial_maxhp_s1_0",
   "gen_imperial_maxhp_s1_1",
   "gen_imperial_maxhp_s1_1",
   "gen_imperial_maxhp_s1_1",
   "gen_imperial_maxhp_s1_1",
   "gen_imperial_maxhp_s1_2",
   "gen_imperial_maxhp_s1_3",
   "gen_imperial_maxhp_s1_4",
   "gen_imperial_maxhp_s1_5",
   "gen_imperial_maxhp_s1_6",
   "gen_imperial_maxhp_s1_6"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ],
   [
    9,
    10
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ],
   [
    9,
    10
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_imperial_capital_s1_0": {
  "key": "gen_imperial_capital_s1_0",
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
   "fleet": "gen_imperial_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_capital_s1_1": {
  "key": "gen_imperial_capital_s1_1",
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
   "fleet": "gen_imperial_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_capital_s1_2": {
  "key": "gen_imperial_capital_s1_2",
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
  "build": {
   "fleet": "gen_imperial_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_capital_s1_3": {
  "key": "gen_imperial_capital_s1_3",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "imperial",
  "points": 410,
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
  "ldFixed": 10,
  "cmd": {
   "title": "Solar Admiral (Ld 10)",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_imperial_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Imperial Navy — Bastion Fleets",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Solar Admiral (Ld 10)"
  },
  "commander": "Solar Admiral (Ld 10)"
 },
 "gen_imperial_capital_s1_4": {
  "key": "gen_imperial_capital_s1_4",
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
   "fleet": "gen_imperial_capital_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_capital_s1_5": {
  "key": "gen_imperial_capital_s1_5",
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
  "build": {
   "fleet": "gen_imperial_capital_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_imperial_capital_s1_6": {
  "key": "gen_imperial_capital_s1_6",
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
   "fleet": "gen_imperial_capital_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_imperial_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_imperial_capital_s1",
  "name": "Imperial Navy — Bastion Fleets · capital · s1",
  "faction": "imperial",
  "points": 1200,
  "ships": [
   "gen_imperial_capital_s1_0",
   "gen_imperial_capital_s1_1",
   "gen_imperial_capital_s1_1",
   "gen_imperial_capital_s1_1",
   "gen_imperial_capital_s1_1",
   "gen_imperial_capital_s1_2",
   "gen_imperial_capital_s1_3",
   "gen_imperial_capital_s1_4",
   "gen_imperial_capital_s1_5",
   "gen_imperial_capital_s1_6",
   "gen_imperial_capital_s1_6"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ],
   [
    9,
    10
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ],
   [
    9,
    10
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Imperial Navy — Bastion Fleets",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_mix_s1_0": {
  "key": "gen_spacemarines_mix_s1_0",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 525,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_mix_s1_1": {
  "key": "gen_spacemarines_mix_s1_1",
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
  "build": {
   "fleet": "gen_spacemarines_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_mix_s1_2": {
  "key": "gen_spacemarines_mix_s1_2",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 425,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "build": {
   "fleet": "gen_spacemarines_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_mix_s1_3": {
  "key": "gen_spacemarines_mix_s1_3",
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
   "fleet": "gen_spacemarines_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_spacemarines_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_mix_s1",
  "name": "Space Marines — Crusade · mix · s1",
  "faction": "spacemarines",
  "points": 1185,
  "ships": [
   "gen_spacemarines_mix_s1_0",
   "gen_spacemarines_mix_s1_1",
   "gen_spacemarines_mix_s1_2",
   "gen_spacemarines_mix_s1_3",
   "gen_spacemarines_mix_s1_3"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_carrier_s1_0": {
  "key": "gen_spacemarines_carrier_s1_0",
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
  "build": {
   "fleet": "gen_spacemarines_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_carrier_s1_1": {
  "key": "gen_spacemarines_carrier_s1_1",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 525,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_carrier_s1_2": {
  "key": "gen_spacemarines_carrier_s1_2",
  "name": "EMPEROR CLASS BATTLESHIP",
  "short": "EMPEROR",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 400,
  "speed": 15,
  "turn": 45,
  "shields": 4,
  "hits": 12,
  "turrets": 5,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 53,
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
    "range": 60,
    "fp": 6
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
     "thunderhawk"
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
     "thunderhawk"
    ]
   },
   {
    "id": "w4",
    "name": "Dorsal weapons battery",
    "fi": "Dorsal weapons battery",
    "type": "battery",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 60,
    "fp": 5
   },
   {
    "id": "w5",
    "name": "Prow weapons battery",
    "fi": "Prow weapons battery",
    "type": "battery",
    "loc": "prow",
    "arc": "LFR",
    "aw": 5,
    "range": 60,
    "fp": 5
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 4
  },
  "build": {
   "fleet": "gen_spacemarines_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Venerable battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Venerable battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_carrier_s1_3": {
  "key": "gen_spacemarines_carrier_s1_3",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 50,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_spacemarines_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_spacemarines_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_carrier_s1",
  "name": "Space Marines — Crusade · carrier · s1",
  "faction": "spacemarines",
  "points": 1170,
  "ships": [
   "gen_spacemarines_carrier_s1_0",
   "gen_spacemarines_carrier_s1_1",
   "gen_spacemarines_carrier_s1_2",
   "gen_spacemarines_carrier_s1_3",
   "gen_spacemarines_carrier_s1_3"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_lance_s1_0": {
  "key": "gen_spacemarines_lance_s1_0",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 525,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_lance_s1_1": {
  "key": "gen_spacemarines_lance_s1_1",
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
  "build": {
   "fleet": "gen_spacemarines_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_lance_s1_2": {
  "key": "gen_spacemarines_lance_s1_2",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 425,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "build": {
   "fleet": "gen_spacemarines_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_lance_s1_3": {
  "key": "gen_spacemarines_lance_s1_3",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 50,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_spacemarines_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_spacemarines_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_lance_s1",
  "name": "Space Marines — Crusade · lance · s1",
  "faction": "spacemarines",
  "points": 1195,
  "ships": [
   "gen_spacemarines_lance_s1_0",
   "gen_spacemarines_lance_s1_1",
   "gen_spacemarines_lance_s1_2",
   "gen_spacemarines_lance_s1_3",
   "gen_spacemarines_lance_s1_3"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_torpedo_s1_0": {
  "key": "gen_spacemarines_torpedo_s1_0",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 525,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_torpedo_s1_1": {
  "key": "gen_spacemarines_torpedo_s1_1",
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
  "build": {
   "fleet": "gen_spacemarines_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_torpedo_s1_2": {
  "key": "gen_spacemarines_torpedo_s1_2",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 425,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "build": {
   "fleet": "gen_spacemarines_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_torpedo_s1_3": {
  "key": "gen_spacemarines_torpedo_s1_3",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 40,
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
   "fleet": "gen_spacemarines_torpedo_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter class Destroyer",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Hunter class Destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_spacemarines_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_torpedo_s1",
  "name": "Space Marines — Crusade · torpedo · s1",
  "faction": "spacemarines",
  "points": 1175,
  "ships": [
   "gen_spacemarines_torpedo_s1_0",
   "gen_spacemarines_torpedo_s1_1",
   "gen_spacemarines_torpedo_s1_2",
   "gen_spacemarines_torpedo_s1_3",
   "gen_spacemarines_torpedo_s1_3"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_brawler30_s1_0": {
  "key": "gen_spacemarines_brawler30_s1_0",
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
  "build": {
   "fleet": "gen_spacemarines_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_brawler30_s1_1": {
  "key": "gen_spacemarines_brawler30_s1_1",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 265,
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
    "name": "Prow lance",
    "fi": "Prow lance",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for strength",
    "May replace its prow bombardment cannon "
   ],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_brawler30_s1_2": {
  "key": "gen_spacemarines_brawler30_s1_2",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 50,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_spacemarines_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_brawler30_s1_3": {
  "key": "gen_spacemarines_brawler30_s1_3",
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
  "build": {
   "fleet": "gen_spacemarines_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_brawler30_s1_4": {
  "key": "gen_spacemarines_brawler30_s1_4",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 165,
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
    "name": "Prow lance",
    "fi": "Prow lance",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_spacemarines_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its launch bays for strength",
    "May replace its prow bombardment cannon "
   ],
   "upgrades": []
  }
 },
 "gen_spacemarines_brawler30_s1_5": {
  "key": "gen_spacemarines_brawler30_s1_5",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 50,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_spacemarines_brawler30_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_brawler30_s1_6": {
  "key": "gen_spacemarines_brawler30_s1_6",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 40,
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
   "fleet": "gen_spacemarines_brawler30_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter class Destroyer",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Hunter class Destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_spacemarines_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_brawler30_s1",
  "name": "Space Marines — Crusade · brawler30 · s1",
  "faction": "spacemarines",
  "points": 1190,
  "ships": [
   "gen_spacemarines_brawler30_s1_0",
   "gen_spacemarines_brawler30_s1_1",
   "gen_spacemarines_brawler30_s1_2",
   "gen_spacemarines_brawler30_s1_2",
   "gen_spacemarines_brawler30_s1_3",
   "gen_spacemarines_brawler30_s1_4",
   "gen_spacemarines_brawler30_s1_5",
   "gen_spacemarines_brawler30_s1_5",
   "gen_spacemarines_brawler30_s1_5",
   "gen_spacemarines_brawler30_s1_5",
   "gen_spacemarines_brawler30_s1_5",
   "gen_spacemarines_brawler30_s1_6",
   "gen_spacemarines_brawler30_s1_6",
   "gen_spacemarines_brawler30_s1_6"
  ],
  "squads": [
   [
    2,
    3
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
    13
   ]
  ],
  "squadrons": [
   [
    2,
    3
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
    13
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_escort_s1_0": {
  "key": "gen_spacemarines_escort_s1_0",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 40,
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter class Destroyer",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Hunter class Destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_escort_s1_1": {
  "key": "gen_spacemarines_escort_s1_1",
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gladius class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Gladius class Frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_escort_s1_2": {
  "key": "gen_spacemarines_escort_s1_2",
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gladius class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Gladius class Frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_escort_s1_3": {
  "key": "gen_spacemarines_escort_s1_3",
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_escort_s1_4": {
  "key": "gen_spacemarines_escort_s1_4",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 40,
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter class Destroyer",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Hunter class Destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_escort_s1_5": {
  "key": "gen_spacemarines_escort_s1_5",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 150,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_escort_s1_5_1": {
  "key": "gen_spacemarines_escort_s1_5_1",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 50,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_escort_s1_6": {
  "key": "gen_spacemarines_escort_s1_6",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 40,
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter class Destroyer",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Hunter class Destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_escort_s1_7": {
  "key": "gen_spacemarines_escort_s1_7",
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
   "fleet": "gen_spacemarines_escort_s1",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_spacemarines_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_escort_s1",
  "name": "Space Marines — Crusade · escort · s1",
  "faction": "spacemarines",
  "points": 1195,
  "ships": [
   "gen_spacemarines_escort_s1_0",
   "gen_spacemarines_escort_s1_0",
   "gen_spacemarines_escort_s1_0",
   "gen_spacemarines_escort_s1_0",
   "gen_spacemarines_escort_s1_1",
   "gen_spacemarines_escort_s1_1",
   "gen_spacemarines_escort_s1_1",
   "gen_spacemarines_escort_s1_1",
   "gen_spacemarines_escort_s1_2",
   "gen_spacemarines_escort_s1_2",
   "gen_spacemarines_escort_s1_2",
   "gen_spacemarines_escort_s1_3",
   "gen_spacemarines_escort_s1_3",
   "gen_spacemarines_escort_s1_4",
   "gen_spacemarines_escort_s1_4",
   "gen_spacemarines_escort_s1_4",
   "gen_spacemarines_escort_s1_5",
   "gen_spacemarines_escort_s1_5_1",
   "gen_spacemarines_escort_s1_5_1",
   "gen_spacemarines_escort_s1_5_1",
   "gen_spacemarines_escort_s1_6",
   "gen_spacemarines_escort_s1_6",
   "gen_spacemarines_escort_s1_6",
   "gen_spacemarines_escort_s1_7",
   "gen_spacemarines_escort_s1_7"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
    11,
    12
   ],
   [
    13,
    14,
    15
   ],
   [
    16,
    17,
    18,
    19
   ],
   [
    20,
    21,
    22
   ],
   [
    23,
    24
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
    11,
    12
   ],
   [
    13,
    14,
    15
   ],
   [
    16,
    17,
    18,
    19
   ],
   [
    20,
    21,
    22
   ],
   [
    23,
    24
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_maxhp_s1_0": {
  "key": "gen_spacemarines_maxhp_s1_0",
  "name": "STRIKE CRUISER",
  "short": "STRIKE CRUISER",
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
  "build": {
   "fleet": "gen_spacemarines_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Strike cruisers",
   "list": "Space Marines — Crusade",
   "section": "Cruisers",
   "row": "Strike cruisers",
   "hulls": 1,
   "note": null,
   "options": [
    "May take an additional shield for +15 po"
   ],
   "upgrades": []
  }
 },
 "gen_spacemarines_maxhp_s1_1": {
  "key": "gen_spacemarines_maxhp_s1_1",
  "name": "ARMAGEDDON CLASS BATTLECRUISER",
  "short": "ARMAGEDDON",
  "type": "Cruiser",
  "faction": "spacemarines",
  "points": 270,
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
  "build": {
   "fleet": "gen_spacemarines_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Venerable battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Venerable battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_maxhp_s1_2": {
  "key": "gen_spacemarines_maxhp_s1_2",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 50,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_spacemarines_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_maxhp_s1_3": {
  "key": "gen_spacemarines_maxhp_s1_3",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 525,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_maxhp_s1_4": {
  "key": "gen_spacemarines_maxhp_s1_4",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 40,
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
   "fleet": "gen_spacemarines_maxhp_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter class Destroyer",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Hunter class Destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_spacemarines_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_maxhp_s1",
  "name": "Space Marines — Crusade · maxhp · s1",
  "faction": "spacemarines",
  "points": 1185,
  "ships": [
   "gen_spacemarines_maxhp_s1_0",
   "gen_spacemarines_maxhp_s1_1",
   "gen_spacemarines_maxhp_s1_2",
   "gen_spacemarines_maxhp_s1_2",
   "gen_spacemarines_maxhp_s1_2",
   "gen_spacemarines_maxhp_s1_3",
   "gen_spacemarines_maxhp_s1_4",
   "gen_spacemarines_maxhp_s1_4"
  ],
  "squads": [
   [
    2,
    3,
    4
   ],
   [
    6,
    7
   ]
  ],
  "squadrons": [
   [
    2,
    3,
    4
   ],
   [
    6,
    7
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_spacemarines_capital_s1_0": {
  "key": "gen_spacemarines_capital_s1_0",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 525,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "ldFixed": 10,
  "cmd": {
   "title": "Master of the Fleet (Ld 10)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_spacemarines_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Master of the Fleet (Ld 10)"
  },
  "commander": "Master of the Fleet (Ld 10)"
 },
 "gen_spacemarines_capital_s1_1": {
  "key": "gen_spacemarines_capital_s1_1",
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
  "build": {
   "fleet": "gen_spacemarines_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_spacemarines_capital_s1_2": {
  "key": "gen_spacemarines_capital_s1_2",
  "name": "BATTLE BARGE",
  "short": "BATTLE BARGE",
  "type": "Battleship",
  "faction": "spacemarines",
  "points": 425,
  "speed": 20,
  "turn": 45,
  "shields": 3,
  "hits": 12,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 104,
   "fleet": "SPACE MARINES",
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
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 2,
    "bays": 3,
    "craft": [
     "thunderhawk"
    ]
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
   },
   {
    "id": "w4",
    "name": "Dorsal bombardment cannon",
    "fi": "Dorsal bombardment cannon",
    "type": "bombardment",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 4,
    "range": 30,
    "fp": 8
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "build": {
   "fleet": "gen_spacemarines_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Battle barge",
   "list": "Space Marines — Crusade",
   "section": "Battle Barges",
   "row": "Battle barge",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_spacemarines_capital_s1_3": {
  "key": "gen_spacemarines_capital_s1_3",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "spacemarines",
  "points": 50,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_spacemarines_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova class Frigate",
   "list": "Space Marines — Crusade",
   "section": "ESCORTS",
   "row": "Nova class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_spacemarines_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_spacemarines_capital_s1",
  "name": "Space Marines — Crusade · capital · s1",
  "faction": "spacemarines",
  "points": 1195,
  "ships": [
   "gen_spacemarines_capital_s1_0",
   "gen_spacemarines_capital_s1_1",
   "gen_spacemarines_capital_s1_2",
   "gen_spacemarines_capital_s1_3",
   "gen_spacemarines_capital_s1_3"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Space Marines — Crusade",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_mix_s1_0": {
  "key": "gen_admech_mix_s1_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 215,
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
  "build": {
   "fleet": "gen_admech_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Lunar class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_mix_s1_1": {
  "key": "gen_admech_mix_s1_1",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 455,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batt"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ],
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_mix_s1_2": {
  "key": "gen_admech_mix_s1_2",
  "name": "GLADIUS CLASS FRIGATE",
  "short": "GLADIUS",
  "type": "Escort",
  "faction": "admech",
  "points": 45,
  "speed": 30,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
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
   "fleet": "gen_admech_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gladius Class Frigate",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Gladius Class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "+1 turret (escort squadron)"
   ]
  }
 },
 "gen_admech_mix_s1_3": {
  "key": "gen_admech_mix_s1_3",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "admech",
  "points": 215,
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
   },
   {
    "id": "w3",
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
  "build": {
   "fleet": "gen_admech_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gothic class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_mix_s1_4": {
  "key": "gen_admech_mix_s1_4",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "admech",
  "points": 215,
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
   },
   {
    "id": "w3",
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
  "build": {
   "fleet": "gen_admech_mix_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gothic class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "__fleet_gen_admech_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_mix_s1",
  "name": "Adeptus Mechanicus — Explorator · mix · s1",
  "faction": "admech",
  "points": 1190,
  "ships": [
   "gen_admech_mix_s1_0",
   "gen_admech_mix_s1_1",
   "gen_admech_mix_s1_2",
   "gen_admech_mix_s1_2",
   "gen_admech_mix_s1_3",
   "gen_admech_mix_s1_4"
  ],
  "squads": [
   [
    2,
    3
   ]
  ],
  "squadrons": [
   [
    2,
    3
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[moottori] TYRANT CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_carrier_s1_0": {
  "key": "gen_admech_carrier_s1_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 215,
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
  "build": {
   "fleet": "gen_admech_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Lunar class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_carrier_s1_1": {
  "key": "gen_admech_carrier_s1_1",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 480,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dictator class cruiser",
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
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_carrier_s1_2": {
  "key": "gen_admech_carrier_s1_2",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 255,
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
  "build": {
   "fleet": "gen_admech_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dictator class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_carrier_s1_3": {
  "key": "gen_admech_carrier_s1_3",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "admech",
  "points": 235,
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "min": 30,
    "range": 150
   },
   {
    "id": "w3",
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
  "build": {
   "fleet": "gen_admech_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gothic class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery",
    "Nova Cannon instead of prow torpedoes"
   ]
  }
 },
 "__fleet_gen_admech_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_carrier_s1",
  "name": "Adeptus Mechanicus — Explorator · carrier · s1",
  "faction": "admech",
  "points": 1185,
  "ships": [
   "gen_admech_carrier_s1_0",
   "gen_admech_carrier_s1_1",
   "gen_admech_carrier_s1_2",
   "gen_admech_carrier_s1_3"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[moottori] DICTATOR CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_lance_s1_0": {
  "key": "gen_admech_lance_s1_0",
  "name": "ENDURANCE CLASS LIGHT CRUISER",
  "short": "ENDURANCE",
  "type": "Cruiser",
  "faction": "admech",
  "points": 125,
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
   "page": 74,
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
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "build": {
   "fleet": "gen_admech_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endurance class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endurance class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Dorsal lance instead of prow torpedoes"
   ]
  }
 },
 "gen_admech_lance_s1_1": {
  "key": "gen_admech_lance_s1_1",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "admech",
  "points": 440,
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
   },
   {
    "id": "w3",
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
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gothic class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ],
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_lance_s1_2": {
  "key": "gen_admech_lance_s1_2",
  "name": "GOTHIC CLASS CRUISER",
  "short": "GOTHIC",
  "type": "Cruiser",
  "faction": "admech",
  "points": 215,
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
   },
   {
    "id": "w3",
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
  "build": {
   "fleet": "gen_admech_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Gothic class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Gothic class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_lance_s1_3": {
  "key": "gen_admech_lance_s1_3",
  "name": "NOVA CLASS FRIGATE",
  "short": "NOVA",
  "type": "Escort",
  "faction": "admech",
  "points": 45,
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
   "page": 107,
   "fleet": "SPACE MARINES",
   "turretLabel": "TURRETS"
  },
  "configurable": false,
  "weapons": [
   {
    "id": "w0",
    "name": "Lance battery",
    "fi": "Lance battery",
    "type": "lance",
    "loc": "hull",
    "arc": "LFR",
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
   "fleet": "gen_admech_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nova Class Frigate",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Nova Class Frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_admech_lance_s1_4": {
  "key": "gen_admech_lance_s1_4",
  "name": "ENDURANCE CLASS LIGHT CRUISER",
  "short": "ENDURANCE",
  "type": "Cruiser",
  "faction": "admech",
  "points": 125,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 74,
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
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "build": {
   "fleet": "gen_admech_lance_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endurance class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endurance class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for n"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Dorsal lance instead of prow torpedoes"
   ]
  }
 },
 "gen_admech_lance_s1_5": {
  "key": "gen_admech_lance_s1_5",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
  "type": "Escort",
  "faction": "admech",
  "points": 35,
  "speed": 30,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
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
   "fleet": "gen_admech_lance_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cobra Class Destroyer",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Cobra Class Destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "+1 turret (escort squadron)"
   ]
  }
 },
 "gen_admech_lance_s1_6": {
  "key": "gen_admech_lance_s1_6",
  "name": "FIRESTORM CLASS FRIGATE",
  "short": "FIRESTORM",
  "type": "Escort",
  "faction": "admech",
  "points": 45,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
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
   "fleet": "gen_admech_lance_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm Class Frigate",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Firestorm Class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "+1 turret (escort squadron)"
   ]
  }
 },
 "__fleet_gen_admech_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_lance_s1",
  "name": "Adeptus Mechanicus — Explorator · lance · s1",
  "faction": "admech",
  "points": 1200,
  "ships": [
   "gen_admech_lance_s1_0",
   "gen_admech_lance_s1_1",
   "gen_admech_lance_s1_2",
   "gen_admech_lance_s1_3",
   "gen_admech_lance_s1_3",
   "gen_admech_lance_s1_3",
   "gen_admech_lance_s1_4",
   "gen_admech_lance_s1_5",
   "gen_admech_lance_s1_5",
   "gen_admech_lance_s1_6",
   "gen_admech_lance_s1_6"
  ],
  "squads": [
   [
    3,
    4,
    5
   ],
   [
    7,
    8
   ],
   [
    9,
    10
   ]
  ],
  "squadrons": [
   [
    3,
    4,
    5
   ],
   [
    7,
    8
   ],
   [
    9,
    10
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[moottori] GOTHIC CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_torpedo_s1_0": {
  "key": "gen_admech_torpedo_s1_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 235,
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
  "build": {
   "fleet": "gen_admech_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Lunar class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a no"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_torpedo_s1_1": {
  "key": "gen_admech_torpedo_s1_1",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 475,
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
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
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batt",
    "Can replace its prow torpedoes with a no"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ],
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_torpedo_s1_2": {
  "key": "gen_admech_torpedo_s1_2",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 240,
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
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
  "build": {
   "fleet": "gen_admech_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a no"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_torpedo_s1_3": {
  "key": "gen_admech_torpedo_s1_3",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 240,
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
    "name": "Prow nova cannon",
    "fi": "Prow nova cannon",
    "type": "nova",
    "loc": "prow",
    "arc": "F",
    "aw": 4,
    "min": 30,
    "range": 150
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
  "build": {
   "fleet": "gen_admech_torpedo_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its prow torpedoes with a no"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "__fleet_gen_admech_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_torpedo_s1",
  "name": "Adeptus Mechanicus — Explorator · torpedo · s1",
  "faction": "admech",
  "points": 1190,
  "ships": [
   "gen_admech_torpedo_s1_0",
   "gen_admech_torpedo_s1_1",
   "gen_admech_torpedo_s1_2",
   "gen_admech_torpedo_s1_3"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[moottori] TYRANT CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_brawler30_s1_0": {
  "key": "gen_admech_brawler30_s1_0",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 125,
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
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "build": {
   "fleet": "gen_admech_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endeavour class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Dorsal lance instead of prow torpedoes"
   ]
  }
 },
 "gen_admech_brawler30_s1_1": {
  "key": "gen_admech_brawler30_s1_1",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 490,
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
    "aw": -1,
    "range": 60,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dictator class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery",
    "Plasma-boosted batteries"
   ],
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_brawler30_s1_2": {
  "key": "gen_admech_brawler30_s1_2",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 265,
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
    "aw": -1,
    "range": 60,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "build": {
   "fleet": "gen_admech_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dictator class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery",
    "Plasma-boosted batteries"
   ]
  }
 },
 "gen_admech_brawler30_s1_3": {
  "key": "gen_admech_brawler30_s1_3",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 255,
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
  "build": {
   "fleet": "gen_admech_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dictator class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_brawler30_s1_4": {
  "key": "gen_admech_brawler30_s1_4",
  "name": "COBRA CLASS DESTROYER",
  "short": "COBRA",
  "type": "Escort",
  "faction": "admech",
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
   "fleet": "gen_admech_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cobra Class Destroyer",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Cobra Class Destroyer",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_admech_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_brawler30_s1",
  "name": "Adeptus Mechanicus — Explorator · brawler30 · s1",
  "faction": "admech",
  "points": 1195,
  "ships": [
   "gen_admech_brawler30_s1_0",
   "gen_admech_brawler30_s1_1",
   "gen_admech_brawler30_s1_2",
   "gen_admech_brawler30_s1_3",
   "gen_admech_brawler30_s1_4",
   "gen_admech_brawler30_s1_4"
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
  "rerolls": 2,
  "note": null,
  "notes": [
   "[moottori] DICTATOR CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_escort_s1_0": {
  "key": "gen_admech_escort_s1_0",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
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
   "fleet": "gen_admech_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter Class Destroyer",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Hunter Class Destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_admech_escort_s1_1": {
  "key": "gen_admech_escort_s1_1",
  "name": "SWORD CLASS FRIGATE",
  "short": "SWORD",
  "type": "Escort",
  "faction": "admech",
  "points": 40,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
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
   "fleet": "gen_admech_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Sword Class Frigate",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Sword Class Frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "+1 turret (escort squadron)"
   ]
  }
 },
 "gen_admech_escort_s1_2": {
  "key": "gen_admech_escort_s1_2",
  "name": "FIRESTORM CLASS FRIGATE",
  "short": "FIRESTORM",
  "type": "Escort",
  "faction": "admech",
  "points": 45,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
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
   "fleet": "gen_admech_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Firestorm Class Frigate",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Firestorm Class Frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": [
    "+1 turret (escort squadron)"
   ]
  }
 },
 "gen_admech_escort_s1_3": {
  "key": "gen_admech_escort_s1_3",
  "name": "HUNTER CLASS DESTROYER",
  "short": "HUNTER",
  "type": "Escort",
  "faction": "admech",
  "points": 40,
  "speed": 35,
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
   "fleet": "gen_admech_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hunter Class Destroyer",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Hunter Class Destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": [
    "+1 turret (escort squadron)"
   ]
  }
 },
 "gen_admech_escort_s1_4": {
  "key": "gen_admech_escort_s1_4",
  "name": "DICTATOR CLASS CRUISER",
  "short": "DICTATOR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 490,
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
    "aw": -1,
    "range": 60,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dictator class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Dictator class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery",
    "Plasma-boosted batteries"
   ],
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_escort_s1_5": {
  "key": "gen_admech_escort_s1_5",
  "name": "FALCHION CLASS FRIGATE",
  "short": "FALCHION",
  "type": "Escort",
  "faction": "admech",
  "points": 35,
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
   "page": 80,
   "fleet": "IMPERIAL NAVY",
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 3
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
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_admech_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Falchion Class Frigate",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "ESCORTS",
   "row": "Falchion Class Frigate",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_admech_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_escort_s1",
  "name": "Adeptus Mechanicus — Explorator · escort · s1",
  "faction": "admech",
  "points": 1150,
  "ships": [
   "gen_admech_escort_s1_0",
   "gen_admech_escort_s1_0",
   "gen_admech_escort_s1_0",
   "gen_admech_escort_s1_0",
   "gen_admech_escort_s1_1",
   "gen_admech_escort_s1_1",
   "gen_admech_escort_s1_2",
   "gen_admech_escort_s1_2",
   "gen_admech_escort_s1_2",
   "gen_admech_escort_s1_2",
   "gen_admech_escort_s1_3",
   "gen_admech_escort_s1_3",
   "gen_admech_escort_s1_3",
   "gen_admech_escort_s1_4",
   "gen_admech_escort_s1_5",
   "gen_admech_escort_s1_5",
   "gen_admech_escort_s1_5",
   "gen_admech_escort_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5
   ],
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
    0,
    1,
    2,
    3
   ],
   [
    4,
    5
   ],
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
  "notes": [
   "[moottori] DICTATOR CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_maxhp_s1_0": {
  "key": "gen_admech_maxhp_s1_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 215,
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
  "build": {
   "fleet": "gen_admech_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Lunar class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_maxhp_s1_1": {
  "key": "gen_admech_maxhp_s1_1",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 455,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batt"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ],
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_maxhp_s1_2": {
  "key": "gen_admech_maxhp_s1_2",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 135,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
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
  "build": {
   "fleet": "gen_admech_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endeavour class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for n"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Plasma-boosted batteries"
   ]
  }
 },
 "gen_admech_maxhp_s1_3": {
  "key": "gen_admech_maxhp_s1_3",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 125,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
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
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "build": {
   "fleet": "gen_admech_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endeavour class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for n"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Dorsal lance instead of prow torpedoes"
   ]
  }
 },
 "gen_admech_maxhp_s1_4": {
  "key": "gen_admech_maxhp_s1_4",
  "name": "DEFIANT CLASS LIGHT CRUISER",
  "short": "DEFIANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 130,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 6,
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
  "build": {
   "fleet": "gen_admech_maxhp_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defiant class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Defiant class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for n"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)"
   ]
  }
 },
 "gen_admech_maxhp_s1_5": {
  "key": "gen_admech_maxhp_s1_5",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 135,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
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
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "build": {
   "fleet": "gen_admech_maxhp_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endeavour class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for n"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Plasma-boosted batteries",
    "Dorsal lance instead of prow torpedoes"
   ]
  }
 },
 "__fleet_gen_admech_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_maxhp_s1",
  "name": "Adeptus Mechanicus — Explorator · maxhp · s1",
  "faction": "admech",
  "points": 1195,
  "ships": [
   "gen_admech_maxhp_s1_0",
   "gen_admech_maxhp_s1_1",
   "gen_admech_maxhp_s1_2",
   "gen_admech_maxhp_s1_3",
   "gen_admech_maxhp_s1_4",
   "gen_admech_maxhp_s1_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Port launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Starboard launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[moottori] TYRANT CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_admech_capital_s1_0": {
  "key": "gen_admech_capital_s1_0",
  "name": "LUNAR CLASS CRUISER",
  "short": "LUNAR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 215,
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
  "build": {
   "fleet": "gen_admech_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Lunar class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Lunar class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ]
  }
 },
 "gen_admech_capital_s1_1": {
  "key": "gen_admech_capital_s1_1",
  "name": "TYRANT CLASS CRUISER",
  "short": "TYRANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 455,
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
  "ldFixed": 9,
  "cmd": {
   "title": "Archmagos Veneratus (Ld 9)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_admech_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Tyrant class cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Tyrant class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Can replace its 30 cm range weapons batt"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Mechanicus dorsal lance battery"
   ],
   "commander": "Archmagos Veneratus (Ld 9)"
  },
  "commander": "Archmagos Veneratus (Ld 9)"
 },
 "gen_admech_capital_s1_2": {
  "key": "gen_admech_capital_s1_2",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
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
  "build": {
   "fleet": "gen_admech_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endeavour class light cruiser",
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
 "gen_admech_capital_s1_3": {
  "key": "gen_admech_capital_s1_3",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
  "type": "Cruiser",
  "faction": "admech",
  "points": 125,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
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
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "build": {
   "fleet": "gen_admech_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endeavour class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for n"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Dorsal lance instead of prow torpedoes"
   ]
  }
 },
 "gen_admech_capital_s1_4": {
  "key": "gen_admech_capital_s1_4",
  "name": "DEFIANT CLASS LIGHT CRUISER",
  "short": "DEFIANT",
  "type": "Cruiser",
  "faction": "admech",
  "points": 130,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 6,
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
  "build": {
   "fleet": "gen_admech_capital_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defiant class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Defiant class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "May increase the prow armour to 6+ for n"
   ],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)"
   ]
  }
 },
 "gen_admech_capital_s1_5": {
  "key": "gen_admech_capital_s1_5",
  "name": "ENDEAVOUR CLASS LIGHT CRUISER",
  "short": "ENDEAVOUR",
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
    "name": "Dorsal lance battery",
    "fi": "Dorsal lance battery",
    "type": "lance",
    "loc": "dorsal",
    "arc": "LFR",
    "aw": 3,
    "range": 30,
    "str": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingDefenceBonus": 1,
  "build": {
   "fleet": "gen_admech_capital_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Endeavour class light cruiser",
   "list": "Adeptus Mechanicus — Explorator",
   "section": "Cruisers",
   "row": "Endeavour class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Mechanicus turret refit (+1 turret)",
    "Plasma-boosted batteries",
    "Dorsal lance instead of prow torpedoes"
   ]
  }
 },
 "__fleet_gen_admech_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_admech_capital_s1",
  "name": "Adeptus Mechanicus — Explorator · capital · s1",
  "faction": "admech",
  "points": 1195,
  "ships": [
   "gen_admech_capital_s1_0",
   "gen_admech_capital_s1_1",
   "gen_admech_capital_s1_2",
   "gen_admech_capital_s1_3",
   "gen_admech_capital_s1_4",
   "gen_admech_capital_s1_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Port launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[ase-pehmeä] DEFIANT CLASS LIGHT CRUISER: Starboard launch bays: kirja ei nimeä konetyyppiä (\"30 cm\"), käytetään faktion omia: fury, starhawk",
   "[moottori] TYRANT CLASS CRUISER (komentaja Archmagos Veneratus (Ld 9)): Archmagoksen itse valitsema refit lippulaivalle (s. 124) ei mallinnettu; moottori arpoo Mechanicus Giftit"
  ],
  "list": "Adeptus Mechanicus — Explorator",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_mix_s1_0": {
  "key": "gen_chaos_mix_s1_0",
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
   "fleet": "gen_chaos_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_mix_s1_1": {
  "key": "gen_chaos_mix_s1_1",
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
   "fleet": "gen_chaos_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_mix_s1_2": {
  "key": "gen_chaos_mix_s1_2",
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
   "fleet": "gen_chaos_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_mix_s1_3": {
  "key": "gen_chaos_mix_s1_3",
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
   "fleet": "gen_chaos_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_mix_s1_4": {
  "key": "gen_chaos_mix_s1_4",
  "name": "HECATE CLASS HEAVY CRUISER",
  "short": "HECATE",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 350,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_mix_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hecate class heavy cruiser",
   "list": "Chaos — Khorne",
   "section": "Heavy Cruisers",
   "row": "Hecate class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "__fleet_gen_chaos_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_mix_s1",
  "name": "Chaos — Khorne · mix · s1",
  "faction": "chaos",
  "points": 1170,
  "ships": [
   "gen_chaos_mix_s1_0",
   "gen_chaos_mix_s1_0",
   "gen_chaos_mix_s1_0",
   "gen_chaos_mix_s1_0",
   "gen_chaos_mix_s1_0",
   "gen_chaos_mix_s1_0",
   "gen_chaos_mix_s1_1",
   "gen_chaos_mix_s1_1",
   "gen_chaos_mix_s1_1",
   "gen_chaos_mix_s1_1",
   "gen_chaos_mix_s1_1",
   "gen_chaos_mix_s1_2",
   "gen_chaos_mix_s1_3",
   "gen_chaos_mix_s1_4"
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
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_carrier_s1_0": {
  "key": "gen_chaos_carrier_s1_0",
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
  "build": {
   "fleet": "gen_chaos_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_carrier_s1_1": {
  "key": "gen_chaos_carrier_s1_1",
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
   "fleet": "gen_chaos_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Murder class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Murder class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_carrier_s1_2": {
  "key": "gen_chaos_carrier_s1_2",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 310,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "gen_chaos_carrier_s1_3": {
  "key": "gen_chaos_carrier_s1_3",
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
  "build": {
   "fleet": "gen_chaos_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_carrier_s1_4": {
  "key": "gen_chaos_carrier_s1_4",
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
  "build": {
   "fleet": "gen_chaos_carrier_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_carrier_s1_5": {
  "key": "gen_chaos_carrier_s1_5",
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
   "fleet": "gen_chaos_carrier_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_chaos_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_carrier_s1",
  "name": "Chaos — Khorne · carrier · s1",
  "faction": "chaos",
  "points": 1185,
  "ships": [
   "gen_chaos_carrier_s1_0",
   "gen_chaos_carrier_s1_0",
   "gen_chaos_carrier_s1_0",
   "gen_chaos_carrier_s1_0",
   "gen_chaos_carrier_s1_0",
   "gen_chaos_carrier_s1_1",
   "gen_chaos_carrier_s1_2",
   "gen_chaos_carrier_s1_3",
   "gen_chaos_carrier_s1_3",
   "gen_chaos_carrier_s1_4",
   "gen_chaos_carrier_s1_4",
   "gen_chaos_carrier_s1_4",
   "gen_chaos_carrier_s1_4",
   "gen_chaos_carrier_s1_4",
   "gen_chaos_carrier_s1_4",
   "gen_chaos_carrier_s1_5",
   "gen_chaos_carrier_s1_5",
   "gen_chaos_carrier_s1_5",
   "gen_chaos_carrier_s1_5"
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
    18
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_lance_s1_0": {
  "key": "gen_chaos_lance_s1_0",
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
  "build": {
   "fleet": "gen_chaos_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_lance_s1_1": {
  "key": "gen_chaos_lance_s1_1",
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
  "build": {
   "fleet": "gen_chaos_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_lance_s1_2": {
  "key": "gen_chaos_lance_s1_2",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 310,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "gen_chaos_lance_s1_3": {
  "key": "gen_chaos_lance_s1_3",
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
   "fleet": "gen_chaos_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_lance_s1_4": {
  "key": "gen_chaos_lance_s1_4",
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
  "build": {
   "fleet": "gen_chaos_lance_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_lance_s1_5": {
  "key": "gen_chaos_lance_s1_5",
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
  "build": {
   "fleet": "gen_chaos_lance_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_chaos_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_lance_s1",
  "name": "Chaos — Khorne · lance · s1",
  "faction": "chaos",
  "points": 1175,
  "ships": [
   "gen_chaos_lance_s1_0",
   "gen_chaos_lance_s1_0",
   "gen_chaos_lance_s1_0",
   "gen_chaos_lance_s1_0",
   "gen_chaos_lance_s1_0",
   "gen_chaos_lance_s1_0",
   "gen_chaos_lance_s1_1",
   "gen_chaos_lance_s1_1",
   "gen_chaos_lance_s1_2",
   "gen_chaos_lance_s1_3",
   "gen_chaos_lance_s1_4",
   "gen_chaos_lance_s1_4",
   "gen_chaos_lance_s1_4",
   "gen_chaos_lance_s1_4",
   "gen_chaos_lance_s1_4",
   "gen_chaos_lance_s1_5",
   "gen_chaos_lance_s1_5"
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
    7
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
    16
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
    7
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
    16
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_torpedo_s1_0": {
  "key": "gen_chaos_torpedo_s1_0",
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
   "fleet": "gen_chaos_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_torpedo_s1_1": {
  "key": "gen_chaos_torpedo_s1_1",
  "name": "CHAOS SPACE HULK",
  "short": "CHAOS SPACE HULK",
  "type": "Defence",
  "faction": "chaos",
  "points": 770,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Chaos Space Hulk",
   "list": "Chaos — Khorne",
   "section": "Chaos Space Hulk",
   "row": "Chaos Space Hulk",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "gen_chaos_torpedo_s1_2": {
  "key": "gen_chaos_torpedo_s1_2",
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
   "fleet": "gen_chaos_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_chaos_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_torpedo_s1",
  "name": "Chaos — Khorne · torpedo · s1",
  "faction": "chaos",
  "points": 1190,
  "ships": [
   "gen_chaos_torpedo_s1_0",
   "gen_chaos_torpedo_s1_0",
   "gen_chaos_torpedo_s1_0",
   "gen_chaos_torpedo_s1_0",
   "gen_chaos_torpedo_s1_0",
   "gen_chaos_torpedo_s1_0",
   "gen_chaos_torpedo_s1_1",
   "gen_chaos_torpedo_s1_2"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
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
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_brawler30_s1_0": {
  "key": "gen_chaos_brawler30_s1_0",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 310,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "gen_chaos_brawler30_s1_1": {
  "key": "gen_chaos_brawler30_s1_1",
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
  "build": {
   "fleet": "gen_chaos_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_brawler30_s1_2": {
  "key": "gen_chaos_brawler30_s1_2",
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
   "fleet": "gen_chaos_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_brawler30_s1_3": {
  "key": "gen_chaos_brawler30_s1_3",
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
   "fleet": "gen_chaos_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_brawler30_s1_4": {
  "key": "gen_chaos_brawler30_s1_4",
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
  "build": {
   "fleet": "gen_chaos_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_brawler30_s1_5": {
  "key": "gen_chaos_brawler30_s1_5",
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
  "build": {
   "fleet": "gen_chaos_brawler30_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_brawler30_s1_6": {
  "key": "gen_chaos_brawler30_s1_6",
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
   "fleet": "gen_chaos_brawler30_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_chaos_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_brawler30_s1",
  "name": "Chaos — Khorne · brawler30 · s1",
  "faction": "chaos",
  "points": 1195,
  "ships": [
   "gen_chaos_brawler30_s1_0",
   "gen_chaos_brawler30_s1_1",
   "gen_chaos_brawler30_s1_2",
   "gen_chaos_brawler30_s1_2",
   "gen_chaos_brawler30_s1_2",
   "gen_chaos_brawler30_s1_3",
   "gen_chaos_brawler30_s1_3",
   "gen_chaos_brawler30_s1_3",
   "gen_chaos_brawler30_s1_3",
   "gen_chaos_brawler30_s1_3",
   "gen_chaos_brawler30_s1_4",
   "gen_chaos_brawler30_s1_5",
   "gen_chaos_brawler30_s1_6",
   "gen_chaos_brawler30_s1_6",
   "gen_chaos_brawler30_s1_6"
  ],
  "squads": [
   [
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
    12,
    13,
    14
   ]
  ],
  "squadrons": [
   [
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
    12,
    13,
    14
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_escort_s1_0": {
  "key": "gen_chaos_escort_s1_0",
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
   "fleet": "gen_chaos_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_escort_s1_1": {
  "key": "gen_chaos_escort_s1_1",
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
  "build": {
   "fleet": "gen_chaos_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_escort_s1_2": {
  "key": "gen_chaos_escort_s1_2",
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
   "fleet": "gen_chaos_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_escort_s1_3": {
  "key": "gen_chaos_escort_s1_3",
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
   "fleet": "gen_chaos_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_escort_s1_4": {
  "key": "gen_chaos_escort_s1_4",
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
   "fleet": "gen_chaos_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_escort_s1_5": {
  "key": "gen_chaos_escort_s1_5",
  "name": "DEVASTATION CLASS CRUISER",
  "short": "DEVASTATION",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 335,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "gen_chaos_escort_s1_6": {
  "key": "gen_chaos_escort_s1_6",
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
   "fleet": "gen_chaos_escort_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_chaos_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_escort_s1",
  "name": "Chaos — Khorne · escort · s1",
  "faction": "chaos",
  "points": 1185,
  "ships": [
   "gen_chaos_escort_s1_0",
   "gen_chaos_escort_s1_0",
   "gen_chaos_escort_s1_0",
   "gen_chaos_escort_s1_0",
   "gen_chaos_escort_s1_0",
   "gen_chaos_escort_s1_1",
   "gen_chaos_escort_s1_1",
   "gen_chaos_escort_s1_2",
   "gen_chaos_escort_s1_2",
   "gen_chaos_escort_s1_2",
   "gen_chaos_escort_s1_2",
   "gen_chaos_escort_s1_3",
   "gen_chaos_escort_s1_3",
   "gen_chaos_escort_s1_3",
   "gen_chaos_escort_s1_4",
   "gen_chaos_escort_s1_5",
   "gen_chaos_escort_s1_6"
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
    6
   ],
   [
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13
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
    6
   ],
   [
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_maxhp_s1_0": {
  "key": "gen_chaos_maxhp_s1_0",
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
   "fleet": "gen_chaos_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_maxhp_s1_1": {
  "key": "gen_chaos_maxhp_s1_1",
  "name": "CHAOS SPACE HULK",
  "short": "CHAOS SPACE HULK",
  "type": "Defence",
  "faction": "chaos",
  "points": 770,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Chaos Space Hulk",
   "list": "Chaos — Khorne",
   "section": "Chaos Space Hulk",
   "row": "Chaos Space Hulk",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "gen_chaos_maxhp_s1_2": {
  "key": "gen_chaos_maxhp_s1_2",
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
   "fleet": "gen_chaos_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Carnage class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Carnage class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_maxhp_s1_3": {
  "key": "gen_chaos_maxhp_s1_3",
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
  "build": {
   "fleet": "gen_chaos_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Idolator class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Idolator class raider",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_chaos_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_maxhp_s1",
  "name": "Chaos — Khorne · maxhp · s1",
  "faction": "chaos",
  "points": 1200,
  "ships": [
   "gen_chaos_maxhp_s1_0",
   "gen_chaos_maxhp_s1_0",
   "gen_chaos_maxhp_s1_0",
   "gen_chaos_maxhp_s1_0",
   "gen_chaos_maxhp_s1_1",
   "gen_chaos_maxhp_s1_2",
   "gen_chaos_maxhp_s1_3",
   "gen_chaos_maxhp_s1_3"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    6,
    7
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    6,
    7
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_chaos_capital_s1_0": {
  "key": "gen_chaos_capital_s1_0",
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
   "fleet": "gen_chaos_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Infidel class raider",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Infidel class raider",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_capital_s1_1": {
  "key": "gen_chaos_capital_s1_1",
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
   "fleet": "gen_chaos_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_capital_s1_2": {
  "key": "gen_chaos_capital_s1_2",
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
  "build": {
   "fleet": "gen_chaos_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Slaughter class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Slaughter class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_capital_s1_3": {
  "key": "gen_chaos_capital_s1_3",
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
   "fleet": "gen_chaos_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Devastation class cruiser",
   "list": "Chaos — Khorne",
   "section": "Cruisers",
   "row": "Devastation class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_chaos_capital_s1_4": {
  "key": "gen_chaos_capital_s1_4",
  "name": "STYX CLASS HEAVY CRUISER",
  "short": "STYX",
  "type": "Cruiser",
  "faction": "chaos",
  "points": 380,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Chaos Warmaster (Ld +2)",
   "rerolls": 1,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_chaos_capital_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Styx class heavy cruiser",
   "list": "Chaos — Khorne",
   "section": "Heavy Cruisers",
   "row": "Styx class heavy cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Chaos Warmaster (Ld +2)"
  },
  "commander": "Chaos Warmaster (Ld +2)"
 },
 "gen_chaos_capital_s1_5": {
  "key": "gen_chaos_capital_s1_5",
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
   "fleet": "gen_chaos_capital_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Iconoclast class destroyer",
   "list": "Chaos — Khorne",
   "section": "ESCORTS",
   "row": "Iconoclast class destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_chaos_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_chaos_capital_s1",
  "name": "Chaos — Khorne · capital · s1",
  "faction": "chaos",
  "points": 1175,
  "ships": [
   "gen_chaos_capital_s1_0",
   "gen_chaos_capital_s1_0",
   "gen_chaos_capital_s1_0",
   "gen_chaos_capital_s1_0",
   "gen_chaos_capital_s1_1",
   "gen_chaos_capital_s1_2",
   "gen_chaos_capital_s1_3",
   "gen_chaos_capital_s1_4",
   "gen_chaos_capital_s1_5",
   "gen_chaos_capital_s1_5",
   "gen_chaos_capital_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    8,
    9,
    10
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    8,
    9,
    10
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Chaos — Khorne",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_mix_s1_0": {
  "key": "gen_ork_mix_s1_0",
  "name": "GRUNT ASSAULT SHIP",
  "short": "GRUNT ASSAULT SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 25,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 388,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
   "fleet": "gen_ork_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Grunt assault ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Grunt assault ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_mix_s1_1": {
  "key": "gen_ork_mix_s1_1",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 680,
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
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_mix_s1_2": {
  "key": "gen_ork_mix_s1_2",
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
   "fleet": "gen_ork_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_mix_s1_3": {
  "key": "gen_ork_mix_s1_3",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 100,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 1,
  "hits": 8,
  "turrets": 3,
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
   "fleet": "gen_ork_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "gen_ork_mix_s1_4": {
  "key": "gen_ork_mix_s1_4",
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
   "fleet": "gen_ork_mix_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_ork_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_mix_s1",
  "name": "Orks — Waaagh! · mix · s1",
  "faction": "ork",
  "points": 1195,
  "ships": [
   "gen_ork_mix_s1_0",
   "gen_ork_mix_s1_0",
   "gen_ork_mix_s1_0",
   "gen_ork_mix_s1_0",
   "gen_ork_mix_s1_0",
   "gen_ork_mix_s1_0",
   "gen_ork_mix_s1_1",
   "gen_ork_mix_s1_2",
   "gen_ork_mix_s1_3",
   "gen_ork_mix_s1_4",
   "gen_ork_mix_s1_4"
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
    9,
    10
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
    9,
    10
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_carrier_s1_0": {
  "key": "gen_ork_carrier_s1_0",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 700,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 3,
  "hits": 40,
  "turrets": 8,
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
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ork hulk",
   "list": "Orks — Waaagh!",
   "section": "SPACE HULKS",
   "row": "Ork hulk",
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
 "gen_ork_carrier_s1_1": {
  "key": "gen_ork_carrier_s1_1",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "gen_ork_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_carrier_s1_2": {
  "key": "gen_ork_carrier_s1_2",
  "name": "TERROR SHIP",
  "short": "TERROR SHIP",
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
   "fleet": "gen_ork_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Terror ship",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Terror ship",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery w"
   ],
   "upgrades": []
  }
 },
 "gen_ork_carrier_s1_3": {
  "key": "gen_ork_carrier_s1_3",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "gen_ork_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "__fleet_gen_ork_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_carrier_s1",
  "name": "Orks — Waaagh! · carrier · s1",
  "faction": "ork",
  "points": 1165,
  "ships": [
   "gen_ork_carrier_s1_0",
   "gen_ork_carrier_s1_1",
   "gen_ork_carrier_s1_1",
   "gen_ork_carrier_s1_2",
   "gen_ork_carrier_s1_3",
   "gen_ork_carrier_s1_3",
   "gen_ork_carrier_s1_3",
   "gen_ork_carrier_s1_3",
   "gen_ork_carrier_s1_3"
  ],
  "squads": [
   [
    1,
    2
   ],
   [
    4,
    5,
    6,
    7,
    8
   ]
  ],
  "squadrons": [
   [
    1,
    2
   ],
   [
    4,
    5,
    6,
    7,
    8
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_lance_s1_0": {
  "key": "gen_ork_lance_s1_0",
  "name": "GRUNT ASSAULT SHIP",
  "short": "GRUNT ASSAULT SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 25,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 388,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
   "fleet": "gen_ork_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Grunt assault ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Grunt assault ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_lance_s1_1": {
  "key": "gen_ork_lance_s1_1",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 700,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 3,
  "hits": 40,
  "turrets": 8,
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
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ork hulk",
   "list": "Orks — Waaagh!",
   "section": "SPACE HULKS",
   "row": "Ork hulk",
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
 "gen_ork_lance_s1_2": {
  "key": "gen_ork_lance_s1_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 175,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 10,
  "turrets": 3,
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
   "fleet": "gen_ork_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery w"
   ],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "gen_ork_lance_s1_3": {
  "key": "gen_ork_lance_s1_3",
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
   "fleet": "gen_ork_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_lance_s1_4": {
  "key": "gen_ork_lance_s1_4",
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
   "fleet": "gen_ork_lance_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Savage gunship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Savage gunship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_ork_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_lance_s1",
  "name": "Orks — Waaagh! · lance · s1",
  "faction": "ork",
  "points": 1195,
  "ships": [
   "gen_ork_lance_s1_0",
   "gen_ork_lance_s1_0",
   "gen_ork_lance_s1_0",
   "gen_ork_lance_s1_0",
   "gen_ork_lance_s1_0",
   "gen_ork_lance_s1_0",
   "gen_ork_lance_s1_1",
   "gen_ork_lance_s1_2",
   "gen_ork_lance_s1_3",
   "gen_ork_lance_s1_3",
   "gen_ork_lance_s1_4",
   "gen_ork_lance_s1_4"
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
    8,
    9
   ],
   [
    10,
    11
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
    8,
    9
   ],
   [
    10,
    11
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_torpedo_s1_0": {
  "key": "gen_ork_torpedo_s1_0",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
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
   "fleet": "gen_ork_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_torpedo_s1_1": {
  "key": "gen_ork_torpedo_s1_1",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 715,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 3,
  "hits": 40,
  "turrets": 8,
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
   },
   {
    "id": "w11",
    "name": "Boarding torpedoes",
    "fi": "Boarding torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "LFR",
    "aw": -1,
    "speed": 20,
    "strDice": {
     "n": 1,
     "d": 6,
     "plus": 2
    },
    "boarding": true
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 3
  },
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ork hulk",
   "list": "Orks — Waaagh!",
   "section": "SPACE HULKS",
   "row": "Ork hulk",
   "hulls": 1,
   "note": null,
   "options": [
    "May be equipped with boarding torpedoes "
   ],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "gen_ork_torpedo_s1_2": {
  "key": "gen_ork_torpedo_s1_2",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 100,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 1,
  "hits": 8,
  "turrets": 3,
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
   "fleet": "gen_ork_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "gen_ork_torpedo_s1_3": {
  "key": "gen_ork_torpedo_s1_3",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 100,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 1,
  "hits": 8,
  "turrets": 3,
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
   "fleet": "gen_ork_torpedo_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "__fleet_gen_ork_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_torpedo_s1",
  "name": "Orks — Waaagh! · torpedo · s1",
  "faction": "ork",
  "points": 1185,
  "ships": [
   "gen_ork_torpedo_s1_0",
   "gen_ork_torpedo_s1_0",
   "gen_ork_torpedo_s1_0",
   "gen_ork_torpedo_s1_0",
   "gen_ork_torpedo_s1_0",
   "gen_ork_torpedo_s1_0",
   "gen_ork_torpedo_s1_1",
   "gen_ork_torpedo_s1_2",
   "gen_ork_torpedo_s1_3"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3,
    4,
    5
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
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_brawler30_s1_0": {
  "key": "gen_ork_brawler30_s1_0",
  "name": "GRUNT ASSAULT SHIP",
  "short": "GRUNT ASSAULT SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 25,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 388,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Grunt assault ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Grunt assault ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_brawler30_s1_1": {
  "key": "gen_ork_brawler30_s1_1",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_brawler30_s1_2": {
  "key": "gen_ork_brawler30_s1_2",
  "name": "TERROR SHIP",
  "short": "TERROR SHIP",
  "type": "Cruiser",
  "faction": "ork",
  "points": 265,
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
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Terror ship",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Terror ship",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery w"
   ],
   "upgrades": [],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "gen_ork_brawler30_s1_3": {
  "key": "gen_ork_brawler30_s1_3",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_brawler30_s1_4": {
  "key": "gen_ork_brawler30_s1_4",
  "name": "SAVAGE GUNSHIP",
  "short": "SAVAGE GUNSHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 25,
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Savage gunship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Savage gunship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_brawler30_s1_5": {
  "key": "gen_ork_brawler30_s1_5",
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_ork_brawler30_s1_6": {
  "key": "gen_ork_brawler30_s1_6",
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery w"
   ],
   "upgrades": []
  }
 },
 "gen_ork_brawler30_s1_7": {
  "key": "gen_ork_brawler30_s1_7",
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_brawler30_s1_8": {
  "key": "gen_ork_brawler30_s1_8",
  "name": "BRUTE RAM SHIP",
  "short": "BRUTE RAM SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 30,
  "speed": 25,
  "turn": 90,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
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
   "fleet": "gen_ork_brawler30_s1",
   "unit": 8,
   "intent": 9,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Brute ramship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Brute ramship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "__fleet_gen_ork_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_brawler30_s1",
  "name": "Orks — Waaagh! · brawler30 · s1",
  "faction": "ork",
  "points": 1200,
  "ships": [
   "gen_ork_brawler30_s1_0",
   "gen_ork_brawler30_s1_0",
   "gen_ork_brawler30_s1_0",
   "gen_ork_brawler30_s1_0",
   "gen_ork_brawler30_s1_0",
   "gen_ork_brawler30_s1_0",
   "gen_ork_brawler30_s1_1",
   "gen_ork_brawler30_s1_1",
   "gen_ork_brawler30_s1_2",
   "gen_ork_brawler30_s1_3",
   "gen_ork_brawler30_s1_3",
   "gen_ork_brawler30_s1_3",
   "gen_ork_brawler30_s1_3",
   "gen_ork_brawler30_s1_3",
   "gen_ork_brawler30_s1_4",
   "gen_ork_brawler30_s1_4",
   "gen_ork_brawler30_s1_5",
   "gen_ork_brawler30_s1_5",
   "gen_ork_brawler30_s1_6",
   "gen_ork_brawler30_s1_7",
   "gen_ork_brawler30_s1_8",
   "gen_ork_brawler30_s1_8"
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
    7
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
    15
   ],
   [
    16,
    17
   ],
   [
    20,
    21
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
    7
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
    15
   ],
   [
    16,
    17
   ],
   [
    20,
    21
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_escort_s1_0": {
  "key": "gen_ork_escort_s1_0",
  "name": "GRUNT ASSAULT SHIP",
  "short": "GRUNT ASSAULT SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 25,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 388,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
   "fleet": "gen_ork_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Grunt assault ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Grunt assault ship",
   "hulls": 6,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_escort_s1_1": {
  "key": "gen_ork_escort_s1_1",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 125,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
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
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ],
   "commander": "Ork Warlord"
  },
  "commander": "Ork Warlord"
 },
 "gen_ork_escort_s1_1_1": {
  "key": "gen_ork_escort_s1_1_1",
  "name": "RAVAGER ATTACK SHIP",
  "short": "RAVAGER ATTACK SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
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
   "fleet": "gen_ork_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ravager attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Ravager attack ship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_escort_s1_2": {
  "key": "gen_ork_escort_s1_2",
  "name": "GRUNT ASSAULT SHIP",
  "short": "GRUNT ASSAULT SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 25,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 388,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
   "fleet": "gen_ork_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Grunt assault ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Grunt assault ship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_escort_s1_3": {
  "key": "gen_ork_escort_s1_3",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "gen_ork_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_escort_s1_4": {
  "key": "gen_ork_escort_s1_4",
  "name": "GRUNT ASSAULT SHIP",
  "short": "GRUNT ASSAULT SHIP",
  "type": "Escort",
  "faction": "ork",
  "points": 35,
  "speed": 25,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 388,
   "fleet": "ORKS",
   "turretLabel": "TURRETS"
  },
  "configurable": true,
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
   "fleet": "gen_ork_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Grunt assault ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Grunt assault ship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "gen_ork_escort_s1_5": {
  "key": "gen_ork_escort_s1_5",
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
   "fleet": "gen_ork_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_escort_s1_6": {
  "key": "gen_ork_escort_s1_6",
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
   "fleet": "gen_ork_escort_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_escort_s1_7": {
  "key": "gen_ork_escort_s1_7",
  "name": "ONSLAUGHT ATTACK SHIP",
  "short": "ONSLAUGHT ATTACK SHIP",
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
   "fleet": "gen_ork_escort_s1",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Onslaught attack ship",
   "list": "Orks — Waaagh!",
   "section": "ESCORTS",
   "row": "Onslaught attack ship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +1 turret (every escort in the squadron)"
   ]
  }
 },
 "__fleet_gen_ork_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_escort_s1",
  "name": "Orks — Waaagh! · escort · s1",
  "faction": "ork",
  "points": 1195,
  "ships": [
   "gen_ork_escort_s1_0",
   "gen_ork_escort_s1_0",
   "gen_ork_escort_s1_0",
   "gen_ork_escort_s1_0",
   "gen_ork_escort_s1_0",
   "gen_ork_escort_s1_0",
   "gen_ork_escort_s1_1",
   "gen_ork_escort_s1_1_1",
   "gen_ork_escort_s1_1_1",
   "gen_ork_escort_s1_1_1",
   "gen_ork_escort_s1_2",
   "gen_ork_escort_s1_2",
   "gen_ork_escort_s1_3",
   "gen_ork_escort_s1_3",
   "gen_ork_escort_s1_4",
   "gen_ork_escort_s1_4",
   "gen_ork_escort_s1_4",
   "gen_ork_escort_s1_4",
   "gen_ork_escort_s1_4",
   "gen_ork_escort_s1_5",
   "gen_ork_escort_s1_5",
   "gen_ork_escort_s1_5",
   "gen_ork_escort_s1_5",
   "gen_ork_escort_s1_6",
   "gen_ork_escort_s1_6",
   "gen_ork_escort_s1_6",
   "gen_ork_escort_s1_6",
   "gen_ork_escort_s1_7",
   "gen_ork_escort_s1_7",
   "gen_ork_escort_s1_7",
   "gen_ork_escort_s1_7"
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
    9
   ],
   [
    10,
    11
   ],
   [
    12,
    13
   ],
   [
    14,
    15,
    16,
    17,
    18
   ],
   [
    19,
    20,
    21,
    22
   ],
   [
    23,
    24,
    25,
    26
   ],
   [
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
    9
   ],
   [
    10,
    11
   ],
   [
    12,
    13
   ],
   [
    14,
    15,
    16,
    17,
    18
   ],
   [
    19,
    20,
    21,
    22
   ],
   [
    23,
    24,
    25,
    26
   ],
   [
    27,
    28,
    29,
    30
   ]
  ],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_maxhp_s1_0": {
  "key": "gen_ork_maxhp_s1_0",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 725,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 4,
  "hits": 40,
  "turrets": 8,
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
   "shields": 4
  },
  "boardingValueMultiplier": 2,
  "cmd": {
   "title": "Ork Warlord",
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Ork hulk",
   "list": "Orks — Waaagh!",
   "section": "SPACE HULKS",
   "row": "Ork hulk",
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
 "gen_ork_maxhp_s1_1": {
  "key": "gen_ork_maxhp_s1_1",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 175,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 10,
  "turrets": 3,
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
   "fleet": "gen_ork_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "gen_ork_maxhp_s1_2": {
  "key": "gen_ork_maxhp_s1_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 175,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 10,
  "turrets": 3,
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
   "fleet": "gen_ork_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery w"
   ],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "gen_ork_maxhp_s1_3": {
  "key": "gen_ork_maxhp_s1_3",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 100,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 1,
  "hits": 8,
  "turrets": 3,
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
   "fleet": "gen_ork_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "__fleet_gen_ork_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_maxhp_s1",
  "name": "Orks — Waaagh! · maxhp · s1",
  "faction": "ork",
  "points": 1175,
  "ships": [
   "gen_ork_maxhp_s1_0",
   "gen_ork_maxhp_s1_1",
   "gen_ork_maxhp_s1_2",
   "gen_ork_maxhp_s1_3"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_ork_capital_s1_0": {
  "key": "gen_ork_capital_s1_0",
  "name": "ORK HULK",
  "short": "ORK HULK",
  "type": "Defence",
  "faction": "ork",
  "points": 680,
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
   "rerolls": 3,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_ork_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_capital_s1_1": {
  "key": "gen_ork_capital_s1_1",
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
   "fleet": "gen_ork_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_ork_capital_s1_2": {
  "key": "gen_ork_capital_s1_2",
  "name": "KILL KROOZER",
  "short": "KILL KROOZER",
  "type": "Cruiser",
  "faction": "ork",
  "points": 175,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 10,
  "turrets": 3,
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
   "fleet": "gen_ork_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kill kroozer",
   "list": "Orks — Waaagh!",
   "section": "KROOZERS",
   "row": "Kill kroozer",
   "hulls": 1,
   "note": null,
   "options": [
    "May replace its prow heavy gun battery w"
   ],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "gen_ork_capital_s1_3": {
  "key": "gen_ork_capital_s1_3",
  "name": "ROK",
  "short": "ROK",
  "type": "Defence",
  "faction": "ork",
  "points": 100,
  "speed": 10,
  "turn": 180,
  "freeTurn": true,
  "shields": 1,
  "hits": 8,
  "turrets": 3,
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
   "fleet": "gen_ork_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Rok",
   "list": "Orks — Waaagh!",
   "section": "ORK ROKS",
   "row": "Rok",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "Dakka Dakka: +2 turrets"
   ]
  }
 },
 "gen_ork_capital_s1_4": {
  "key": "gen_ork_capital_s1_4",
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
   "fleet": "gen_ork_capital_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_ork_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_ork_capital_s1",
  "name": "Orks — Waaagh! · capital · s1",
  "faction": "ork",
  "points": 1190,
  "ships": [
   "gen_ork_capital_s1_0",
   "gen_ork_capital_s1_1",
   "gen_ork_capital_s1_2",
   "gen_ork_capital_s1_3",
   "gen_ork_capital_s1_4"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 3,
  "note": null,
  "notes": [],
  "list": "Orks — Waaagh!",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_mix_s1_0": {
  "key": "gen_eldar_mix_s1_0",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_mix_s1_1": {
  "key": "gen_eldar_mix_s1_1",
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
   "fleet": "gen_eldar_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_mix_s1_2": {
  "key": "gen_eldar_mix_s1_2",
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
   "fleet": "gen_eldar_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_mix_s1_3": {
  "key": "gen_eldar_mix_s1_3",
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
   "fleet": "gen_eldar_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_mix_s1_4": {
  "key": "gen_eldar_mix_s1_4",
  "name": "ECLIPSE CLASS CRUISER",
  "short": "ECLIPSE",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 400,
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
   "page": 321,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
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
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_mix_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Eclipse class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Eclipse class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "gen_eldar_mix_s1_5": {
  "key": "gen_eldar_mix_s1_5",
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
   "fleet": "gen_eldar_mix_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_eldar_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_mix_s1",
  "name": "Eldar Corsairs — Later Gothic War · mix · s1",
  "faction": "eldar",
  "points": 1200,
  "ships": [
   "gen_eldar_mix_s1_0",
   "gen_eldar_mix_s1_1",
   "gen_eldar_mix_s1_2",
   "gen_eldar_mix_s1_3",
   "gen_eldar_mix_s1_4",
   "gen_eldar_mix_s1_5",
   "gen_eldar_mix_s1_5"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_carrier_s1_0": {
  "key": "gen_eldar_carrier_s1_0",
  "name": "ECLIPSE CLASS CRUISER",
  "short": "ECLIPSE",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 400,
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
   "page": 321,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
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
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Eclipse class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Eclipse class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "gen_eldar_carrier_s1_1": {
  "key": "gen_eldar_carrier_s1_1",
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
   "fleet": "gen_eldar_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_carrier_s1_2": {
  "key": "gen_eldar_carrier_s1_2",
  "name": "ECLIPSE CLASS CRUISER",
  "short": "ECLIPSE",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 250,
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
   "page": 321,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Eclipse class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Eclipse class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_carrier_s1_3": {
  "key": "gen_eldar_carrier_s1_3",
  "name": "ECLIPSE CLASS CRUISER",
  "short": "ECLIPSE",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 250,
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
   "page": 321,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Eclipse class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Eclipse class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_carrier_s1_4": {
  "key": "gen_eldar_carrier_s1_4",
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
   "fleet": "gen_eldar_carrier_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_eldar_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_carrier_s1",
  "name": "Eldar Corsairs — Later Gothic War · carrier · s1",
  "faction": "eldar",
  "points": 1200,
  "ships": [
   "gen_eldar_carrier_s1_0",
   "gen_eldar_carrier_s1_1",
   "gen_eldar_carrier_s1_1",
   "gen_eldar_carrier_s1_1",
   "gen_eldar_carrier_s1_1",
   "gen_eldar_carrier_s1_2",
   "gen_eldar_carrier_s1_3",
   "gen_eldar_carrier_s1_4",
   "gen_eldar_carrier_s1_4"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ],
   [
    7,
    8
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ],
   [
    7,
    8
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_lance_s1_0": {
  "key": "gen_eldar_lance_s1_0",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_lance_s1_1": {
  "key": "gen_eldar_lance_s1_1",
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
   "fleet": "gen_eldar_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_lance_s1_2": {
  "key": "gen_eldar_lance_s1_2",
  "name": "ECLIPSE CLASS CRUISER",
  "short": "ECLIPSE",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 250,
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
   "page": 321,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Eclipse class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Eclipse class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_lance_s1_3": {
  "key": "gen_eldar_lance_s1_3",
  "name": "VOID STALKER CLASS BATTLESHIP",
  "short": "VOID STALKER",
  "type": "Battleship",
  "faction": "eldar",
  "points": 530,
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
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Void Stalker class battleship",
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
 "gen_eldar_lance_s1_4": {
  "key": "gen_eldar_lance_s1_4",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_lance_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_eldar_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_lance_s1",
  "name": "Eldar Corsairs — Later Gothic War · lance · s1",
  "faction": "eldar",
  "points": 1190,
  "ships": [
   "gen_eldar_lance_s1_0",
   "gen_eldar_lance_s1_1",
   "gen_eldar_lance_s1_2",
   "gen_eldar_lance_s1_3",
   "gen_eldar_lance_s1_4"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_torpedo_s1_0": {
  "key": "gen_eldar_torpedo_s1_0",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_torpedo_s1_1": {
  "key": "gen_eldar_torpedo_s1_1",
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
   "fleet": "gen_eldar_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_torpedo_s1_2": {
  "key": "gen_eldar_torpedo_s1_2",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 360,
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
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_torpedo_s1_3": {
  "key": "gen_eldar_torpedo_s1_3",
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
   "fleet": "gen_eldar_torpedo_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_torpedo_s1_4": {
  "key": "gen_eldar_torpedo_s1_4",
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
   "fleet": "gen_eldar_torpedo_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_torpedo_s1_5": {
  "key": "gen_eldar_torpedo_s1_5",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_torpedo_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_eldar_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_torpedo_s1",
  "name": "Eldar Corsairs — Later Gothic War · torpedo · s1",
  "faction": "eldar",
  "points": 1190,
  "ships": [
   "gen_eldar_torpedo_s1_0",
   "gen_eldar_torpedo_s1_1",
   "gen_eldar_torpedo_s1_2",
   "gen_eldar_torpedo_s1_3",
   "gen_eldar_torpedo_s1_4",
   "gen_eldar_torpedo_s1_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_brawler30_s1_0": {
  "key": "gen_eldar_brawler30_s1_0",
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
   "fleet": "gen_eldar_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_brawler30_s1_1": {
  "key": "gen_eldar_brawler30_s1_1",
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
   "fleet": "gen_eldar_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_brawler30_s1_2": {
  "key": "gen_eldar_brawler30_s1_2",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_brawler30_s1_3": {
  "key": "gen_eldar_brawler30_s1_3",
  "name": "SHADOW CLASS CRUISER",
  "short": "SHADOW",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 360,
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
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_brawler30_s1_4": {
  "key": "gen_eldar_brawler30_s1_4",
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
   "fleet": "gen_eldar_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_brawler30_s1_5": {
  "key": "gen_eldar_brawler30_s1_5",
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
   "fleet": "gen_eldar_brawler30_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_eldar_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_brawler30_s1",
  "name": "Eldar Corsairs — Later Gothic War · brawler30 · s1",
  "faction": "eldar",
  "points": 1180,
  "ships": [
   "gen_eldar_brawler30_s1_0",
   "gen_eldar_brawler30_s1_1",
   "gen_eldar_brawler30_s1_2",
   "gen_eldar_brawler30_s1_3",
   "gen_eldar_brawler30_s1_4",
   "gen_eldar_brawler30_s1_5"
  ],
  "squads": [],
  "squadrons": [],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_escort_s1_0": {
  "key": "gen_eldar_escort_s1_0",
  "name": "HEMLOCK CLASS DESTROYER",
  "short": "HEMLOCK",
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
   "page": 327,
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
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hemlock class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Hemlock class destroyer",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_escort_s1_1": {
  "key": "gen_eldar_escort_s1_1",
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
   "fleet": "gen_eldar_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_escort_s1_2": {
  "key": "gen_eldar_escort_s1_2",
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
   "fleet": "gen_eldar_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_escort_s1_3": {
  "key": "gen_eldar_escort_s1_3",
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
   "fleet": "gen_eldar_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_escort_s1_4": {
  "key": "gen_eldar_escort_s1_4",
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
   "fleet": "gen_eldar_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Nightshade class destroyer",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Nightshade class destroyer",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_escort_s1_5": {
  "key": "gen_eldar_escort_s1_5",
  "name": "HELLEBORE CLASS FRIGATE",
  "short": "HELLEBORE",
  "type": "Escort",
  "faction": "eldar",
  "points": 215,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Pirate Prince (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hellebore class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Hellebore class frigate",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "gen_eldar_escort_s1_5_1": {
  "key": "gen_eldar_escort_s1_5_1",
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
   "fleet": "gen_eldar_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_escort_s1_6": {
  "key": "gen_eldar_escort_s1_6",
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
   "fleet": "gen_eldar_escort_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_eldar_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_escort_s1",
  "name": "Eldar Corsairs — Later Gothic War · escort · s1",
  "faction": "eldar",
  "points": 1200,
  "ships": [
   "gen_eldar_escort_s1_0",
   "gen_eldar_escort_s1_0",
   "gen_eldar_escort_s1_0",
   "gen_eldar_escort_s1_0",
   "gen_eldar_escort_s1_1",
   "gen_eldar_escort_s1_1",
   "gen_eldar_escort_s1_1",
   "gen_eldar_escort_s1_1",
   "gen_eldar_escort_s1_2",
   "gen_eldar_escort_s1_2",
   "gen_eldar_escort_s1_2",
   "gen_eldar_escort_s1_3",
   "gen_eldar_escort_s1_3",
   "gen_eldar_escort_s1_4",
   "gen_eldar_escort_s1_4",
   "gen_eldar_escort_s1_4",
   "gen_eldar_escort_s1_5",
   "gen_eldar_escort_s1_5_1",
   "gen_eldar_escort_s1_5_1",
   "gen_eldar_escort_s1_6",
   "gen_eldar_escort_s1_6"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
    11,
    12
   ],
   [
    13,
    14,
    15
   ],
   [
    16,
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
    11,
    12
   ],
   [
    13,
    14,
    15
   ],
   [
    16,
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_maxhp_s1_0": {
  "key": "gen_eldar_maxhp_s1_0",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_maxhp_s1_1": {
  "key": "gen_eldar_maxhp_s1_1",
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
   "fleet": "gen_eldar_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_maxhp_s1_2": {
  "key": "gen_eldar_maxhp_s1_2",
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
   "fleet": "gen_eldar_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_maxhp_s1_3": {
  "key": "gen_eldar_maxhp_s1_3",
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
   "fleet": "gen_eldar_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_maxhp_s1_4": {
  "key": "gen_eldar_maxhp_s1_4",
  "name": "ECLIPSE CLASS CRUISER",
  "short": "ECLIPSE",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 400,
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
   "page": 321,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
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
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_maxhp_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Eclipse class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Eclipse class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "gen_eldar_maxhp_s1_5": {
  "key": "gen_eldar_maxhp_s1_5",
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
   "fleet": "gen_eldar_maxhp_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_eldar_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_maxhp_s1",
  "name": "Eldar Corsairs — Later Gothic War · maxhp · s1",
  "faction": "eldar",
  "points": 1200,
  "ships": [
   "gen_eldar_maxhp_s1_0",
   "gen_eldar_maxhp_s1_1",
   "gen_eldar_maxhp_s1_2",
   "gen_eldar_maxhp_s1_3",
   "gen_eldar_maxhp_s1_4",
   "gen_eldar_maxhp_s1_5",
   "gen_eldar_maxhp_s1_5"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_eldar_capital_s1_0": {
  "key": "gen_eldar_capital_s1_0",
  "name": "AURORA CLASS LIGHT CRUISER",
  "short": "AURORA",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 140,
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
   "page": 323,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
    "str": 2,
    "pulsar": 3
   }
  ],
  "defence": {
   "kind": "holofields",
   "shields": 0
  },
  "build": {
   "fleet": "gen_eldar_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aurora class light cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Aurora class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_eldar_capital_s1_1": {
  "key": "gen_eldar_capital_s1_1",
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
   "fleet": "gen_eldar_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_capital_s1_2": {
  "key": "gen_eldar_capital_s1_2",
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
   "fleet": "gen_eldar_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_capital_s1_3": {
  "key": "gen_eldar_capital_s1_3",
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
   "fleet": "gen_eldar_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_eldar_capital_s1_4": {
  "key": "gen_eldar_capital_s1_4",
  "name": "ECLIPSE CLASS CRUISER",
  "short": "ECLIPSE",
  "type": "Cruiser",
  "faction": "eldar",
  "points": 400,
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
   "page": 321,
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
    "name": "Prow pulsar lance",
    "fi": "Prow pulsar lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "range": 30,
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
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_eldar_capital_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Eclipse class cruiser",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "Cruisers",
   "row": "Eclipse class cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Pirate Prince (+2 Ld)"
  },
  "commander": "Pirate Prince (+2 Ld)"
 },
 "gen_eldar_capital_s1_5": {
  "key": "gen_eldar_capital_s1_5",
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
   "fleet": "gen_eldar_capital_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Aconite class frigate",
   "list": "Eldar Corsairs — Later Gothic War",
   "section": "ESCORTS",
   "row": "Aconite class frigate",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_eldar_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_eldar_capital_s1",
  "name": "Eldar Corsairs — Later Gothic War · capital · s1",
  "faction": "eldar",
  "points": 1200,
  "ships": [
   "gen_eldar_capital_s1_0",
   "gen_eldar_capital_s1_1",
   "gen_eldar_capital_s1_2",
   "gen_eldar_capital_s1_3",
   "gen_eldar_capital_s1_4",
   "gen_eldar_capital_s1_5",
   "gen_eldar_capital_s1_5"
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Eldar Corsairs — Later Gothic War",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_mix_s1_0": {
  "key": "gen_darkeldar_mix_s1_0",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 200,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_mix_s1_0_1": {
  "key": "gen_darkeldar_mix_s1_0_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 3,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_mix_s1_1": {
  "key": "gen_darkeldar_mix_s1_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 5,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_mix_s1_2": {
  "key": "gen_darkeldar_mix_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_mix_s1_3": {
  "key": "gen_darkeldar_mix_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 6,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_mix_s1_4": {
  "key": "gen_darkeldar_mix_s1_4",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_mix_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_mix_s1_5": {
  "key": "gen_darkeldar_mix_s1_5",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_mix_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_mix_s1",
  "name": "Dark Eldar — Pirates · mix · s1",
  "faction": "darkeldar",
  "points": 1200,
  "ships": [
   "gen_darkeldar_mix_s1_0",
   "gen_darkeldar_mix_s1_0_1",
   "gen_darkeldar_mix_s1_0_1",
   "gen_darkeldar_mix_s1_0_1",
   "gen_darkeldar_mix_s1_1",
   "gen_darkeldar_mix_s1_1",
   "gen_darkeldar_mix_s1_1",
   "gen_darkeldar_mix_s1_1",
   "gen_darkeldar_mix_s1_1",
   "gen_darkeldar_mix_s1_2",
   "gen_darkeldar_mix_s1_2",
   "gen_darkeldar_mix_s1_3",
   "gen_darkeldar_mix_s1_3",
   "gen_darkeldar_mix_s1_3",
   "gen_darkeldar_mix_s1_3",
   "gen_darkeldar_mix_s1_3",
   "gen_darkeldar_mix_s1_3",
   "gen_darkeldar_mix_s1_4",
   "gen_darkeldar_mix_s1_4",
   "gen_darkeldar_mix_s1_5",
   "gen_darkeldar_mix_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_carrier_s1_0": {
  "key": "gen_darkeldar_carrier_s1_0",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 200,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_carrier_s1_0_1": {
  "key": "gen_darkeldar_carrier_s1_0_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 3,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_carrier_s1_1": {
  "key": "gen_darkeldar_carrier_s1_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 5,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_carrier_s1_2": {
  "key": "gen_darkeldar_carrier_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_carrier_s1_3": {
  "key": "gen_darkeldar_carrier_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 6,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_carrier_s1_4": {
  "key": "gen_darkeldar_carrier_s1_4",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_carrier_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_carrier_s1_5": {
  "key": "gen_darkeldar_carrier_s1_5",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_carrier_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_carrier_s1",
  "name": "Dark Eldar — Pirates · carrier · s1",
  "faction": "darkeldar",
  "points": 1200,
  "ships": [
   "gen_darkeldar_carrier_s1_0",
   "gen_darkeldar_carrier_s1_0_1",
   "gen_darkeldar_carrier_s1_0_1",
   "gen_darkeldar_carrier_s1_0_1",
   "gen_darkeldar_carrier_s1_1",
   "gen_darkeldar_carrier_s1_1",
   "gen_darkeldar_carrier_s1_1",
   "gen_darkeldar_carrier_s1_1",
   "gen_darkeldar_carrier_s1_1",
   "gen_darkeldar_carrier_s1_2",
   "gen_darkeldar_carrier_s1_2",
   "gen_darkeldar_carrier_s1_3",
   "gen_darkeldar_carrier_s1_3",
   "gen_darkeldar_carrier_s1_3",
   "gen_darkeldar_carrier_s1_3",
   "gen_darkeldar_carrier_s1_3",
   "gen_darkeldar_carrier_s1_3",
   "gen_darkeldar_carrier_s1_4",
   "gen_darkeldar_carrier_s1_4",
   "gen_darkeldar_carrier_s1_5",
   "gen_darkeldar_carrier_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_lance_s1_0": {
  "key": "gen_darkeldar_lance_s1_0",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 380,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 2,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — prow phantom lance"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_lance_s1_1": {
  "key": "gen_darkeldar_lance_s1_1",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 230,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 2,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — prow phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_lance_s1_2": {
  "key": "gen_darkeldar_lance_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_lance_s1_3": {
  "key": "gen_darkeldar_lance_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_lance_s1_4": {
  "key": "gen_darkeldar_lance_s1_4",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_lance_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_lance_s1_5": {
  "key": "gen_darkeldar_lance_s1_5",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_lance_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 4,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_lance_s1",
  "name": "Dark Eldar — Pirates · lance · s1",
  "faction": "darkeldar",
  "points": 1110,
  "ships": [
   "gen_darkeldar_lance_s1_0",
   "gen_darkeldar_lance_s1_1",
   "gen_darkeldar_lance_s1_2",
   "gen_darkeldar_lance_s1_2",
   "gen_darkeldar_lance_s1_3",
   "gen_darkeldar_lance_s1_3",
   "gen_darkeldar_lance_s1_4",
   "gen_darkeldar_lance_s1_4",
   "gen_darkeldar_lance_s1_5",
   "gen_darkeldar_lance_s1_5",
   "gen_darkeldar_lance_s1_5",
   "gen_darkeldar_lance_s1_5"
  ],
  "squads": [
   [
    2,
    3
   ],
   [
    4,
    5
   ],
   [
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
    2,
    3
   ],
   [
    4,
    5
   ],
   [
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_torpedo_s1_0": {
  "key": "gen_darkeldar_torpedo_s1_0",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 380,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 2,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — prow phantom lance"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_torpedo_s1_1": {
  "key": "gen_darkeldar_torpedo_s1_1",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 230,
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
    "name": "Prow torpedoes",
    "fi": "Prow torpedoes",
    "type": "torpedo",
    "loc": "prow",
    "arc": "F",
    "aw": 3,
    "speed": 30,
    "str": 4
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — prow torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_torpedo_s1_2": {
  "key": "gen_darkeldar_torpedo_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_torpedo_s1_3": {
  "key": "gen_darkeldar_torpedo_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_torpedo_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_torpedo_s1_4": {
  "key": "gen_darkeldar_torpedo_s1_4",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_torpedo_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_torpedo_s1_5": {
  "key": "gen_darkeldar_torpedo_s1_5",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_torpedo_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 4,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_torpedo_s1",
  "name": "Dark Eldar — Pirates · torpedo · s1",
  "faction": "darkeldar",
  "points": 1110,
  "ships": [
   "gen_darkeldar_torpedo_s1_0",
   "gen_darkeldar_torpedo_s1_1",
   "gen_darkeldar_torpedo_s1_2",
   "gen_darkeldar_torpedo_s1_2",
   "gen_darkeldar_torpedo_s1_3",
   "gen_darkeldar_torpedo_s1_3",
   "gen_darkeldar_torpedo_s1_4",
   "gen_darkeldar_torpedo_s1_4",
   "gen_darkeldar_torpedo_s1_5",
   "gen_darkeldar_torpedo_s1_5",
   "gen_darkeldar_torpedo_s1_5",
   "gen_darkeldar_torpedo_s1_5"
  ],
  "squads": [
   [
    2,
    3
   ],
   [
    4,
    5
   ],
   [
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
    2,
    3
   ],
   [
    4,
    5
   ],
   [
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_brawler30_s1_0": {
  "key": "gen_darkeldar_brawler30_s1_0",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 380,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 2,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — prow phantom lance"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_brawler30_s1_1": {
  "key": "gen_darkeldar_brawler30_s1_1",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 230,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 2,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — prow phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_brawler30_s1_2": {
  "key": "gen_darkeldar_brawler30_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_brawler30_s1_3": {
  "key": "gen_darkeldar_brawler30_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_brawler30_s1_4": {
  "key": "gen_darkeldar_brawler30_s1_4",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_brawler30_s1_5": {
  "key": "gen_darkeldar_brawler30_s1_5",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_brawler30_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 4,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_brawler30_s1",
  "name": "Dark Eldar — Pirates · brawler30 · s1",
  "faction": "darkeldar",
  "points": 1110,
  "ships": [
   "gen_darkeldar_brawler30_s1_0",
   "gen_darkeldar_brawler30_s1_1",
   "gen_darkeldar_brawler30_s1_2",
   "gen_darkeldar_brawler30_s1_2",
   "gen_darkeldar_brawler30_s1_3",
   "gen_darkeldar_brawler30_s1_3",
   "gen_darkeldar_brawler30_s1_4",
   "gen_darkeldar_brawler30_s1_4",
   "gen_darkeldar_brawler30_s1_5",
   "gen_darkeldar_brawler30_s1_5",
   "gen_darkeldar_brawler30_s1_5",
   "gen_darkeldar_brawler30_s1_5"
  ],
  "squads": [
   [
    2,
    3
   ],
   [
    4,
    5
   ],
   [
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
    2,
    3
   ],
   [
    4,
    5
   ],
   [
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
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_escort_s1_0": {
  "key": "gen_darkeldar_escort_s1_0",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 200,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_escort_s1_0_1": {
  "key": "gen_darkeldar_escort_s1_0_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 3,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_escort_s1_1": {
  "key": "gen_darkeldar_escort_s1_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 4,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_escort_s1_2": {
  "key": "gen_darkeldar_escort_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 3,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_escort_s1_3": {
  "key": "gen_darkeldar_escort_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 4,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_escort_s1_4": {
  "key": "gen_darkeldar_escort_s1_4",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 5,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_escort_s1",
  "name": "Dark Eldar — Pirates · escort · s1",
  "faction": "darkeldar",
  "points": 1150,
  "ships": [
   "gen_darkeldar_escort_s1_0",
   "gen_darkeldar_escort_s1_0_1",
   "gen_darkeldar_escort_s1_0_1",
   "gen_darkeldar_escort_s1_0_1",
   "gen_darkeldar_escort_s1_1",
   "gen_darkeldar_escort_s1_1",
   "gen_darkeldar_escort_s1_1",
   "gen_darkeldar_escort_s1_1",
   "gen_darkeldar_escort_s1_2",
   "gen_darkeldar_escort_s1_2",
   "gen_darkeldar_escort_s1_2",
   "gen_darkeldar_escort_s1_3",
   "gen_darkeldar_escort_s1_3",
   "gen_darkeldar_escort_s1_3",
   "gen_darkeldar_escort_s1_3",
   "gen_darkeldar_escort_s1_4",
   "gen_darkeldar_escort_s1_4",
   "gen_darkeldar_escort_s1_4",
   "gen_darkeldar_escort_s1_4",
   "gen_darkeldar_escort_s1_4"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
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
    19
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    8,
    9,
    10
   ],
   [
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
    19
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_maxhp_s1_0": {
  "key": "gen_darkeldar_maxhp_s1_0",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 200,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_maxhp_s1_0_1": {
  "key": "gen_darkeldar_maxhp_s1_0_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 3,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_maxhp_s1_1": {
  "key": "gen_darkeldar_maxhp_s1_1",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 5,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_maxhp_s1_2": {
  "key": "gen_darkeldar_maxhp_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 1,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_maxhp_s1_3": {
  "key": "gen_darkeldar_maxhp_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 6,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_maxhp_s1_4": {
  "key": "gen_darkeldar_maxhp_s1_4",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_maxhp_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_maxhp_s1_5": {
  "key": "gen_darkeldar_maxhp_s1_5",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_maxhp_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 2,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_maxhp_s1",
  "name": "Dark Eldar — Pirates · maxhp · s1",
  "faction": "darkeldar",
  "points": 1200,
  "ships": [
   "gen_darkeldar_maxhp_s1_0",
   "gen_darkeldar_maxhp_s1_0_1",
   "gen_darkeldar_maxhp_s1_0_1",
   "gen_darkeldar_maxhp_s1_0_1",
   "gen_darkeldar_maxhp_s1_1",
   "gen_darkeldar_maxhp_s1_1",
   "gen_darkeldar_maxhp_s1_1",
   "gen_darkeldar_maxhp_s1_1",
   "gen_darkeldar_maxhp_s1_1",
   "gen_darkeldar_maxhp_s1_2",
   "gen_darkeldar_maxhp_s1_2",
   "gen_darkeldar_maxhp_s1_3",
   "gen_darkeldar_maxhp_s1_3",
   "gen_darkeldar_maxhp_s1_3",
   "gen_darkeldar_maxhp_s1_3",
   "gen_darkeldar_maxhp_s1_3",
   "gen_darkeldar_maxhp_s1_3",
   "gen_darkeldar_maxhp_s1_4",
   "gen_darkeldar_maxhp_s1_4",
   "gen_darkeldar_maxhp_s1_5",
   "gen_darkeldar_maxhp_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6,
    7,
    8
   ],
   [
    9,
    10
   ],
   [
    11,
    12,
    13,
    14,
    15,
    16
   ],
   [
    17,
    18
   ],
   [
    19,
    20
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_darkeldar_capital_s1_0": {
  "key": "gen_darkeldar_capital_s1_0",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 230,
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
    "name": "Prow phantom lance",
    "fi": "Prow phantom lance",
    "type": "lance",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 30,
    "str": 2,
    "phantom": true
   }
  ],
  "defence": {
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — prow phantom lance"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_capital_s1_1": {
  "key": "gen_darkeldar_capital_s1_1",
  "name": "TORTURE CLASS CRUISER",
  "short": "TORTURE",
  "type": "Cruiser",
  "faction": "darkeldar",
  "points": 400,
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
  "ldAdd": 2,
  "ldAddCap": 10,
  "cmd": {
   "title": "Dread Archon (+2 Ld)",
   "rerolls": 2,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_darkeldar_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Torture class cruiser",
   "list": "Dark Eldar — Pirates",
   "section": "Cruisers",
   "row": "Torture class cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Additional armament — launch bays"
   ],
   "upgrades": [],
   "commander": "Dread Archon (+2 Ld)"
  },
  "commander": "Dread Archon (+2 Ld)"
 },
 "gen_darkeldar_capital_s1_2": {
  "key": "gen_darkeldar_capital_s1_2",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
   "kind": "shadowfield",
   "shields": 0
  },
  "build": {
   "fleet": "gen_darkeldar_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 6,
   "note": null,
   "options": [
    "Additional armament — torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_darkeldar_capital_s1_3": {
  "key": "gen_darkeldar_capital_s1_3",
  "name": "CORSAIR CLASS ESCORT",
  "short": "CORSAIR",
  "type": "Escort",
  "faction": "darkeldar",
  "points": 50,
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
  "build": {
   "fleet": "gen_darkeldar_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Corsair Class Escort",
   "list": "Dark Eldar — Pirates",
   "section": "ESCORTS",
   "row": "Corsair Class Escort",
   "hulls": 5,
   "note": null,
   "options": [
    "Additional armament — weapons battery"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_darkeldar_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_darkeldar_capital_s1",
  "name": "Dark Eldar — Pirates · capital · s1",
  "faction": "darkeldar",
  "points": 1180,
  "ships": [
   "gen_darkeldar_capital_s1_0",
   "gen_darkeldar_capital_s1_1",
   "gen_darkeldar_capital_s1_2",
   "gen_darkeldar_capital_s1_2",
   "gen_darkeldar_capital_s1_2",
   "gen_darkeldar_capital_s1_2",
   "gen_darkeldar_capital_s1_2",
   "gen_darkeldar_capital_s1_2",
   "gen_darkeldar_capital_s1_3",
   "gen_darkeldar_capital_s1_3",
   "gen_darkeldar_capital_s1_3",
   "gen_darkeldar_capital_s1_3",
   "gen_darkeldar_capital_s1_3"
  ],
  "squads": [
   [
    2,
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
   ]
  ],
  "squadrons": [
   [
    2,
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
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Dark Eldar — Pirates",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_mix_s1_0": {
  "key": "gen_necron_mix_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_mix_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_mix_s1_1": {
  "key": "gen_necron_mix_s1_1",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 180,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_mix_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "One extra re-roll"
   ]
  }
 },
 "gen_necron_mix_s1_2": {
  "key": "gen_necron_mix_s1_2",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_mix_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_mix_s1_3": {
  "key": "gen_necron_mix_s1_3",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_mix_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_mix_s1_4": {
  "key": "gen_necron_mix_s1_4",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
   "fleet": "gen_necron_mix_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_mix_s1_5": {
  "key": "gen_necron_mix_s1_5",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_mix_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_mix_s1",
  "name": "Necrons — Harvest Fleet · mix · s1",
  "faction": "necron",
  "points": 1130,
  "ships": [
   "gen_necron_mix_s1_0",
   "gen_necron_mix_s1_0",
   "gen_necron_mix_s1_0",
   "gen_necron_mix_s1_1",
   "gen_necron_mix_s1_2",
   "gen_necron_mix_s1_2",
   "gen_necron_mix_s1_2",
   "gen_necron_mix_s1_2",
   "gen_necron_mix_s1_3",
   "gen_necron_mix_s1_4",
   "gen_necron_mix_s1_5",
   "gen_necron_mix_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_carrier_s1_0": {
  "key": "gen_necron_carrier_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_carrier_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_carrier_s1_1": {
  "key": "gen_necron_carrier_s1_1",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 180,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_carrier_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "One extra re-roll"
   ]
  }
 },
 "gen_necron_carrier_s1_2": {
  "key": "gen_necron_carrier_s1_2",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_carrier_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_carrier_s1_3": {
  "key": "gen_necron_carrier_s1_3",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_carrier_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_carrier_s1_4": {
  "key": "gen_necron_carrier_s1_4",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
   "fleet": "gen_necron_carrier_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_carrier_s1_5": {
  "key": "gen_necron_carrier_s1_5",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_carrier_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_carrier_s1",
  "name": "Necrons — Harvest Fleet · carrier · s1",
  "faction": "necron",
  "points": 1130,
  "ships": [
   "gen_necron_carrier_s1_0",
   "gen_necron_carrier_s1_0",
   "gen_necron_carrier_s1_0",
   "gen_necron_carrier_s1_1",
   "gen_necron_carrier_s1_2",
   "gen_necron_carrier_s1_2",
   "gen_necron_carrier_s1_2",
   "gen_necron_carrier_s1_2",
   "gen_necron_carrier_s1_3",
   "gen_necron_carrier_s1_4",
   "gen_necron_carrier_s1_5",
   "gen_necron_carrier_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_lance_s1_0": {
  "key": "gen_necron_lance_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_lance_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_lance_s1_1": {
  "key": "gen_necron_lance_s1_1",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
  "type": "Cruiser",
  "faction": "necron",
  "points": 300,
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
   "fleet": "gen_necron_lance_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "One extra re-roll"
   ]
  }
 },
 "gen_necron_lance_s1_2": {
  "key": "gen_necron_lance_s1_2",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_lance_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_lance_s1_3": {
  "key": "gen_necron_lance_s1_3",
  "name": "CAIRN CLASS TOMBSHIP",
  "short": "CAIRN",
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
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_lance_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cairn class tombship",
   "list": "Necrons — Harvest Fleet",
   "section": "Tombships",
   "row": "Cairn class tombship",
   "hulls": 1,
   "note": null,
   "options": [
    "A single tombship may be upgraded to car"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_lance_s1",
  "name": "Necrons — Harvest Fleet · lance · s1",
  "faction": "necron",
  "points": 1170,
  "ships": [
   "gen_necron_lance_s1_0",
   "gen_necron_lance_s1_0",
   "gen_necron_lance_s1_0",
   "gen_necron_lance_s1_1",
   "gen_necron_lance_s1_2",
   "gen_necron_lance_s1_2",
   "gen_necron_lance_s1_2",
   "gen_necron_lance_s1_2",
   "gen_necron_lance_s1_3"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[ase] CAIRN CLASS TOMBSHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[moottori] CAIRN CLASS TOMBSHIP: Sepulchren Ld-testihyökkäys (kohteen Ld −1 ja käskylukko, s. 400) puuttuu moottorista (R2 5.2 #9)"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_torpedo_s1_0": {
  "key": "gen_necron_torpedo_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_torpedo_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_torpedo_s1_1": {
  "key": "gen_necron_torpedo_s1_1",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 180,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_torpedo_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "One extra re-roll"
   ]
  }
 },
 "gen_necron_torpedo_s1_2": {
  "key": "gen_necron_torpedo_s1_2",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_torpedo_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_torpedo_s1_3": {
  "key": "gen_necron_torpedo_s1_3",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_torpedo_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_torpedo_s1_4": {
  "key": "gen_necron_torpedo_s1_4",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
   "fleet": "gen_necron_torpedo_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_torpedo_s1_5": {
  "key": "gen_necron_torpedo_s1_5",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_torpedo_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_torpedo_s1",
  "name": "Necrons — Harvest Fleet · torpedo · s1",
  "faction": "necron",
  "points": 1130,
  "ships": [
   "gen_necron_torpedo_s1_0",
   "gen_necron_torpedo_s1_0",
   "gen_necron_torpedo_s1_0",
   "gen_necron_torpedo_s1_1",
   "gen_necron_torpedo_s1_2",
   "gen_necron_torpedo_s1_2",
   "gen_necron_torpedo_s1_2",
   "gen_necron_torpedo_s1_2",
   "gen_necron_torpedo_s1_3",
   "gen_necron_torpedo_s1_4",
   "gen_necron_torpedo_s1_5",
   "gen_necron_torpedo_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_brawler30_s1_0": {
  "key": "gen_necron_brawler30_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_brawler30_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_brawler30_s1_1": {
  "key": "gen_necron_brawler30_s1_1",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 180,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_brawler30_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "One extra re-roll"
   ]
  }
 },
 "gen_necron_brawler30_s1_2": {
  "key": "gen_necron_brawler30_s1_2",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_brawler30_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_brawler30_s1_3": {
  "key": "gen_necron_brawler30_s1_3",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_brawler30_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_brawler30_s1_4": {
  "key": "gen_necron_brawler30_s1_4",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 155,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_brawler30_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_brawler30_s1_5": {
  "key": "gen_necron_brawler30_s1_5",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 155,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_brawler30_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_brawler30_s1_6": {
  "key": "gen_necron_brawler30_s1_6",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_brawler30_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_brawler30_s1",
  "name": "Necrons — Harvest Fleet · brawler30 · s1",
  "faction": "necron",
  "points": 1185,
  "ships": [
   "gen_necron_brawler30_s1_0",
   "gen_necron_brawler30_s1_0",
   "gen_necron_brawler30_s1_0",
   "gen_necron_brawler30_s1_1",
   "gen_necron_brawler30_s1_2",
   "gen_necron_brawler30_s1_2",
   "gen_necron_brawler30_s1_2",
   "gen_necron_brawler30_s1_2",
   "gen_necron_brawler30_s1_3",
   "gen_necron_brawler30_s1_4",
   "gen_necron_brawler30_s1_5",
   "gen_necron_brawler30_s1_6",
   "gen_necron_brawler30_s1_6"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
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
    4,
    5,
    6,
    7
   ],
   [
    11,
    12
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_escort_s1_0": {
  "key": "gen_necron_escort_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_escort_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_1": {
  "key": "gen_necron_escort_s1_1",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_escort_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_2": {
  "key": "gen_necron_escort_s1_2",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_escort_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_3": {
  "key": "gen_necron_escort_s1_3",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_escort_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_4": {
  "key": "gen_necron_escort_s1_4",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_escort_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_5": {
  "key": "gen_necron_escort_s1_5",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_escort_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_6": {
  "key": "gen_necron_escort_s1_6",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_escort_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_7": {
  "key": "gen_necron_escort_s1_7",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_escort_s1",
   "unit": 7,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_escort_s1_8": {
  "key": "gen_necron_escort_s1_8",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 155,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 1,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_escort_s1",
   "unit": 8,
   "intent": 8,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_escort_s1",
  "name": "Necrons — Harvest Fleet · escort · s1",
  "faction": "necron",
  "points": 1185,
  "ships": [
   "gen_necron_escort_s1_0",
   "gen_necron_escort_s1_0",
   "gen_necron_escort_s1_0",
   "gen_necron_escort_s1_1",
   "gen_necron_escort_s1_1",
   "gen_necron_escort_s1_1",
   "gen_necron_escort_s1_1",
   "gen_necron_escort_s1_2",
   "gen_necron_escort_s1_2",
   "gen_necron_escort_s1_2",
   "gen_necron_escort_s1_2",
   "gen_necron_escort_s1_3",
   "gen_necron_escort_s1_3",
   "gen_necron_escort_s1_3",
   "gen_necron_escort_s1_4",
   "gen_necron_escort_s1_4",
   "gen_necron_escort_s1_5",
   "gen_necron_escort_s1_5",
   "gen_necron_escort_s1_5",
   "gen_necron_escort_s1_6",
   "gen_necron_escort_s1_6",
   "gen_necron_escort_s1_7",
   "gen_necron_escort_s1_7",
   "gen_necron_escort_s1_8"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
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
   ],
   [
    11,
    12,
    13
   ],
   [
    14,
    15
   ],
   [
    16,
    17,
    18
   ],
   [
    19,
    20
   ],
   [
    21,
    22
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
    4,
    5,
    6
   ],
   [
    7,
    8,
    9,
    10
   ],
   [
    11,
    12,
    13
   ],
   [
    14,
    15
   ],
   [
    16,
    17,
    18
   ],
   [
    19,
    20
   ],
   [
    21,
    22
   ]
  ],
  "rerolls": 1,
  "note": null,
  "notes": [],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_maxhp_s1_0": {
  "key": "gen_necron_maxhp_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_maxhp_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_maxhp_s1_1": {
  "key": "gen_necron_maxhp_s1_1",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 180,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_maxhp_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "One extra re-roll"
   ]
  }
 },
 "gen_necron_maxhp_s1_2": {
  "key": "gen_necron_maxhp_s1_2",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_maxhp_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_maxhp_s1_3": {
  "key": "gen_necron_maxhp_s1_3",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_maxhp_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_maxhp_s1_4": {
  "key": "gen_necron_maxhp_s1_4",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
   "fleet": "gen_necron_maxhp_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_maxhp_s1_5": {
  "key": "gen_necron_maxhp_s1_5",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 155,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_maxhp_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_maxhp_s1",
  "name": "Necrons — Harvest Fleet · maxhp · s1",
  "faction": "necron",
  "points": 1165,
  "ships": [
   "gen_necron_maxhp_s1_0",
   "gen_necron_maxhp_s1_0",
   "gen_necron_maxhp_s1_0",
   "gen_necron_maxhp_s1_1",
   "gen_necron_maxhp_s1_2",
   "gen_necron_maxhp_s1_2",
   "gen_necron_maxhp_s1_2",
   "gen_necron_maxhp_s1_2",
   "gen_necron_maxhp_s1_3",
   "gen_necron_maxhp_s1_4",
   "gen_necron_maxhp_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_necron_capital_s1_0": {
  "key": "gen_necron_capital_s1_0",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_capital_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_capital_s1_1": {
  "key": "gen_necron_capital_s1_1",
  "name": "SHROUD CLASS LIGHT CRUISER",
  "short": "SHROUD",
  "type": "Cruiser",
  "faction": "necron",
  "points": 180,
  "speed": 30,
  "turn": 45,
  "shields": 0,
  "hits": 4,
  "turrets": 1,
  "armour": {
   "front": 6,
   "side": 6,
   "rear": 6
  },
  "source": {
   "page": 407,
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
    "arc": "LFR",
    "aw": 0,
    "range": 30,
    "fp": 10,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 5
  },
  "build": {
   "fleet": "gen_necron_capital_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Shroud class light cruiser",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Shroud class light cruiser",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [
    "One extra re-roll"
   ]
  }
 },
 "gen_necron_capital_s1_2": {
  "key": "gen_necron_capital_s1_2",
  "name": "JACKAL CLASS RAIDER",
  "short": "JACKAL",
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
   "fleet": "gen_necron_capital_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Jackal class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Jackal class raiders",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_capital_s1_3": {
  "key": "gen_necron_capital_s1_3",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
  "cmd": {
   "title": "Fleet re-rolls (Necrons — Harvest Fleet, s. 404)",
   "rerolls": 2,
   "scope": "fleet",
   "fleetWide": true
  },
  "build": {
   "fleet": "gen_necron_capital_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_capital_s1_4": {
  "key": "gen_necron_capital_s1_4",
  "name": "SCYTHE CLASS HARVEST SHIP",
  "short": "SCYTHE",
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
   "fleet": "gen_necron_capital_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Scythe class harvest ship",
   "list": "Necrons — Harvest Fleet",
   "section": "Cruisers",
   "row": "Scythe class harvest ship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_necron_capital_s1_5": {
  "key": "gen_necron_capital_s1_5",
  "name": "DIRGE CLASS RAIDER",
  "short": "DIRGE",
  "type": "Escort",
  "faction": "necron",
  "points": 40,
  "speed": 50,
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
   "page": 409,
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
    "fp": 3,
    "lightningArc": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 6
  },
  "build": {
   "fleet": "gen_necron_capital_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Dirge class raiders",
   "list": "Necrons — Harvest Fleet",
   "section": "Raiders",
   "row": "Dirge class raiders",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_necron_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_necron_capital_s1",
  "name": "Necrons — Harvest Fleet · capital · s1",
  "faction": "necron",
  "points": 1130,
  "ships": [
   "gen_necron_capital_s1_0",
   "gen_necron_capital_s1_0",
   "gen_necron_capital_s1_0",
   "gen_necron_capital_s1_1",
   "gen_necron_capital_s1_2",
   "gen_necron_capital_s1_2",
   "gen_necron_capital_s1_2",
   "gen_necron_capital_s1_2",
   "gen_necron_capital_s1_3",
   "gen_necron_capital_s1_4",
   "gen_necron_capital_s1_5",
   "gen_necron_capital_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2
   ],
   [
    4,
    5,
    6,
    7
   ],
   [
    10,
    11
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse",
   "[ase] SCYTHE CLASS HARVEST SHIP: Star pulse generator: moottori ei tunne asetyyppiä starpulse"
  ],
  "list": "Necrons — Harvest Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_mix_s1_0": {
  "key": "gen_tau_mix_s1_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — BORK’AN CONFIGURATION",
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
   "page": null,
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
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_mix_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Bork’an configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Bork’an configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_mix_s1_1": {
  "key": "gen_tau_mix_s1_1",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_mix_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_mix_s1_2": {
  "key": "gen_tau_mix_s1_2",
  "name": "LAR’SHI’VRE (PROTECTOR) CLASS CRUISER — VIOR’LA CONFIGURATION",
  "short": "LAR’SHI’VRE (PROTECTOR)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 185,
  "speed": 20,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": null,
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
    "fp": 2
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
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 45,
    "fp": 4
   },
   {
    "id": "w3",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "F",
    "aw": 3,
    "range": 45,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "str": 1
   },
   {
    "id": "w5",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 5,
    "bays": 1,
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
    "str": 5,
    "arc": "F",
    "aw": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "deflectorFront": true,
  "build": {
   "fleet": "gen_tau_mix_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Protector class starship — Vior’la configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Protector class starship — Vior’la configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_mix_s1_3": {
  "key": "gen_tau_mix_s1_3",
  "name": "LAR’SHI (HERO) CLASS STARSHIP — VASH’YA CONFIGURATION",
  "short": "LAR’SHI (HERO)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 180,
  "speed": 20,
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
   "page": 460,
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
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 6,
    "arc": "F",
    "aw": 1
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w4",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 4,
    "range": 30,
    "str": 2
   },
   {
    "id": "w5",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 5,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_mix_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hero class starship — Vash’ya configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Hero class starship — Vash’ya configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_mix_s1_4": {
  "key": "gen_tau_mix_s1_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — SA’CEA CONFIGURATION",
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
   "page": null,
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
    "fp": 3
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
    "fp": 3
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 30,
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
    "range": 30,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_mix_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Sa’cea configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Sa’cea configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_mix_s1_5": {
  "key": "gen_tau_mix_s1_5",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
  "type": "Battleship",
  "faction": "tau",
  "points": 415,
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
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_mix_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "__fleet_gen_tau_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_mix_s1",
  "name": "Tau — Commerce Protection · mix · s1",
  "faction": "tau",
  "points": 1180,
  "ships": [
   "gen_tau_mix_s1_0",
   "gen_tau_mix_s1_1",
   "gen_tau_mix_s1_1",
   "gen_tau_mix_s1_1",
   "gen_tau_mix_s1_1",
   "gen_tau_mix_s1_2",
   "gen_tau_mix_s1_3",
   "gen_tau_mix_s1_4",
   "gen_tau_mix_s1_5"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_carrier_s1_0": {
  "key": "gen_tau_carrier_s1_0",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_carrier_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_carrier_s1_1": {
  "key": "gen_tau_carrier_s1_1",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — BOR’KAN MK XXIV CONFIGURATION",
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
   "page": null,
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
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 8,
    "arc": "F",
    "aw": 1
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
     "barracuda",
     "manta"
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
  "build": {
   "fleet": "gen_tau_carrier_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Explorer class starship — Bor’kan Mk XXIV configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Bor’kan Mk XXIV configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_carrier_s1_2": {
  "key": "gen_tau_carrier_s1_2",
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
  "build": {
   "fleet": "gen_tau_carrier_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_tau_carrier_s1_3": {
  "key": "gen_tau_carrier_s1_3",
  "name": "OR’ES EL’LEATH (CUSTODIAN) CLASS BATTLESHIP",
  "short": "OR’ES EL’LEATH (CUSTODIAN)",
  "type": "Battleship",
  "faction": "tau",
  "points": 515,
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
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_carrier_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Custodian class starship",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Custodian class starship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "__fleet_gen_tau_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_carrier_s1",
  "name": "Tau — Commerce Protection · carrier · s1",
  "faction": "tau",
  "points": 1155,
  "ships": [
   "gen_tau_carrier_s1_0",
   "gen_tau_carrier_s1_0",
   "gen_tau_carrier_s1_0",
   "gen_tau_carrier_s1_0",
   "gen_tau_carrier_s1_1",
   "gen_tau_carrier_s1_2",
   "gen_tau_carrier_s1_3"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_lance_s1_0": {
  "key": "gen_tau_lance_s1_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — SA’CEA CONFIGURATION",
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
   "page": null,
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
    "fp": 3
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
    "fp": 3
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 30,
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
    "range": 30,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_lance_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Sa’cea configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Sa’cea configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_lance_s1_1": {
  "key": "gen_tau_lance_s1_1",
  "name": "LAR’SHI (HERO) CLASS STARSHIP — VASH’YA CONFIGURATION",
  "short": "LAR’SHI (HERO)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 180,
  "speed": 20,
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
   "page": 460,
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
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 6,
    "arc": "F",
    "aw": 1
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w4",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 4,
    "range": 30,
    "str": 2
   },
   {
    "id": "w5",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 5,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_lance_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hero class starship — Vash’ya configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Hero class starship — Vash’ya configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_lance_s1_2": {
  "key": "gen_tau_lance_s1_2",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — SA’CEA CONFIGURATION",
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
   "page": null,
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
    "fp": 3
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
    "fp": 3
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 30,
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
    "range": 30,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_lance_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Sa’cea configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Sa’cea configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_lance_s1_3": {
  "key": "gen_tau_lance_s1_3",
  "name": "OR’ES EL’LEATH (CUSTODIAN) CLASS BATTLESHIP",
  "short": "OR’ES EL’LEATH (CUSTODIAN)",
  "type": "Battleship",
  "faction": "tau",
  "points": 515,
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
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_lance_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Custodian class starship",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Custodian class starship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "gen_tau_lance_s1_4": {
  "key": "gen_tau_lance_s1_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — BORK’AN CONFIGURATION",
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
   "page": null,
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
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_lance_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Bork’an configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Bork’an configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_lance_s1_5": {
  "key": "gen_tau_lance_s1_5",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — SA’CEA CONFIGURATION",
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
   "page": null,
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
    "fp": 3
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
    "fp": 3
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 30,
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
    "range": 30,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_lance_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Sa’cea configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Sa’cea configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_lance_s1_6": {
  "key": "gen_tau_lance_s1_6",
  "name": "KIR’LA (WARDEN) CLASS GUNSHIP",
  "short": "KIR’LA (WARDEN)",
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
  "build": {
   "fleet": "gen_tau_lance_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Warden class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Warden class gunship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_tau_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_lance_s1",
  "name": "Tau — Commerce Protection · lance · s1",
  "faction": "tau",
  "points": 1195,
  "ships": [
   "gen_tau_lance_s1_0",
   "gen_tau_lance_s1_1",
   "gen_tau_lance_s1_2",
   "gen_tau_lance_s1_3",
   "gen_tau_lance_s1_4",
   "gen_tau_lance_s1_5",
   "gen_tau_lance_s1_6",
   "gen_tau_lance_s1_6"
  ],
  "squads": [
   [
    6,
    7
   ]
  ],
  "squadrons": [
   [
    6,
    7
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_torpedo_s1_0": {
  "key": "gen_tau_torpedo_s1_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — BORK’AN CONFIGURATION",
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
   "page": null,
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
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_torpedo_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Bork’an configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Bork’an configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_torpedo_s1_1": {
  "key": "gen_tau_torpedo_s1_1",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_torpedo_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_torpedo_s1_2": {
  "key": "gen_tau_torpedo_s1_2",
  "name": "LAR’SHI’VRE (PROTECTOR) CLASS CRUISER — VIOR’LA CONFIGURATION",
  "short": "LAR’SHI’VRE (PROTECTOR)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 185,
  "speed": 20,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": null,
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
    "fp": 2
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
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 45,
    "fp": 4
   },
   {
    "id": "w3",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "F",
    "aw": 3,
    "range": 45,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "str": 1
   },
   {
    "id": "w5",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 5,
    "bays": 1,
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
    "str": 5,
    "arc": "F",
    "aw": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "deflectorFront": true,
  "build": {
   "fleet": "gen_tau_torpedo_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Protector class starship — Vior’la configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Protector class starship — Vior’la configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_torpedo_s1_3": {
  "key": "gen_tau_torpedo_s1_3",
  "name": "LAR’SHI (HERO) CLASS STARSHIP — VASH’YA CONFIGURATION",
  "short": "LAR’SHI (HERO)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 180,
  "speed": 20,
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
   "page": 460,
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
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 6,
    "arc": "F",
    "aw": 1
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w4",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 4,
    "range": 30,
    "str": 2
   },
   {
    "id": "w5",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 5,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_torpedo_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hero class starship — Vash’ya configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Hero class starship — Vash’ya configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_torpedo_s1_4": {
  "key": "gen_tau_torpedo_s1_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — SA’CEA CONFIGURATION",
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
   "page": null,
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
    "fp": 3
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
    "fp": 3
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 30,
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
    "range": 30,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_torpedo_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Sa’cea configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Sa’cea configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_torpedo_s1_5": {
  "key": "gen_tau_torpedo_s1_5",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
  "type": "Battleship",
  "faction": "tau",
  "points": 415,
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
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_torpedo_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "__fleet_gen_tau_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_torpedo_s1",
  "name": "Tau — Commerce Protection · torpedo · s1",
  "faction": "tau",
  "points": 1180,
  "ships": [
   "gen_tau_torpedo_s1_0",
   "gen_tau_torpedo_s1_1",
   "gen_tau_torpedo_s1_1",
   "gen_tau_torpedo_s1_1",
   "gen_tau_torpedo_s1_1",
   "gen_tau_torpedo_s1_2",
   "gen_tau_torpedo_s1_3",
   "gen_tau_torpedo_s1_4",
   "gen_tau_torpedo_s1_5"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_brawler30_s1_0": {
  "key": "gen_tau_brawler30_s1_0",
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
  "build": {
   "fleet": "gen_tau_brawler30_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "gen_tau_brawler30_s1_1": {
  "key": "gen_tau_brawler30_s1_1",
  "name": "LAR’SHI (HERO) CLASS STARSHIP — VASH’YA CONFIGURATION",
  "short": "LAR’SHI (HERO)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 180,
  "speed": 20,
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
   "page": 460,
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
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 6,
    "arc": "F",
    "aw": 1
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w4",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 4,
    "range": 30,
    "str": 2
   },
   {
    "id": "w5",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 5,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_brawler30_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hero class starship — Vash’ya configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Hero class starship — Vash’ya configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_brawler30_s1_2": {
  "key": "gen_tau_brawler30_s1_2",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_brawler30_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_brawler30_s1_3": {
  "key": "gen_tau_brawler30_s1_3",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_brawler30_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_brawler30_s1_4": {
  "key": "gen_tau_brawler30_s1_4",
  "name": "KIR’LA (WARDEN) CLASS GUNSHIP",
  "short": "KIR’LA (WARDEN)",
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
  "build": {
   "fleet": "gen_tau_brawler30_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Warden class gunship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Warden class gunship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_brawler30_s1_5": {
  "key": "gen_tau_brawler30_s1_5",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
  "type": "Battleship",
  "faction": "tau",
  "points": 415,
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
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_brawler30_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "gen_tau_brawler30_s1_6": {
  "key": "gen_tau_brawler30_s1_6",
  "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — DAL’YTH CONFIGURATION",
  "short": "IL’FANNOR (MERCHANT)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 110,
  "speed": 15,
  "turn": 45,
  "shields": 1,
  "hits": 6,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": null,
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
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 1,
    "range": 30,
    "str": 1
   },
   {
    "id": "w2",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 2,
    "range": 30,
    "str": 1
   },
   {
    "id": "w3",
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
    "id": "w4",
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
   "fleet": "gen_tau_brawler30_s1",
   "unit": 6,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Merchant class starship — Dal’yth configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Merchant class starship — Dal’yth configuration",
   "hulls": 1,
   "note": null,
   "options": [
    "Later examples of the Il’fannor were pro"
   ],
   "upgrades": []
  }
 },
 "gen_tau_brawler30_s1_7": {
  "key": "gen_tau_brawler30_s1_7",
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
  "build": {
   "fleet": "gen_tau_brawler30_s1",
   "unit": 7,
   "intent": 8,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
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
 "__fleet_gen_tau_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_brawler30_s1",
  "name": "Tau — Commerce Protection · brawler30 · s1",
  "faction": "tau",
  "points": 1195,
  "ships": [
   "gen_tau_brawler30_s1_0",
   "gen_tau_brawler30_s1_1",
   "gen_tau_brawler30_s1_2",
   "gen_tau_brawler30_s1_2",
   "gen_tau_brawler30_s1_2",
   "gen_tau_brawler30_s1_3",
   "gen_tau_brawler30_s1_3",
   "gen_tau_brawler30_s1_3",
   "gen_tau_brawler30_s1_4",
   "gen_tau_brawler30_s1_4",
   "gen_tau_brawler30_s1_5",
   "gen_tau_brawler30_s1_6",
   "gen_tau_brawler30_s1_7",
   "gen_tau_brawler30_s1_7"
  ],
  "squads": [
   [
    2,
    3,
    4
   ],
   [
    5,
    6,
    7
   ],
   [
    8,
    9
   ],
   [
    12,
    13
   ]
  ],
  "squadrons": [
   [
    2,
    3,
    4
   ],
   [
    5,
    6,
    7
   ],
   [
    8,
    9
   ],
   [
    12,
    13
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_escort_s1_0": {
  "key": "gen_tau_escort_s1_0",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_escort_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_escort_s1_1": {
  "key": "gen_tau_escort_s1_1",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_escort_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_escort_s1_2": {
  "key": "gen_tau_escort_s1_2",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_escort_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_escort_s1_3": {
  "key": "gen_tau_escort_s1_3",
  "name": "KIR’SHASVRE (CASTELLAN) CLASS ESCORT",
  "short": "KIR’SHASVRE (CASTELLAN)",
  "type": "Escort",
  "faction": "tau",
  "points": 235,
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
   "page": 474,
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
    "arc": "LFR",
    "aw": 0,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Castellan class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Castellan class starship",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "gen_tau_escort_s1_3_1": {
  "key": "gen_tau_escort_s1_3_1",
  "name": "KIR’SHASVRE (CASTELLAN) CLASS ESCORT",
  "short": "KIR’SHASVRE (CASTELLAN)",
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
   "page": 474,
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
    "arc": "LFR",
    "aw": 0,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_escort_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Castellan class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Castellan class starship",
   "hulls": 3,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_escort_s1_4": {
  "key": "gen_tau_escort_s1_4",
  "name": "KIR’SHASVRE (CASTELLAN) CLASS ESCORT",
  "short": "KIR’SHASVRE (CASTELLAN)",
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
   "page": 474,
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
    "arc": "LFR",
    "aw": 0,
    "range": 45,
    "fp": 2
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_escort_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Castellan class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Castellan class starship",
   "hulls": 5,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_escort_s1_5": {
  "key": "gen_tau_escort_s1_5",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_escort_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 2,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "__fleet_gen_tau_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_escort_s1",
  "name": "Tau — Commerce Protection · escort · s1",
  "faction": "tau",
  "points": 1130,
  "ships": [
   "gen_tau_escort_s1_0",
   "gen_tau_escort_s1_0",
   "gen_tau_escort_s1_0",
   "gen_tau_escort_s1_0",
   "gen_tau_escort_s1_1",
   "gen_tau_escort_s1_1",
   "gen_tau_escort_s1_1",
   "gen_tau_escort_s1_2",
   "gen_tau_escort_s1_2",
   "gen_tau_escort_s1_3",
   "gen_tau_escort_s1_3_1",
   "gen_tau_escort_s1_3_1",
   "gen_tau_escort_s1_3_1",
   "gen_tau_escort_s1_4",
   "gen_tau_escort_s1_4",
   "gen_tau_escort_s1_4",
   "gen_tau_escort_s1_4",
   "gen_tau_escort_s1_4",
   "gen_tau_escort_s1_5",
   "gen_tau_escort_s1_5"
  ],
  "squads": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6
   ],
   [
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
    16,
    17
   ],
   [
    18,
    19
   ]
  ],
  "squadrons": [
   [
    0,
    1,
    2,
    3
   ],
   [
    4,
    5,
    6
   ],
   [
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
    16,
    17
   ],
   [
    18,
    19
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_maxhp_s1_0": {
  "key": "gen_tau_maxhp_s1_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — BORK’AN CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 120,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": null,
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
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_maxhp_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Bork’an configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Bork’an configuration",
   "hulls": 1,
   "note": null,
   "options": [
    "Emissary class cruisers can be equipped "
   ],
   "upgrades": []
  }
 },
 "gen_tau_maxhp_s1_1": {
  "key": "gen_tau_maxhp_s1_1",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_maxhp_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_maxhp_s1_2": {
  "key": "gen_tau_maxhp_s1_2",
  "name": "LAR’SHI’VRE (PROTECTOR) CLASS CRUISER — VIOR’LA CONFIGURATION",
  "short": "LAR’SHI’VRE (PROTECTOR)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 185,
  "speed": 20,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": null,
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
    "fp": 2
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
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 45,
    "fp": 4
   },
   {
    "id": "w3",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "F",
    "aw": 3,
    "range": 45,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "str": 1
   },
   {
    "id": "w5",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 5,
    "bays": 1,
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
    "str": 5,
    "arc": "F",
    "aw": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "deflectorFront": true,
  "build": {
   "fleet": "gen_tau_maxhp_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Protector class starship — Vior’la configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Protector class starship — Vior’la configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_maxhp_s1_3": {
  "key": "gen_tau_maxhp_s1_3",
  "name": "LAR’SHI (HERO) CLASS STARSHIP — VASH’YA CONFIGURATION",
  "short": "LAR’SHI (HERO)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 180,
  "speed": 20,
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
   "page": 460,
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
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 6,
    "arc": "F",
    "aw": 1
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w4",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 4,
    "range": 30,
    "str": 2
   },
   {
    "id": "w5",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 5,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_maxhp_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hero class starship — Vash’ya configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Hero class starship — Vash’ya configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_maxhp_s1_4": {
  "key": "gen_tau_maxhp_s1_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — SA’CEA CONFIGURATION",
  "short": "IL’PORRUI (EMISSARY)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 120,
  "speed": 20,
  "turn": 90,
  "shields": 1,
  "hits": 4,
  "turrets": 2,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": null,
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
    "fp": 3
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
    "fp": 3
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 30,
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
    "range": 30,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_maxhp_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Sa’cea configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Sa’cea configuration",
   "hulls": 1,
   "note": null,
   "options": [
    "Emissary class cruisers can be equipped "
   ],
   "upgrades": []
  }
 },
 "gen_tau_maxhp_s1_5": {
  "key": "gen_tau_maxhp_s1_5",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
  "type": "Battleship",
  "faction": "tau",
  "points": 415,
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
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_maxhp_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "__fleet_gen_tau_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_maxhp_s1",
  "name": "Tau — Commerce Protection · maxhp · s1",
  "faction": "tau",
  "points": 1200,
  "ships": [
   "gen_tau_maxhp_s1_0",
   "gen_tau_maxhp_s1_1",
   "gen_tau_maxhp_s1_1",
   "gen_tau_maxhp_s1_1",
   "gen_tau_maxhp_s1_1",
   "gen_tau_maxhp_s1_2",
   "gen_tau_maxhp_s1_3",
   "gen_tau_maxhp_s1_4",
   "gen_tau_maxhp_s1_5"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tau_capital_s1_0": {
  "key": "gen_tau_capital_s1_0",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — BORK’AN CONFIGURATION",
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
   "page": null,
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
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_capital_s1",
   "unit": 0,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Bork’an configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Bork’an configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_capital_s1_1": {
  "key": "gen_tau_capital_s1_1",
  "name": "KIR’QATH (DEFENDER) CLASS STARSHIP",
  "short": "KIR’QATH (DEFENDER)",
  "type": "Escort",
  "faction": "tau",
  "points": 45,
  "speed": 20,
  "turn": 45,
  "shields": 1,
  "hits": 1,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 464,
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
    "fp": 3
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 2,
    "arc": "F",
    "aw": 1
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_capital_s1",
   "unit": 1,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Defender class starship",
   "list": "Tau — Commerce Protection",
   "section": "ESCORTS",
   "row": "Defender class starship",
   "hulls": 4,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_capital_s1_2": {
  "key": "gen_tau_capital_s1_2",
  "name": "LAR’SHI’VRE (PROTECTOR) CLASS CRUISER — VIOR’LA CONFIGURATION",
  "short": "LAR’SHI’VRE (PROTECTOR)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 185,
  "speed": 20,
  "turn": 90,
  "shields": 2,
  "hits": 6,
  "turrets": 3,
  "armour": {
   "front": 6,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": null,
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
    "fp": 2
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
    "fp": 2
   },
   {
    "id": "w2",
    "name": "Prow Railgun battery",
    "fi": "Prow Railgun battery",
    "type": "battery",
    "loc": "prow",
    "arc": "F",
    "aw": 2,
    "range": 45,
    "fp": 4
   },
   {
    "id": "w3",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "F",
    "aw": 3,
    "range": 45,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "str": 1
   },
   {
    "id": "w5",
    "name": "Prow launch bays",
    "fi": "Prow launch bays",
    "type": "bay",
    "loc": "prow",
    "aw": 5,
    "bays": 1,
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
    "str": 5,
    "arc": "F",
    "aw": 6
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "deflectorFront": true,
  "build": {
   "fleet": "gen_tau_capital_s1",
   "unit": 2,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Protector class starship — Vior’la configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Protector class starship — Vior’la configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_capital_s1_3": {
  "key": "gen_tau_capital_s1_3",
  "name": "LAR’SHI (HERO) CLASS STARSHIP — VASH’YA CONFIGURATION",
  "short": "LAR’SHI (HERO)",
  "type": "Cruiser",
  "faction": "tau",
  "points": 180,
  "speed": 20,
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
   "page": 460,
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
    "fp": 4
   },
   {
    "id": "w1",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 6,
    "arc": "F",
    "aw": 1
   },
   {
    "id": "w2",
    "name": "Port launch bays",
    "fi": "Port launch bays",
    "type": "bay",
    "loc": "port",
    "aw": 2,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w3",
    "name": "Starboard launch bays",
    "fi": "Starboard launch bays",
    "type": "bay",
    "loc": "starboard",
    "aw": 3,
    "bays": 1,
    "craft": [
     "barracuda",
     "manta"
    ]
   },
   {
    "id": "w4",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 4,
    "range": 30,
    "str": 2
   },
   {
    "id": "w5",
    "name": "Starboard ion cannon",
    "fi": "Starboard ion cannon",
    "type": "lance",
    "loc": "starboard",
    "arc": "FR",
    "aw": 5,
    "range": 30,
    "str": 2
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 2
  },
  "boardingValueMultiplier": 0.5,
  "build": {
   "fleet": "gen_tau_capital_s1",
   "unit": 3,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hero class starship — Vash’ya configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Hero class starship — Vash’ya configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_capital_s1_4": {
  "key": "gen_tau_capital_s1_4",
  "name": "IL’PORRUI (EMISSARY) CLASS ENVOY SHIP — SA’CEA CONFIGURATION",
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
   "page": null,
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
    "fp": 3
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
    "fp": 3
   },
   {
    "id": "w2",
    "name": "Port ion cannon",
    "fi": "Port ion cannon",
    "type": "lance",
    "loc": "port",
    "arc": "LF",
    "aw": 2,
    "range": 30,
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
    "range": 30,
    "str": 1
   },
   {
    "id": "w4",
    "name": "Prow gravitic launcher",
    "fi": "Prow gravitic launcher",
    "loc": "prow",
    "type": "torpedo",
    "gravitic": true,
    "speed": 40,
    "minSpeed": 20,
    "str": 3,
    "arc": "F",
    "aw": 4
   }
  ],
  "defence": {
   "kind": "shields",
   "shields": 1
  },
  "build": {
   "fleet": "gen_tau_capital_s1",
   "unit": 4,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Emissary class starship — Sa’cea configuration",
   "list": "Tau — Commerce Protection",
   "section": "Cruisers",
   "row": "Emissary class starship — Sa’cea configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": []
  }
 },
 "gen_tau_capital_s1_5": {
  "key": "gen_tau_capital_s1_5",
  "name": "GAL’LEATH (EXPLORER) CLASS STARSHIP — VASH’YA MK XXIII CONFIGURATION",
  "short": "GAL’LEATH (EXPLORER)",
  "type": "Battleship",
  "faction": "tau",
  "points": 415,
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
  "ldFixed": 9,
  "excellentPilots": true,
  "cmd": {
   "title": "Kor’O’Mesme* (Ld 9)",
   "rerolls": 4,
   "scope": "fleet"
  },
  "build": {
   "fleet": "gen_tau_capital_s1",
   "unit": 5,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "list": "Tau — Commerce Protection",
   "section": "Battleships",
   "row": "Explorer class starship — Vash’ya Mk XXIII configuration",
   "hulls": 1,
   "note": null,
   "options": [],
   "upgrades": [],
   "commander": "Kor’O’Mesme* (Ld 9)"
  },
  "commander": "Kor’O’Mesme* (Ld 9)"
 },
 "__fleet_gen_tau_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_tau_capital_s1",
  "name": "Tau — Commerce Protection · capital · s1",
  "faction": "tau",
  "points": 1180,
  "ships": [
   "gen_tau_capital_s1_0",
   "gen_tau_capital_s1_1",
   "gen_tau_capital_s1_1",
   "gen_tau_capital_s1_1",
   "gen_tau_capital_s1_1",
   "gen_tau_capital_s1_2",
   "gen_tau_capital_s1_3",
   "gen_tau_capital_s1_4",
   "gen_tau_capital_s1_5"
  ],
  "squads": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "squadrons": [
   [
    1,
    2,
    3,
    4
   ]
  ],
  "rerolls": 4,
  "note": null,
  "notes": [],
  "list": "Tau — Commerce Protection",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tyranid_mix_s1_0": {
  "key": "gen_tyranid_mix_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 380,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 11,
  "turrets": 5,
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
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   },
   {
    "id": "w1",
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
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
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "cmd": {
   "title": "Hive Mind Imperative + Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "imperatives": 1,
   "fleetWide": true,
   "parts": [
    {
     "title": "Hive Mind Imperative",
     "rerolls": 0,
     "scope": "fleet",
     "imperatives": 1
    },
    {
     "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
     "rerolls": 2,
     "scope": "fleet",
     "fleetWide": true
    }
   ]
  },
  "build": {
   "fleet": "gen_tyranid_mix_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Feeder tentacles & massive claws",
    "Thorax — Launch bays"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Hive Mind Imperative",
    "Solar Vanes",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_mix_s1_1": {
  "key": "gen_tyranid_mix_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 355,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 11,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "thorax",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "fp": 8,
    "pyroAcid": true
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "build": {
   "fleet": "gen_tyranid_mix_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Pyro-acid battery",
    "Port/starboard set 1 — Bio-plasma discha"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_mix_s1_2": {
  "key": "gen_tyranid_mix_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_mix_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 10,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_mix_s1_3": {
  "key": "gen_tyranid_mix_s1_3",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "build": {
   "fleet": "gen_tyranid_mix_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_mix_s1_4": {
  "key": "gen_tyranid_mix_s1_4",
  "name": "KRAKEN",
  "short": "KRAKEN",
  "type": "Escort",
  "faction": "tyranid",
  "points": 55,
  "speed": 30,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 6,
    "pyroAcid": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 4,
   "always": true,
   "note": "Kraken 4+ (Fleets s. 435)"
  },
  "build": {
   "fleet": "gen_tyranid_mix_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kraken",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Kraken",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Solar Vanes"
   ]
  }
 },
 "gen_tyranid_mix_s1_5": {
  "key": "gen_tyranid_mix_s1_5",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_mix_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 4,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_mix_s1_6": {
  "key": "gen_tyranid_mix_s1_6",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "build": {
   "fleet": "gen_tyranid_mix_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_tyranid_mix_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_mix_s1",
  "name": "Tyranids — Hive Fleet · mix · s1",
  "faction": "tyranid",
  "points": 1200,
  "ships": [
   "gen_tyranid_mix_s1_0",
   "gen_tyranid_mix_s1_1",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_2",
   "gen_tyranid_mix_s1_3",
   "gen_tyranid_mix_s1_4",
   "gen_tyranid_mix_s1_5",
   "gen_tyranid_mix_s1_5",
   "gen_tyranid_mix_s1_5",
   "gen_tyranid_mix_s1_5",
   "gen_tyranid_mix_s1_6"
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
    9,
    10,
    11
   ],
   [
    12
   ],
   [
    13
   ],
   [
    14,
    15,
    16,
    17
   ],
   [
    18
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
    9,
    10,
    11
   ],
   [
    12
   ],
   [
    13
   ],
   [
    14,
    15,
    16,
    17
   ],
   [
    18
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  },
  "imperatives": 1
 },
 "gen_tyranid_carrier_s1_0": {
  "key": "gen_tyranid_carrier_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 295,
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
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   },
   {
    "id": "w1",
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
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
   },
   {
    "id": "w8",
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
  "ldFixed": 8,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Feeder tentacles & massive claws",
    "Thorax — Launch bays",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Launch bays",
    "Port/starboard set 3 — Launch bays"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_carrier_s1_1": {
  "key": "gen_tyranid_carrier_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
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
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "thorax",
    "arc": "LFR",
    "aw": 5,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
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
  "ldFixed": 8,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Bio-plasma discharge",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Bio-plasma discha",
    "Port/starboard set 3 — Launch bays"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_carrier_s1_2": {
  "key": "gen_tyranid_carrier_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 20,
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 2,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": [
    "Solar Vanes"
   ]
  }
 },
 "gen_tyranid_carrier_s1_3": {
  "key": "gen_tyranid_carrier_s1_3",
  "name": "CRUISER",
  "short": "CRUISER",
  "type": "Cruiser",
  "faction": "tyranid",
  "points": 115,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 8,
  "turrets": 2,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 434,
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
    "str": 4,
    "boarding": true
   },
   {
    "id": "w1",
    "name": "Massive claws",
    "fi": "Massive claws",
    "type": "contact",
    "loc": "thorax",
    "arc": "F",
    "aw": 5,
    "mode": "claws",
    "pairs": 1
   }
  ],
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cruiser",
   "list": "Tyranids — Hive Fleet",
   "section": "CAPITAL SHIPS",
   "row": "Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Massive claws"
   ],
   "upgrades": [
    "Reinforced Carapace ×2 (+2 Hits)"
   ]
  }
 },
 "gen_tyranid_carrier_s1_4": {
  "key": "gen_tyranid_carrier_s1_4",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
  "type": "Escort",
  "faction": "tyranid",
  "points": 35,
  "speed": 25,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2,
    "pyroAcid": true
   }
  ],
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_carrier_s1_5": {
  "key": "gen_tyranid_carrier_s1_5",
  "name": "KRAKEN",
  "short": "KRAKEN",
  "type": "Escort",
  "faction": "tyranid",
  "points": 40,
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
    "name": "Boarding torpedoes",
    "fi": "Boarding torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "F",
    "aw": 4,
    "speed": 15,
    "str": 2,
    "boarding": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 4,
   "always": true,
   "note": "Kraken 4+ (Fleets s. 435)"
  },
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kraken",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Kraken",
   "hulls": 3,
   "note": null,
   "options": [
    "Weapon — Boarding torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_carrier_s1_6": {
  "key": "gen_tyranid_carrier_s1_6",
  "name": "KRAKEN",
  "short": "KRAKEN",
  "type": "Escort",
  "faction": "tyranid",
  "points": 45,
  "speed": 30,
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
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kraken",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Kraken",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": [
    "Solar Vanes"
   ]
  }
 },
 "gen_tyranid_carrier_s1_7": {
  "key": "gen_tyranid_carrier_s1_7",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 20,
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
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 7,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 3,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": [
    "Solar Vanes"
   ]
  }
 },
 "gen_tyranid_carrier_s1_8": {
  "key": "gen_tyranid_carrier_s1_8",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 8,
   "intent": 8,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 5,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_carrier_s1_9": {
  "key": "gen_tyranid_carrier_s1_9",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 9,
   "intent": 9,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_carrier_s1_10": {
  "key": "gen_tyranid_carrier_s1_10",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 10,
   "intent": 10,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 2,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_carrier_s1_11": {
  "key": "gen_tyranid_carrier_s1_11",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_carrier_s1",
   "unit": 11,
   "intent": 11,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_tyranid_carrier_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_carrier_s1",
  "name": "Tyranids — Hive Fleet · carrier · s1",
  "faction": "tyranid",
  "points": 1200,
  "ships": [
   "gen_tyranid_carrier_s1_0",
   "gen_tyranid_carrier_s1_1",
   "gen_tyranid_carrier_s1_2",
   "gen_tyranid_carrier_s1_2",
   "gen_tyranid_carrier_s1_3",
   "gen_tyranid_carrier_s1_4",
   "gen_tyranid_carrier_s1_5",
   "gen_tyranid_carrier_s1_5",
   "gen_tyranid_carrier_s1_5",
   "gen_tyranid_carrier_s1_6",
   "gen_tyranid_carrier_s1_7",
   "gen_tyranid_carrier_s1_7",
   "gen_tyranid_carrier_s1_7",
   "gen_tyranid_carrier_s1_8",
   "gen_tyranid_carrier_s1_8",
   "gen_tyranid_carrier_s1_8",
   "gen_tyranid_carrier_s1_8",
   "gen_tyranid_carrier_s1_8",
   "gen_tyranid_carrier_s1_9",
   "gen_tyranid_carrier_s1_10",
   "gen_tyranid_carrier_s1_10",
   "gen_tyranid_carrier_s1_11"
  ],
  "squads": [
   [
    2,
    3
   ],
   [
    5
   ],
   [
    6,
    7,
    8
   ],
   [
    9
   ],
   [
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
   ],
   [
    18
   ],
   [
    19,
    20
   ],
   [
    21
   ]
  ],
  "squadrons": [
   [
    2,
    3
   ],
   [
    5
   ],
   [
    6,
    7,
    8
   ],
   [
    9
   ],
   [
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
   ],
   [
    18
   ],
   [
    19,
    20
   ],
   [
    21
   ]
  ],
  "rerolls": 0,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  }
 },
 "gen_tyranid_lance_s1_0": {
  "key": "gen_tyranid_lance_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 455,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 12,
  "turrets": 5,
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
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w1",
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "thorax",
    "arc": "LFR",
    "aw": 5,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w4",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w5",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w6",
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
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "cmd": {
   "title": "Hive Mind Imperative + Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "imperatives": 1,
   "fleetWide": true,
   "parts": [
    {
     "title": "Hive Mind Imperative",
     "rerolls": 0,
     "scope": "fleet",
     "imperatives": 1
    },
    {
     "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
     "rerolls": 2,
     "scope": "fleet",
     "fleetWide": true
    }
   ]
  },
  "build": {
   "fleet": "gen_tyranid_lance_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Bio-plasma spines",
    "Thorax — Bio-plasma discharge",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Bio-plasma discha",
    "Port/starboard set 3 — Bio-plasma discha"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Hive Mind Imperative",
    "Solar Vanes",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace ×2 (+2 Hits)"
   ]
  }
 },
 "gen_tyranid_lance_s1_1": {
  "key": "gen_tyranid_lance_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 360,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 12,
  "turrets": 5,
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
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w1",
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "thorax",
    "arc": "LFR",
    "aw": 5,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w4",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w5",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w6",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w7",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 8,
  "build": {
   "fleet": "gen_tyranid_lance_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Bio-plasma spines",
    "Thorax — Bio-plasma discharge",
    "Port/starboard set 1 — Bio-plasma discha",
    "Port/starboard set 2 — Bio-plasma discha",
    "Port/starboard set 3 — Bio-plasma discha"
   ],
   "upgrades": [
    "Hive Mind Influence re-roll",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace ×2 (+2 Hits)"
   ]
  }
 },
 "gen_tyranid_lance_s1_2": {
  "key": "gen_tyranid_lance_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 35,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 3,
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
    "name": "Feeder tentacles",
    "fi": "Feeder tentacles",
    "type": "contact",
    "loc": "hull",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   }
  ],
  "spores": 3,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_lance_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 5,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": [
    "Extra Spore Cysts ×2 (+2 spore cysts)"
   ]
  }
 },
 "gen_tyranid_lance_s1_3": {
  "key": "gen_tyranid_lance_s1_3",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "build": {
   "fleet": "gen_tyranid_lance_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 3,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_lance_s1_4": {
  "key": "gen_tyranid_lance_s1_4",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 25,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_lance_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_lance_s1_5": {
  "key": "gen_tyranid_lance_s1_5",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "build": {
   "fleet": "gen_tyranid_lance_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 5,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_lance_s1_6": {
  "key": "gen_tyranid_lance_s1_6",
  "name": "KRAKEN",
  "short": "KRAKEN",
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
  "build": {
   "fleet": "gen_tyranid_lance_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kraken",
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
 "__fleet_gen_tyranid_lance_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_lance_s1",
  "name": "Tyranids — Hive Fleet · lance · s1",
  "faction": "tyranid",
  "points": 1195,
  "ships": [
   "gen_tyranid_lance_s1_0",
   "gen_tyranid_lance_s1_1",
   "gen_tyranid_lance_s1_2",
   "gen_tyranid_lance_s1_2",
   "gen_tyranid_lance_s1_2",
   "gen_tyranid_lance_s1_2",
   "gen_tyranid_lance_s1_2",
   "gen_tyranid_lance_s1_3",
   "gen_tyranid_lance_s1_3",
   "gen_tyranid_lance_s1_3",
   "gen_tyranid_lance_s1_4",
   "gen_tyranid_lance_s1_5",
   "gen_tyranid_lance_s1_5",
   "gen_tyranid_lance_s1_5",
   "gen_tyranid_lance_s1_5",
   "gen_tyranid_lance_s1_5",
   "gen_tyranid_lance_s1_6",
   "gen_tyranid_lance_s1_6"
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
    9
   ],
   [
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
    17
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
    9
   ],
   [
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
    17
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  },
  "imperatives": 1
 },
 "gen_tyranid_torpedo_s1_0": {
  "key": "gen_tyranid_torpedo_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 385,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 11,
  "turrets": 5,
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
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "prow",
    "arc": "LFR",
    "aw": 2,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w1",
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "thorax",
    "arc": "LFR",
    "aw": 5,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "cmd": {
   "title": "Hive Mind Imperative + Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "imperatives": 1,
   "fleetWide": true,
   "parts": [
    {
     "title": "Hive Mind Imperative",
     "rerolls": 0,
     "scope": "fleet",
     "imperatives": 1
    },
    {
     "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
     "rerolls": 2,
     "scope": "fleet",
     "fleetWide": true
    }
   ]
  },
  "build": {
   "fleet": "gen_tyranid_torpedo_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Bio-plasma spines",
    "Thorax — Bio-plasma discharge"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Hive Mind Imperative",
    "Solar Vanes",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_torpedo_s1_1": {
  "key": "gen_tyranid_torpedo_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 270,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "thorax",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "fp": 8,
    "pyroAcid": true
   },
   {
    "id": "w2",
    "name": "Port Pyro-acid battery",
    "fi": "Port Pyro-acid battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 7,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w3",
    "name": "Starboard Pyro-acid battery",
    "fi": "Starboard Pyro-acid battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 8,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 8,
  "build": {
   "fleet": "gen_tyranid_torpedo_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Pyro-acid battery",
    "Port/starboard set 1 — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_torpedo_s1_2": {
  "key": "gen_tyranid_torpedo_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 20,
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
  "build": {
   "fleet": "gen_tyranid_torpedo_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 12,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": [
    "Solar Vanes"
   ]
  }
 },
 "gen_tyranid_torpedo_s1_3": {
  "key": "gen_tyranid_torpedo_s1_3",
  "name": "CRUISER",
  "short": "CRUISER",
  "type": "Cruiser",
  "faction": "tyranid",
  "points": 165,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 7,
  "turrets": 3,
  "armour": {
   "front": 5,
   "side": 5,
   "rear": 5
  },
  "source": {
   "page": 434,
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
    "str": 4,
    "boarding": true
   },
   {
    "id": "w1",
    "name": "Massive claws",
    "fi": "Massive claws",
    "type": "contact",
    "loc": "thorax",
    "arc": "F",
    "aw": 5,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma discharge",
    "fi": "Port Bio-plasma discharge",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Starboard Bio-plasma discharge",
    "fi": "Starboard Bio-plasma discharge",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 3,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "build": {
   "fleet": "gen_tyranid_torpedo_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Cruiser",
   "list": "Tyranids — Hive Fleet",
   "section": "CAPITAL SHIPS",
   "row": "Cruiser",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Massive claws",
    "Port/starboard set 1 — Bio-plasma discha"
   ],
   "upgrades": [
    "Hive Mind Influence re-roll",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_torpedo_s1_4": {
  "key": "gen_tyranid_torpedo_s1_4",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "build": {
   "fleet": "gen_tyranid_torpedo_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_tyranid_torpedo_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_torpedo_s1",
  "name": "Tyranids — Hive Fleet · torpedo · s1",
  "faction": "tyranid",
  "points": 1195,
  "ships": [
   "gen_tyranid_torpedo_s1_0",
   "gen_tyranid_torpedo_s1_1",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_2",
   "gen_tyranid_torpedo_s1_3",
   "gen_tyranid_torpedo_s1_4"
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
    9,
    10,
    11,
    12,
    13
   ],
   [
    15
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
    9,
    10,
    11,
    12,
    13
   ],
   [
    15
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  },
  "imperatives": 1
 },
 "gen_tyranid_brawler30_s1_0": {
  "key": "gen_tyranid_brawler30_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 440,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 12,
  "turrets": 5,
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
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   },
   {
    "id": "w1",
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "thorax",
    "arc": "LFR",
    "aw": 5,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Port Pyro-acid battery",
    "fi": "Port Pyro-acid battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 7,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w4",
    "name": "Port Pyro-acid battery",
    "fi": "Port Pyro-acid battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 7,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w5",
    "name": "Starboard Pyro-acid battery",
    "fi": "Starboard Pyro-acid battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 8,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w6",
    "name": "Starboard Pyro-acid battery",
    "fi": "Starboard Pyro-acid battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 8,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w7",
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
    "id": "w8",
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
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "cmd": {
   "title": "Hive Mind Imperative + Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "imperatives": 1,
   "fleetWide": true,
   "parts": [
    {
     "title": "Hive Mind Imperative",
     "rerolls": 0,
     "scope": "fleet",
     "imperatives": 1
    },
    {
     "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
     "rerolls": 2,
     "scope": "fleet",
     "fleetWide": true
    }
   ]
  },
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Feeder tentacles & massive claws",
    "Thorax — Bio-plasma discharge",
    "Port/starboard set 1 — Launch bays",
    "Port/starboard set 2 — Pyro-acid battery",
    "Port/starboard set 3 — Pyro-acid battery"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Hive Mind Imperative",
    "Solar Vanes",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace ×2 (+2 Hits)"
   ]
  }
 },
 "gen_tyranid_brawler30_s1_1": {
  "key": "gen_tyranid_brawler30_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 345,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 12,
  "turrets": 5,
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
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   },
   {
    "id": "w1",
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
    "name": "Bio-plasma spines",
    "fi": "Bio-plasma spines",
    "type": "lance",
    "loc": "thorax",
    "arc": "LFR",
    "aw": 5,
    "range": 15,
    "str": 4,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Port Pyro-acid battery",
    "fi": "Port Pyro-acid battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 7,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w4",
    "name": "Port Pyro-acid battery",
    "fi": "Port Pyro-acid battery",
    "type": "battery",
    "loc": "port",
    "arc": "L",
    "aw": 7,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w5",
    "name": "Starboard Pyro-acid battery",
    "fi": "Starboard Pyro-acid battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 8,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w6",
    "name": "Starboard Pyro-acid battery",
    "fi": "Starboard Pyro-acid battery",
    "type": "battery",
    "loc": "starboard",
    "arc": "R",
    "aw": 8,
    "range": 30,
    "fp": 4,
    "pyroAcid": true
   },
   {
    "id": "w7",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w8",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 8,
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Feeder tentacles & massive claws",
    "Thorax — Bio-plasma discharge",
    "Port/starboard set 1 — Pyro-acid battery",
    "Port/starboard set 2 — Bio-plasma discha",
    "Port/starboard set 3 — Pyro-acid battery"
   ],
   "upgrades": [
    "Hive Mind Influence re-roll",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace ×2 (+2 Hits)"
   ]
  }
 },
 "gen_tyranid_brawler30_s1_2": {
  "key": "gen_tyranid_brawler30_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 40,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 3,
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
  "spores": 3,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 5,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Extra Spore Cysts ×2 (+2 spore cysts)"
   ]
  }
 },
 "gen_tyranid_brawler30_s1_3": {
  "key": "gen_tyranid_brawler30_s1_3",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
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
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 2,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_brawler30_s1_4": {
  "key": "gen_tyranid_brawler30_s1_4",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
  "type": "Escort",
  "faction": "tyranid",
  "points": 35,
  "speed": 25,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_brawler30_s1_5": {
  "key": "gen_tyranid_brawler30_s1_5",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 5,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_brawler30_s1_6": {
  "key": "gen_tyranid_brawler30_s1_6",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_brawler30_s1_7": {
  "key": "gen_tyranid_brawler30_s1_7",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "build": {
   "fleet": "gen_tyranid_brawler30_s1",
   "unit": 7,
   "intent": 7,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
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
 "__fleet_gen_tyranid_brawler30_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_brawler30_s1",
  "name": "Tyranids — Hive Fleet · brawler30 · s1",
  "faction": "tyranid",
  "points": 1195,
  "ships": [
   "gen_tyranid_brawler30_s1_0",
   "gen_tyranid_brawler30_s1_1",
   "gen_tyranid_brawler30_s1_2",
   "gen_tyranid_brawler30_s1_2",
   "gen_tyranid_brawler30_s1_2",
   "gen_tyranid_brawler30_s1_2",
   "gen_tyranid_brawler30_s1_2",
   "gen_tyranid_brawler30_s1_3",
   "gen_tyranid_brawler30_s1_3",
   "gen_tyranid_brawler30_s1_4",
   "gen_tyranid_brawler30_s1_5",
   "gen_tyranid_brawler30_s1_5",
   "gen_tyranid_brawler30_s1_5",
   "gen_tyranid_brawler30_s1_5",
   "gen_tyranid_brawler30_s1_5",
   "gen_tyranid_brawler30_s1_6",
   "gen_tyranid_brawler30_s1_7"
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
    8
   ],
   [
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
    15
   ],
   [
    16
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
    8
   ],
   [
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
    15
   ],
   [
    16
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  },
  "imperatives": 1
 },
 "gen_tyranid_escort_s1_0": {
  "key": "gen_tyranid_escort_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 380,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 11,
  "turrets": 5,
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
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   },
   {
    "id": "w1",
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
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
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "cmd": {
   "title": "Hive Mind Imperative + Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "imperatives": 1,
   "fleetWide": true,
   "parts": [
    {
     "title": "Hive Mind Imperative",
     "rerolls": 0,
     "scope": "fleet",
     "imperatives": 1
    },
    {
     "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
     "rerolls": 2,
     "scope": "fleet",
     "fleetWide": true
    }
   ]
  },
  "build": {
   "fleet": "gen_tyranid_escort_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Feeder tentacles & massive claws",
    "Thorax — Launch bays"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Hive Mind Imperative",
    "Solar Vanes",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_escort_s1_1": {
  "key": "gen_tyranid_escort_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 355,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 11,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "thorax",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "fp": 8,
    "pyroAcid": true
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "build": {
   "fleet": "gen_tyranid_escort_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Pyro-acid battery",
    "Port/starboard set 1 — Bio-plasma discha"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_escort_s1_2": {
  "key": "gen_tyranid_escort_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_escort_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 10,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_escort_s1_3": {
  "key": "gen_tyranid_escort_s1_3",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 25,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_escort_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 3,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_escort_s1_4": {
  "key": "gen_tyranid_escort_s1_4",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
  "type": "Escort",
  "faction": "tyranid",
  "points": 45,
  "speed": 25,
  "turn": 90,
  "shields": 0,
  "hits": 1,
  "turrets": 3,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2,
    "pyroAcid": true
   }
  ],
  "spores": 3,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "build": {
   "fleet": "gen_tyranid_escort_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 2,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Extra Spore Cysts ×2 (+2 spore cysts)"
   ]
  }
 },
 "__fleet_gen_tyranid_escort_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_escort_s1",
  "name": "Tyranids — Hive Fleet · escort · s1",
  "faction": "tyranid",
  "points": 1200,
  "ships": [
   "gen_tyranid_escort_s1_0",
   "gen_tyranid_escort_s1_1",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_2",
   "gen_tyranid_escort_s1_3",
   "gen_tyranid_escort_s1_3",
   "gen_tyranid_escort_s1_3",
   "gen_tyranid_escort_s1_4",
   "gen_tyranid_escort_s1_4"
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
    9,
    10,
    11
   ],
   [
    12,
    13,
    14
   ],
   [
    15,
    16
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
    9,
    10,
    11
   ],
   [
    12,
    13,
    14
   ],
   [
    15,
    16
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  },
  "imperatives": 1
 },
 "gen_tyranid_maxhp_s1_0": {
  "key": "gen_tyranid_maxhp_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 380,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 11,
  "turrets": 5,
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
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   },
   {
    "id": "w1",
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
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
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "cmd": {
   "title": "Hive Mind Imperative + Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "imperatives": 1,
   "fleetWide": true,
   "parts": [
    {
     "title": "Hive Mind Imperative",
     "rerolls": 0,
     "scope": "fleet",
     "imperatives": 1
    },
    {
     "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
     "rerolls": 2,
     "scope": "fleet",
     "fleetWide": true
    }
   ]
  },
  "build": {
   "fleet": "gen_tyranid_maxhp_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Feeder tentacles & massive claws",
    "Thorax — Launch bays"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Hive Mind Imperative",
    "Solar Vanes",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_maxhp_s1_1": {
  "key": "gen_tyranid_maxhp_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 365,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 11,
  "turrets": 5,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "thorax",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "fp": 8,
    "pyroAcid": true
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "build": {
   "fleet": "gen_tyranid_maxhp_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Pyro-acid battery",
    "Port/starboard set 1 — Bio-plasma discha"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_maxhp_s1_2": {
  "key": "gen_tyranid_maxhp_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 20,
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
  "build": {
   "fleet": "gen_tyranid_maxhp_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 6,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": [
    "Solar Vanes"
   ]
  }
 },
 "gen_tyranid_maxhp_s1_3": {
  "key": "gen_tyranid_maxhp_s1_3",
  "name": "KRAKEN",
  "short": "KRAKEN",
  "type": "Escort",
  "faction": "tyranid",
  "points": 40,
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
    "name": "Boarding torpedoes",
    "fi": "Boarding torpedoes",
    "type": "torpedo",
    "loc": "hull",
    "arc": "F",
    "aw": 4,
    "speed": 15,
    "str": 2,
    "boarding": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 4,
   "always": true,
   "note": "Kraken 4+ (Fleets s. 435)"
  },
  "build": {
   "fleet": "gen_tyranid_maxhp_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kraken",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Kraken",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Boarding torpedoes"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_maxhp_s1_4": {
  "key": "gen_tyranid_maxhp_s1_4",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_maxhp_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 4,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_maxhp_s1_5": {
  "key": "gen_tyranid_maxhp_s1_5",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 25,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_maxhp_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 6,
   "note": null,
   "options": [
    "Weapon — Bio-plasma discharge"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_maxhp_s1_6": {
  "key": "gen_tyranid_maxhp_s1_6",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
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
  "build": {
   "fleet": "gen_tyranid_maxhp_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_tyranid_maxhp_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_maxhp_s1",
  "name": "Tyranids — Hive Fleet · maxhp · s1",
  "faction": "tyranid",
  "points": 1200,
  "ships": [
   "gen_tyranid_maxhp_s1_0",
   "gen_tyranid_maxhp_s1_1",
   "gen_tyranid_maxhp_s1_2",
   "gen_tyranid_maxhp_s1_2",
   "gen_tyranid_maxhp_s1_2",
   "gen_tyranid_maxhp_s1_2",
   "gen_tyranid_maxhp_s1_2",
   "gen_tyranid_maxhp_s1_2",
   "gen_tyranid_maxhp_s1_3",
   "gen_tyranid_maxhp_s1_4",
   "gen_tyranid_maxhp_s1_4",
   "gen_tyranid_maxhp_s1_4",
   "gen_tyranid_maxhp_s1_4",
   "gen_tyranid_maxhp_s1_5",
   "gen_tyranid_maxhp_s1_5",
   "gen_tyranid_maxhp_s1_5",
   "gen_tyranid_maxhp_s1_5",
   "gen_tyranid_maxhp_s1_5",
   "gen_tyranid_maxhp_s1_5",
   "gen_tyranid_maxhp_s1_6"
  ],
  "squads": [
   [
    2,
    3,
    4,
    5,
    6,
    7
   ],
   [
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
    16,
    17,
    18
   ],
   [
    19
   ]
  ],
  "squadrons": [
   [
    2,
    3,
    4,
    5,
    6,
    7
   ],
   [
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
    16,
    17,
    18
   ],
   [
    19
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  },
  "imperatives": 1
 },
 "gen_tyranid_capital_s1_0": {
  "key": "gen_tyranid_capital_s1_0",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 380,
  "speed": 20,
  "turn": 45,
  "shields": 0,
  "hits": 11,
  "turrets": 5,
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
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "tentacles"
   },
   {
    "id": "w1",
    "name": "Feeder tentacles & massive claws",
    "fi": "Feeder tentacles & massive claws",
    "type": "contact",
    "loc": "prow",
    "arc": "F",
    "aw": 1,
    "mode": "claws",
    "pairs": 1
   },
   {
    "id": "w2",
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
   }
  ],
  "spores": 5,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "cmd": {
   "title": "Hive Mind Imperative + Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
   "rerolls": 2,
   "scope": "fleet",
   "imperatives": 1,
   "fleetWide": true,
   "parts": [
    {
     "title": "Hive Mind Imperative",
     "rerolls": 0,
     "scope": "fleet",
     "imperatives": 1
    },
    {
     "title": "Fleet re-rolls (Tyranids — Hive Fleet, s. 430)",
     "rerolls": 2,
     "scope": "fleet",
     "fleetWide": true
    }
   ]
  },
  "build": {
   "fleet": "gen_tyranid_capital_s1",
   "unit": 0,
   "intent": 0,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Feeder tentacles & massive claws",
    "Thorax — Launch bays"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Hive Mind Imperative",
    "Solar Vanes",
    "Extra Spore Cysts (each)",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_capital_s1_1": {
  "key": "gen_tyranid_capital_s1_1",
  "name": "HIVE SHIP",
  "short": "HIVE SHIP",
  "type": "Battleship",
  "faction": "tyranid",
  "points": 355,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 11,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "thorax",
    "arc": "F",
    "aw": 4,
    "range": 45,
    "fp": 8,
    "pyroAcid": true
   },
   {
    "id": "w2",
    "name": "Port Bio-plasma spines",
    "fi": "Port Bio-plasma spines",
    "type": "lance",
    "loc": "port",
    "arc": "L",
    "aw": 9,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   },
   {
    "id": "w3",
    "name": "Starboard Bio-plasma spines",
    "fi": "Starboard Bio-plasma spines",
    "type": "lance",
    "loc": "starboard",
    "arc": "R",
    "aw": 10,
    "range": 15,
    "str": 2,
    "bioPlasma": true
   }
  ],
  "spores": 4,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "noCnh": true,
  "hive": true,
  "ldFixed": 9,
  "build": {
   "fleet": "gen_tyranid_capital_s1",
   "unit": 1,
   "intent": 1,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Hive ship (Ld 8)",
   "list": "Tyranids — Hive Fleet",
   "section": "HIVE SHIPS",
   "row": "Hive ship (Ld 8)",
   "hulls": 1,
   "note": null,
   "options": [
    "Prow — Boarding torpedoes",
    "Thorax — Pyro-acid battery",
    "Port/starboard set 1 — Bio-plasma discha"
   ],
   "upgrades": [
    "Increase to Ld 9",
    "Hive Mind Influence re-roll",
    "Reinforced Carapace (each)"
   ]
  }
 },
 "gen_tyranid_capital_s1_2": {
  "key": "gen_tyranid_capital_s1_2",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
  "type": "Escort",
  "faction": "tyranid",
  "points": 30,
  "speed": 15,
  "turn": 45,
  "shields": 0,
  "hits": 1,
  "turrets": 2,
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
  "spores": 2,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_capital_s1",
   "unit": 2,
   "intent": 2,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 10,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Extra Spore Cysts (each)"
   ]
  }
 },
 "gen_tyranid_capital_s1_3": {
  "key": "gen_tyranid_capital_s1_3",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "build": {
   "fleet": "gen_tyranid_capital_s1",
   "unit": 3,
   "intent": 3,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_capital_s1_4": {
  "key": "gen_tyranid_capital_s1_4",
  "name": "KRAKEN",
  "short": "KRAKEN",
  "type": "Escort",
  "faction": "tyranid",
  "points": 55,
  "speed": 30,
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 6,
    "pyroAcid": true
   }
  ],
  "defence": {
   "kind": "save",
   "shields": 0,
   "save": 4,
   "always": true,
   "note": "Kraken 4+ (Fleets s. 435)"
  },
  "build": {
   "fleet": "gen_tyranid_capital_s1",
   "unit": 4,
   "intent": 4,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Kraken",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Kraken",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": [
    "Solar Vanes"
   ]
  }
 },
 "gen_tyranid_capital_s1_5": {
  "key": "gen_tyranid_capital_s1_5",
  "name": "ESCORT DRONE",
  "short": "ESCORT DRONE",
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
  "screensHive": true,
  "instinctSeeksHive": true,
  "build": {
   "fleet": "gen_tyranid_capital_s1",
   "unit": 5,
   "intent": 5,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Escort drone",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Escort drone",
   "hulls": 4,
   "note": null,
   "options": [
    "Weapon — Feeder tentacles"
   ],
   "upgrades": []
  }
 },
 "gen_tyranid_capital_s1_6": {
  "key": "gen_tyranid_capital_s1_6",
  "name": "VANGUARD DRONE SHIP",
  "short": "VANGUARD DRONE SHIP",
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
    "name": "Pyro-acid battery",
    "fi": "Pyro-acid battery",
    "type": "battery",
    "loc": "hull",
    "arc": "F",
    "aw": 0,
    "range": 30,
    "fp": 2,
    "pyroAcid": true
   }
  ],
  "spores": 1,
  "defence": {
   "kind": "none",
   "shields": 0
  },
  "highlights": 15,
  "build": {
   "fleet": "gen_tyranid_capital_s1",
   "unit": 6,
   "intent": 6,
   "file": "tutkimus/listat/satunnaiset_1200.builds.js",
   "label": "Vanguard drone ship",
   "list": "Tyranids — Hive Fleet",
   "section": "ESCORTS",
   "row": "Vanguard drone ship",
   "hulls": 1,
   "note": null,
   "options": [
    "Weapon — Pyro-acid battery"
   ],
   "upgrades": []
  }
 },
 "__fleet_gen_tyranid_capital_s1": {
  "roster": true,
  "key": "__fleet_gen_tyranid_capital_s1",
  "name": "Tyranids — Hive Fleet · capital · s1",
  "faction": "tyranid",
  "points": 1200,
  "ships": [
   "gen_tyranid_capital_s1_0",
   "gen_tyranid_capital_s1_1",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_2",
   "gen_tyranid_capital_s1_3",
   "gen_tyranid_capital_s1_4",
   "gen_tyranid_capital_s1_5",
   "gen_tyranid_capital_s1_5",
   "gen_tyranid_capital_s1_5",
   "gen_tyranid_capital_s1_5",
   "gen_tyranid_capital_s1_6"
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
    9,
    10,
    11
   ],
   [
    12
   ],
   [
    13
   ],
   [
    14,
    15,
    16,
    17
   ],
   [
    18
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
    9,
    10,
    11
   ],
   [
    12
   ],
   [
    13
   ],
   [
    14,
    15,
    16,
    17
   ],
   [
    18
   ]
  ],
  "rerolls": 2,
  "note": null,
  "notes": [],
  "list": "Tyranids — Hive Fleet",
  "limit": 1200,
  "source": {
   "catalog": "Battlefleet Gothic: Remastered — Fleets Book WiP v0.36 (28 Aug 2025) and Rulebook v1.10 (7 May 2024)",
   "catalogSha": "a790d8fcb9c2",
   "defs": "tutkimus/listat/satunnaiset_1200.json"
  },
  "imperatives": 1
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
