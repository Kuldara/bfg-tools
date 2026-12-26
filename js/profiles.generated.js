/* GENEROITU TIEDOSTO — ÄLÄ MUOKKAA KÄSIN.
   Lähde: fleet builderin bfg_data.json (176 alusta)
   Tuottaja: tools/import_profiles.js
   Aseluokittelu: sama kuratoitu taulu kuin fleet builder/domain.js:1533.

   Puutteet ja kääntymättömät aserivit: tools/import_report.json.
   Käsin kirjoitettuja js/rules.js:n profiileja EI korvata — ne ovat
   admech-vs-ork -lähtötason perusta ja niillä on omat avaimensa. */
window.BFG_GENERATED = {
 "profiles": {
  "imperial_apocalypse_class_battleship": {
   "key": "imperial_apocalypse_class_battleship",
   "name": "APOCALYPSE CLASS BATTLESHIP",
   "short": "APOCALYPSE",
   "type": "Battleship",
   "faction": "imperial",
   "points": 365,
   "speed": 15,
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
    "page": 52,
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
     "str": 6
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
     "str": 6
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
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 3,
     "range": 60,
     "fp": 6
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Apocalypse class battleship cannot be given Come to New Heading special orders. • If the Apocalypse is given Lock On special orders, it may increase the range of its lances to 60 cm for that Shooting Phase only. However, if this option is used and the lances are fired at 45 cm or greater, the Apocalypse will suffer an immediate Thrusters Damaged critical hit (but does NOT take 1 damage from the critical hit) as soon as the lances are fired."
  },
  "imperial_emperor_class_battleship": {
   "key": "imperial_emperor_class_battleship",
   "name": "EMPEROR CLASS BATTLESHIP",
   "short": "EMPEROR",
   "type": "Battleship",
   "faction": "imperial",
   "points": 365,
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
     "bays": 4,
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
     "bays": 4,
     "craft": [
      "fury",
      "starhawk",
      "shark"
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
   "special": "• The Emperor class battleship is a slow and ponderous vessel and cannot use Come to New Heading special orders. • The Emperor class dispenses with the normal armoured prow and instead carries a mass of sensor probes and forward turrets, giving it +1 to its Leadership rating."
  },
  "imperial_retribution_class_battleship": {
   "key": "imperial_retribution_class_battleship",
   "name": "RETRIBUTION CLASS BATTLESHIP",
   "short": "RETRIBUTION",
   "type": "Battleship",
   "faction": "imperial",
   "points": 345,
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
   "special": "• The Retribution class battleship is heavy to manoeuvre and cannot use the Come to New Heading special order."
  },
  "imperial_victory_class_battleship": {
   "key": "imperial_victory_class_battleship",
   "name": "VICTORY CLASS BATTLESHIP",
   "short": "VICTORY",
   "type": "Battleship",
   "faction": "imperial",
   "points": 345,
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
    "page": 55,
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
     "name": "Prow nova cannon",
     "fi": "Prow nova cannon",
     "type": "nova",
     "loc": "prow",
     "arc": "F",
     "aw": 3,
     "min": 30,
     "range": 150
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• Victory class battleships are slow and ponderous vessels and cannot use Come to New Heading special orders."
  },
  "imperial_oberon_class_battleship": {
   "key": "imperial_oberon_class_battleship",
   "name": "OBERON CLASS BATTLESHIP",
   "short": "OBERON",
   "type": "Battleship",
   "faction": "imperial",
   "points": 335,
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
    "page": 56,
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
     "bays": 2,
     "craft": [
      "fury",
      "starhawk",
      "shark"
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
      "starhawk",
      "shark"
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
     "name": "Port lance battery",
     "fi": "Port lance battery",
     "type": "lance",
     "loc": "port",
     "arc": "L",
     "aw": 4,
     "range": 60,
     "str": 2
    },
    {
     "id": "w5",
     "name": "Starboard lance battery",
     "fi": "Starboard lance battery",
     "type": "lance",
     "loc": "starboard",
     "arc": "R",
     "aw": 5,
     "range": 60,
     "str": 2
    },
    {
     "id": "w6",
     "name": "Prow weapons battery",
     "fi": "Prow weapons battery",
     "type": "battery",
     "loc": "prow",
     "arc": "LFR",
     "aw": 6,
     "range": 45,
     "fp": 5
    },
    {
     "id": "w7",
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 7,
     "range": 45,
     "fp": 5
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Oberon class battleship cannot be given Come to New Heading special orders. • Like the Emperor class, the Oberon dispenses with the normal armoured prow and instead carries a mass of sensor probes that it uses to direct its attack craft to the enemy. It adds +1 to its Leadership rating."
  },
  "imperial_vanquisher_class_battleship": {
   "key": "imperial_vanquisher_class_battleship",
   "name": "VANQUISHER CLASS BATTLESHIP",
   "short": "VANQUISHER",
   "type": "Battleship",
   "faction": "imperial",
   "points": 300,
   "speed": 15,
   "turn": 45,
   "shields": 4,
   "hits": 12,
   "turrets": 5,
   "armour": {
    "front": 6,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 57,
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
     "range": 45,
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
     "range": 45,
     "str": 4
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
    "shields": 4
   },
   "special": "• Vanquisher class battleships are slow and ponderous vessels and cannot use Come to New Heading special orders."
  },
  "imperial_vengeance_class_grand_cruiser": {
   "key": "imperial_vengeance_class_grand_cruiser",
   "name": "VENGEANCE CLASS GRAND CRUISER",
   "short": "VENGEANCE",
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
    "page": 58,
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
     "range": 60,
     "fp": 10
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
     "fp": 10
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 3
   },
   "ignoresProwCrit": true,
   "special": "• The Vengeance class grand cruiser completely ignores prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally."
  },
  "imperial_exorcist_class_grand_cruiser": {
   "key": "imperial_exorcist_class_grand_cruiser",
   "name": "EXORCIST CLASS GRAND CRUISER",
   "short": "EXORCIST",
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
   "special": "• The Exorcist class grand cruiser completely ignores prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally."
  },
  "imperial_avenger_class_grand_cruiser": {
   "key": "imperial_avenger_class_grand_cruiser",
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
   "special": "• The Avenger class grand cruiser completely ignore prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally."
  },
  "imperial_mars_class_battlecruiser": {
   "key": "imperial_mars_class_battlecruiser",
   "name": "MARS CLASS BATTLECRUISER",
   "short": "MARS",
   "type": "Cruiser",
   "faction": "imperial",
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
    "page": 61,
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
     "name": "Prow nova cannon",
     "fi": "Prow nova cannon",
     "type": "nova",
     "loc": "prow",
     "arc": "F",
     "aw": 5,
     "min": 30,
     "range": 150
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   }
  },
  "imperial_dominion_class_battlecruiser": {
   "key": "imperial_dominion_class_battlecruiser",
   "name": "DOMINION CLASS BATTLECRUISER",
   "short": "DOMINION",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 260,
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
    "page": 62,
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
     "name": "Port lance battery",
     "fi": "Port lance battery",
     "type": "lance",
     "loc": "port",
     "arc": "L",
     "aw": 2,
     "range": 45,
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
     "range": 45,
     "str": 2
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
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 5,
     "speed": 30,
     "str": 6
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   }
  },
  "imperial_jovian_class_battlecruiser": {
   "key": "imperial_jovian_class_battlecruiser",
   "name": "JOVIAN CLASS BATTLECRUISER",
   "short": "JOVIAN",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 260,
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
    "page": 63,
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
     "bays": 3,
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
     "bays": 3,
     "craft": [
      "fury",
      "starhawk"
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
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• The Jovian is a unique vessel. Only one may be included in an Imperial fleet. It is a reserve vessel of Battlefleet Bakka and can only be used as such by Bakka fleets and not with other fleet lists. • The Jovian was fitted with an improved sensor array during its conversion to accurately control its prodigious squadrons of attack craft. It gains a +2 bonus when the enemy is on special orders instead of +1. • Its prow Nova Cannon was never replaced after the Stabulo Campaign; if the ship suffers prow critical damage, it may ignore the result entirely instead of moving up the table."
  },
  "imperial_mercury_class_battlecruiser": {
   "key": "imperial_mercury_class_battlecruiser",
   "name": "MERCURY CLASS BATTLECRUISER",
   "short": "MERCURY",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 255,
   "speed": 25,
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
    "page": 64,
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
     "name": "Prow nova cannon",
     "fi": "Prow nova cannon",
     "type": "nova",
     "loc": "prow",
     "arc": "F",
     "aw": 5,
     "min": 30,
     "range": 150
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• Mercury class battlecruisers are fitted with up-rated engineering plants that increase its speed and provide it with greater firepower at the expense of survivability. When reduced to zero hits, it rolls 3D6 for catastrophic damage and adds the result (any roll greater than 12 counts as 12)."
  },
  "imperial_armageddon_class_battlecruiser": {
   "key": "imperial_armageddon_class_battlecruiser",
   "name": "ARMAGEDDON CLASS BATTLECRUISER",
   "short": "ARMAGEDDON",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 235,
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
   }
  },
  "imperial_overlord_class_battlecruiser": {
   "key": "imperial_overlord_class_battlecruiser",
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
   }
  },
  "imperial_dictator_class_cruiser": {
   "key": "imperial_dictator_class_cruiser",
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
   }
  },
  "imperial_dominator_class_cruiser": {
   "key": "imperial_dominator_class_cruiser",
   "name": "DOMINATOR CLASS CRUISER",
   "short": "DOMINATOR",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 190,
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
    "page": 68,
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
     "range": 30,
     "fp": 12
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
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   }
  },
  "imperial_tyrant_class_cruiser": {
   "key": "imperial_tyrant_class_cruiser",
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
   }
  },
  "imperial_gothic_class_cruiser": {
   "key": "imperial_gothic_class_cruiser",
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
   }
  },
  "imperial_lunar_class_cruiser": {
   "key": "imperial_lunar_class_cruiser",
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
   }
  },
  "imperial_endeavour_class_light_cruiser": {
   "key": "imperial_endeavour_class_light_cruiser",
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
   "special": "• Endeavour light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship."
  },
  "imperial_endeavour_class_light_cruiser_bakka": {
   "key": "imperial_endeavour_class_light_cruiser_bakka",
   "name": "ENDEAVOUR CLASS LIGHT CRUISER (BAKKA)",
   "short": "ENDEAVOUR",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 115,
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
    "page": 73,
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
   "special": "• Their turret strength is 3 as part of their basic profile and point cost. This does not affect their ability to take an additional turret as part of Battlefleet Bakka. • The specifications for these vessels relied heavily on a degree of compartmentalization that proved too cumbersome for later ship designs. However, this results in the Endeavour light cruisers getting a +1 to their dice roll when defending against a boarding action."
  },
  "imperial_endurance_class_light_cruiser": {
   "key": "imperial_endurance_class_light_cruiser",
   "name": "ENDURANCE CLASS LIGHT CRUISER",
   "short": "ENDURANCE",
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
   "special": "• Endurance light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship."
  },
  "imperial_endurance_class_light_cruiser_bakka": {
   "key": "imperial_endurance_class_light_cruiser_bakka",
   "name": "ENDURANCE CLASS LIGHT CRUISER (BAKKA)",
   "short": "ENDURANCE",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 115,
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
    "page": 75,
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
   "special": "• Their turret strength is 3 as part of their basic profile and point cost. This does not affect their ability to take an additional turret as part of Battlefleet Bakka. • The specifications for these vessels relied heavily on a degree of compartmentalization that proved too cumbersome for later ship designs. However, this results in the Endeavour light cruisers getting a +1 to their dice roll when defending against a boarding action."
  },
  "imperial_defiant_class_light_cruiser": {
   "key": "imperial_defiant_class_light_cruiser",
   "name": "DEFIANT CLASS LIGHT CRUISER",
   "short": "DEFIANT",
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
   "special": "• Defiant light cruisers get a +1 to their dice roll when defending against a boarding action, because the mid-ship corridor is easy to defend and restricts access to vital parts of the ship."
  },
  "imperial_dauntless_class_light_cruiser": {
   "key": "imperial_dauntless_class_light_cruiser",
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
   "special": "• Improved thrusters (+D6 cm on All Ahead Full special orders)."
  },
  "imperial_siluria_class_light_cruiser": {
   "key": "imperial_siluria_class_light_cruiser",
   "name": "SILURIA CLASS LIGHT CRUISER",
   "short": "SILURIA",
   "type": "Cruiser",
   "faction": "imperial",
   "points": 100,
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
    "page": 78,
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
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• Siluria light cruisers go an additional +1D6 cm when on All Ahead Full special orders."
  },
  "imperial_firestorm_class_frigate": {
   "key": "imperial_firestorm_class_frigate",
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
   }
  },
  "imperial_falchion_class_frigate": {
   "key": "imperial_falchion_class_frigate",
   "name": "FALCHION CLASS FRIGATE",
   "short": "FALCHION",
   "type": "Escort",
   "faction": "imperial",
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
   }
  },
  "imperial_havoc_class_frigate": {
   "key": "imperial_havoc_class_frigate",
   "name": "HAVOC CLASS FRIGATE",
   "short": "HAVOC",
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
    "page": 81,
    "fleet": "IMPERIAL NAVY",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 0,
     "range": 30,
     "fp": 3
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
     "fp": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   }
  },
  "imperial_sword_class_frigate": {
   "key": "imperial_sword_class_frigate",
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
   }
  },
  "imperial_viper_class_destroyer": {
   "key": "imperial_viper_class_destroyer",
   "name": "VIPER CLASS DESTROYER",
   "short": "VIPER",
   "type": "Escort",
   "faction": "imperial",
   "points": 35,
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
    "page": 83,
    "fleet": "IMPERIAL NAVY",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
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
     "str": 3
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   }
  },
  "imperial_cobra_class_destroyer": {
   "key": "imperial_cobra_class_destroyer",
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
   }
  },
  "imperial_transport": {
   "key": "imperial_transport",
   "name": "TRANSPORT",
   "short": "TRANSPORT",
   "type": "Escort",
   "faction": "imperial",
   "points": 0,
   "speed": 15,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 85,
    "fleet": "IMPERIAL NAVY",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 0,
     "range": 15,
     "fp": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• Transports do not have the powerful drives routinely fitted to warships. Transports using All Ahead Full orders only add +3D6 cm to their speed. • They also reduce their randomly rolled Leadership by one, so they will have a Leadership value of between 5 and 8. • Transports have 'Special' for their points value as they are usually only used as objectives in missions or as fire ships for planetary defence purposes."
  },
  "spacemarines_seditio_opprimere_venerable_battle_barge": {
   "key": "spacemarines_seditio_opprimere_venerable_battle_barge",
   "name": "SEDITIO OPPRIMERE, VENERABLE BATTLE BARGE",
   "short": "SEDITIO OPPRIMERE, VENERABLE BATTLE BARGE",
   "type": "Battleship",
   "faction": "spacemarines",
   "points": 450,
   "speed": 20,
   "turn": 45,
   "shields": 4,
   "hits": 12,
   "turrets": 4,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 103,
    "fleet": "SPACE MARINES",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Port bombardment cannon",
     "fi": "Port bombardment cannon",
     "type": "bombardment",
     "loc": "port",
     "arc": "L",
     "aw": 0,
     "range": 30,
     "fp": 8
    },
    {
     "id": "w1",
     "name": "Starboard bombardment cannon",
     "fi": "Starboard bombardment cannon",
     "type": "bombardment",
     "loc": "starboard",
     "arc": "R",
     "aw": 1,
     "range": 30,
     "fp": 8
    },
    {
     "id": "w2",
     "name": "Dorsal bombardment cannon",
     "fi": "Dorsal bombardment cannon",
     "type": "bombardment",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 2,
     "range": 30,
     "fp": 8
    },
    {
     "id": "w3",
     "name": "Prow launch bays",
     "fi": "Prow launch bays",
     "type": "bay",
     "loc": "prow",
     "aw": 3,
     "bays": 2,
     "craft": [
      "thunderhawk"
     ]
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
    "shields": 4
   },
   "special": "• The Seditio Opprimere cannot use Come to New Heading special orders. • The Seditio Opprimere represents a venerable battle barge as-is and does not need to pay +35 points for having Space Marines. It can easily be modelled by constructing a Space Marine battle barge normally but substituting two lance batteries on each side instead of the normal gun decks."
  },
  "spacemarines_battle_barge": {
   "key": "spacemarines_battle_barge",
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
   "special": "• A battle barge cannot use Come to New Heading special orders."
  },
  "spacemarines_strike_cruiser": {
   "key": "spacemarines_strike_cruiser",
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
   "special": "• At a minimum, as many strike cruisers in the fleet must be armed with their basic weapons as listed above as all other variants (with replaced launch bays and/or prow bombardment cannon) combined. Every strike cruiser may take an additional shield."
  },
  "spacemarines_nova_class_frigate": {
   "key": "spacemarines_nova_class_frigate",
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
   }
  },
  "spacemarines_gladius_class_frigate": {
   "key": "spacemarines_gladius_class_frigate",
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
   }
  },
  "spacemarines_hunter_class_destroyer": {
   "key": "spacemarines_hunter_class_destroyer",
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
   }
  },
  "spacemarines_fortress_monastery": {
   "key": "spacemarines_fortress_monastery",
   "name": "FORTRESS-MONASTERY",
   "short": "FORTRESS-MONASTERY",
   "type": "Defence",
   "faction": "spacemarines",
   "points": 1000,
   "speed": 0,
   "turn": 0,
   "shields": 4,
   "hits": 12,
   "turrets": 4,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 110,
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
     "range": 60,
     "fp": 18
    },
    {
     "id": "w1",
     "name": "Lance battery",
     "fi": "Lance battery",
     "type": "lance",
     "loc": "hull",
     "arc": "LFR",
     "aw": 1,
     "range": 45,
     "str": 3
    },
    {
     "id": "w2",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 2,
     "bays": 3,
     "craft": [
      "thunderhawk"
     ]
    },
    {
     "id": "w3",
     "name": "Weapons battery",
     "fi": "Weapons battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 3,
     "range": 60,
     "fp": 8
    },
    {
     "id": "w4",
     "name": "Torpedo silos",
     "fi": "Torpedo silos",
     "type": "torpedo",
     "loc": "hull",
     "arc": "ALL",
     "aw": 4,
     "speed": 30,
     "str": 9
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• A Fortress-Monastery follows all rules for the Ramilies Class Star Fortress detailed on pg. 500 except as specifically outlined here. It's probably a good idea to read the Ramilies rules first."
  },
  "admech_omnissiahs_victory_ark_mechanicus": {
   "key": "admech_omnissiahs_victory_ark_mechanicus",
   "name": "OMNISSIAH'S VICTORY, ARK MECHANICUS",
   "short": "OMNISSIAH'S VICTORY, ARK MECHANICUS",
   "type": "Battleship",
   "faction": "admech",
   "points": 415,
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
    "page": 126,
    "fleet": "ADEPTUS MECHANICUS",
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
     "range": 60,
     "fp": 10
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
     "name": "Prow nova cannon",
     "fi": "Prow nova cannon",
     "type": "nova",
     "loc": "prow",
     "arc": "F",
     "aw": 5,
     "min": 30,
     "range": 150
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Omnissiah’s Victory is a slow and ponderous vessels and cannot use Come to New Heading special orders. • The Omnissiah’s Victory is a unique vessel; only one may ever be present in the fleet. • In no case can more than one Ark Mechanicus ever be used in a fleet. • The Omnissiah’s Victory can only be taken in place of one battleship in an a fleet that totals 1000 points or greater and is made up primarily of Adeptus Mechanicus vessels. • The Omnissiah’s Victory must be the flagship and embark an Archmagos Veneratus for the cost listed in the fleet list. • The Omnissiah’s Victory is equipped with Repulsor Shields and Augmented Weapon Relays as part of its point cost. • The Omnissiah’s Victory cannot take any refits (from the Mechanicus Gifts table or from elsewhere) except the one described in the options below. In a campaign it can earn other refits normally."
  },
  "inquisition_grey_knights_battle_barge": {
   "key": "inquisition_grey_knights_battle_barge",
   "name": "GREY KNIGHTS BATTLE BARGE",
   "short": "GREY KNIGHTS BATTLE BARGE",
   "type": "Battleship",
   "faction": "inquisition",
   "points": 440,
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
    "page": 147,
    "fleet": "INQUISITION",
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
   "special": "• A battle barge cannot use Come to New Heading special orders. • Grey Knights vessels do not have access to Thunderhawk Annihilators. • Grey Knights are fearsome warriors even among other Space Marines; they may re-roll any boarding action result (the second roll stands)."
  },
  "inquisition_blackship": {
   "key": "inquisition_blackship",
   "name": "BLACKSHIP",
   "short": "BLACKSHIP",
   "type": "Battleship",
   "faction": "inquisition",
   "points": 300,
   "speed": 20,
   "turn": 45,
   "shields": 5,
   "hits": 12,
   "turrets": 5,
   "armour": {
    "front": 6,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 148,
    "fleet": "INQUISITION",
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
     "range": 30,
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
     "range": 30,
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
    "shields": 5
   },
   "special": "• Inquisition Blackships are ponderous vessels and cannot use Come To New Heading special orders. • They will never attempt to board an enemy vessel, but their embarked Adepta Sororitas Mission and platoons of Inquisitorial Storm Troopers adds +2 to their roll when defending against a boarding action. • Hit and run attacks of any type suffer a -1 modifier. • Even when used in fleets with Space Marines, they are not crewed by Space Marines and do not get additional Space Marine benefits. • Gellar Field: The ship is sheathed in an especially powerful Gellar Field to shield the presence of its cargo of untrained psykers from the ravages of the warp. If the ship takes a Shields Collapsed critical hit, roll a D6. On a 4+, the Gellar Field is also damaged and must be repaired before the ship departs the table or disengages, or the ship counts as being destroyed! The Gellar Field is repaired normally as would be any other repairable critical damage, though this does not repair the Shields Collapsed critical. • Special Objective: These vessels are especially rare and fulfil one of the most important missions in all the Imperium. They are as carefully protected by Imperial forces as they are prized by the Emperor’s enemies, and it is not uncommon that they in and of themselves will be the object of a battle. This vessel counts as 500 victory points if destroyed. However, it provides the owning player +3 Renown if it survives the battle (+2 Renown if crippled)."
  },
  "inquisition_inquisitorial_cruiser": {
   "key": "inquisition_inquisitorial_cruiser",
   "name": "INQUISITORIAL CRUISER",
   "short": "INQUISITORIAL CRUISER",
   "type": "Cruiser",
   "faction": "inquisition",
   "points": 270,
   "speed": 25,
   "turn": 45,
   "shields": 2,
   "hits": 8,
   "turrets": 2,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 150,
    "fleet": "INQUISITION",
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
     "name": "Dorsal bombardment cannon",
     "fi": "Dorsal bombardment cannon",
     "type": "bombardment",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 2,
     "range": 30,
     "fp": 6
    },
    {
     "id": "w3",
     "name": "Prow launch bays",
     "fi": "Prow launch bays",
     "type": "bay",
     "loc": "prow",
     "aw": 3,
     "bays": 2,
     "craft": [
      "thunderhawk"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• In addition to the profile listed above, Inquisitorial cruisers follow special rules specific to the Ordo they serve under. • Inquisitorial cruisers do not have access to Thunderhawk Annihilators, even if included in a Space Marine Crusade Fleet. • If the torpedo refit is taken, the ship does not have to be modified to serve as an Exterminatus vessel in the same manner as Space Marine battle barges, as they are always equipped with virus bombs and cyclotronic warheads as standard. As such, when in position to exterminate a planet, it may do so on a roll of 3+ instead of 4+."
  },
  "inquisition_grey_knights_strike_cruiser": {
   "key": "inquisition_grey_knights_strike_cruiser",
   "name": "GREY KNIGHTS STRIKE CRUISER",
   "short": "GREY KNIGHTS STRIKE CRUISER",
   "type": "Cruiser",
   "faction": "inquisition",
   "points": 165,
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
    "page": 151,
    "fleet": "INQUISITION",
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
     "name": "Prow bombardment cannon",
     "fi": "Prow bombardment cannon",
     "type": "bombardment",
     "loc": "prow",
     "arc": "LFR",
     "aw": 2,
     "range": 30,
     "fp": 3
    },
    {
     "id": "w3",
     "name": "Prow launch bays",
     "fi": "Prow launch bays",
     "type": "bay",
     "loc": "prow",
     "aw": 3,
     "bays": 2,
     "craft": [
      "thunderhawk"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• Grey Knights strike cruisers roll +5D6 when on All Ahead Full special orders. • Grey Knights vessels do not have access to Thunderhawk Annihilators. • Grey Knights are fearsome warriors even among other Space Marines; they may re-roll any boarding action result (the second roll stands). • Up to half of the Grey Knights strike cruisers in a fleet may replace their launch bays with one of the refits listed below, in any mix desired."
  },
  "roguetraders_rogue_trader_cruiser": {
   "key": "roguetraders_rogue_trader_cruiser",
   "name": "ROGUE TRADER CRUISER",
   "short": "ROGUE TRADER CRUISER",
   "type": "Cruiser",
   "faction": "roguetraders",
   "points": 185,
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
    "page": 180,
    "fleet": "ROGUE TRADERS",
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
     "range": 30,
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
     "range": 30,
     "fp": 4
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
     "str": 4
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• At least half the Rogue Trader cruisers in an Exploration fleet must be of the basic profile listed above."
  },
  "roguetraders_endeavour_class_light_cruiser": {
   "key": "roguetraders_endeavour_class_light_cruiser",
   "name": "ENDEAVOUR CLASS LIGHT CRUISER",
   "short": "ENDEAVOUR",
   "type": "Cruiser",
   "faction": "roguetraders",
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
    "page": 181,
    "fleet": "ROGUE TRADERS",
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
   "special": "• Rogue Trader light cruisers may be used interchangeably in the same manner as Rogue Trader cruisers in any fleet or scenario that allows them. • Pirates and raiders are the bane of Rogue Traders, and they will be even more ready for such a threat than most. For this the cramped decks and confined spaces of Endeavour light cruisers are especially favoured; these ships add +1 to their dice roll when defending against a boarding action."
  },
  "roguetraders_heavy_transport": {
   "key": "roguetraders_heavy_transport",
   "name": "HEAVY TRANSPORT",
   "short": "HEAVY TRANSPORT",
   "type": "Cruiser",
   "faction": "roguetraders",
   "points": 40,
   "speed": 15,
   "turn": 45,
   "shields": 2,
   "hits": 6,
   "turrets": 2,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 182,
    "fleet": "ROGUE TRADERS",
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
     "range": 15,
     "fp": 3
    },
    {
     "id": "w1",
     "name": "Starboard weapons battery",
     "fi": "Starboard weapons battery",
     "type": "battery",
     "loc": "starboard",
     "arc": "R",
     "aw": 1,
     "range": 15,
     "fp": 3
    },
    {
     "id": "w2",
     "name": "Prow weapons battery",
     "fi": "Prow weapons battery",
     "type": "battery",
     "loc": "prow",
     "arc": "LFR",
     "aw": 2,
     "range": 15,
     "fp": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• Despite their size and complexity, heavy transports have little in common with true warships. Like other normal cargo ships, they only move +3D6 when under All Ahead Full special orders. • They are worth four assault points (two if crippled) in planetary assault scenarios when within 30 cm of the planet edge and have the value of two regular transports (one if crippled) in scenarios that require transports. • Many specialized heavy transports provide unique abilities to a given fleet, like the Repair Tender and the Super-Heavy Transport variants below. Unfortunately, they are particularly sought out by enemies and if those variant options are taken, they must always be present in scenarios requiring transports."
  },
  "roguetraders_xenos_vessel": {
   "key": "roguetraders_xenos_vessel",
   "name": "XENOS VESSEL",
   "short": "XENOS VESSEL",
   "type": "Escort",
   "faction": "roguetraders",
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
    "page": 184,
    "fleet": "ROGUE TRADERS",
    "turretLabel": "TURRETS"
   },
   "configurable": true,
   "weapons": [
    {
     "id": "w0",
     "name": "Weapons battery*",
     "fi": "Weapons battery*",
     "type": "battery",
     "loc": "hull",
     "arc": "LFR",
     "aw": 0,
     "range": 45,
     "fp": 2
    },
    {
     "id": "w1",
     "name": "Lance battery*",
     "fi": "Lance battery*",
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
   "special": "• The profile above represents a whole variety of alien vessels that may be found in a Rogue Trader’s personal escort. Since Rogue Traders tend to choose vessels for certain specific purpose, many of the Xenos vessels employed as mercenaries will be similar, though never entirely identical. For this reason, a single ship profile is used, but to better represent the great variety of Xenos vessels that may be encountered in the 41st millennium, each Xenos vessel also has one selected xenotech system as described in the Rogue Trader special rules. This system does not cost extra points and may be selected by the owning player for free, whether they are used in a Rogue Trader fleet, as pirate raiders or even their own, independent squadron of Xenos warships. However, all Xenos Vessels of the same type or race must all use the same refit, though multiple types or races may be in the same fleet, each easily identified by distinctly different models. • The following pages feature a few of those variants with distinct names, all of them cost 50 points and have chosen one of the xenotech systems that is already included in their profile. • *Xenos vessel weapon systems, like the vessels themselves, represent a wide variety of technologies. While the weapon systems may take any form and be described in any manner desired, their behavior will be as the weapons indicated in the Xenos Vessel profile. It can only be modified by one of the Xenotech systems described on p. 175"
  },
  "roguetraders_pthuxutl_war_cruiser": {
   "key": "roguetraders_pthuxutl_war_cruiser",
   "name": "PTHUXUTL WAR CRUISER",
   "short": "PTHUXUTL WAR CRUISER",
   "type": "Escort",
   "faction": "roguetraders",
   "points": 50,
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
    "page": 186,
    "fleet": "ROGUE TRADERS",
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
     "name": "Disruptor Cannon",
     "fi": "Disruptor Cannon",
     "type": "battery",
     "loc": "hull",
     "arc": "F",
     "aw": 1,
     "range": 30,
     "fp": 1
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• The Pthuxutl disruptor cannon is an inefficient and cumbersome but easily-duplicated weapon system. It functions as a standard lance in all respects. • Pthuxutl war cruisers cannot be used in any fleet allied with the Orks. • The Pthuxutl War Cruiser has a Xenotech: Ship Defense Grid (turrets +1) already included in its profile."
  },
  "roguetraders_fraal_raider": {
   "key": "roguetraders_fraal_raider",
   "name": "FRA’AL RAIDER",
   "short": "FRA’AL RAIDER",
   "type": "Escort",
   "faction": "roguetraders",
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
    "page": 187,
    "fleet": "ROGUE TRADERS",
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
   "special": "• Fra’al utilize a complex targeting matrix that greatly improves the accuracy of their weapon batteries at long range; they treat all targets less than 30 cm as closing and do not suffer a column shift for firing at targets greater than 30 cm. • The Fra’al will not ally themselves with fleets that include loyal Imperial Navy or Space Marine vessels. • The Fra’al Raider has a Xenotech: Targeting Matrix, see the special ability above."
  },
  "roguetraders_nekulli_whip": {
   "key": "roguetraders_nekulli_whip",
   "name": "NEKULLI WHIP",
   "short": "NEKULLI WHIP",
   "type": "Escort",
   "faction": "roguetraders",
   "points": 50,
   "speed": 25,
   "turn": 90,
   "shields": 2,
   "hits": 1,
   "turrets": 2,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 188,
    "fleet": "ROGUE TRADERS",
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
     "name": "Whisperlance Cannon",
     "fi": "Whisperlance Cannon",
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
    "shields": 2
   },
   "special": "• While highly efficient, a whisperlance cannon behaves as a lance battery in all respects. • The Nekulli Whip has a Xenotech: Advanced Shielding (shields +1) already included in its profile."
  },
  "roguetraders_recommissioned_escort": {
   "key": "roguetraders_recommissioned_escort",
   "name": "RECOMMISSIONED ESCORT",
   "short": "RECOMMISSIONED ESCORT",
   "type": "Escort",
   "faction": "roguetraders",
   "points": 30,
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
    "page": 189,
    "fleet": "ROGUE TRADERS",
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
   }
  },
  "roguetraders_iconoclast_class_destroyer": {
   "key": "roguetraders_iconoclast_class_destroyer",
   "name": "ICONOCLAST CLASS DESTROYER",
   "short": "ICONOCLAST",
   "type": "Escort",
   "faction": "roguetraders",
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
    "page": 190,
    "fleet": "ROGUE TRADERS",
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
   }
  },
  "roguetraders_armed_cargo_vessel": {
   "key": "roguetraders_armed_cargo_vessel",
   "name": "ARMED CARGO VESSEL",
   "short": "ARMED CARGO VESSEL",
   "type": "Escort",
   "faction": "roguetraders",
   "points": 20,
   "speed": 25,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 192,
    "fleet": "ROGUE TRADERS",
    "turretLabel": "TURRETS"
   },
   "configurable": true,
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
     "fp": 1
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• Rogue Trader armed cargo vessels have more in common with true warships than typical freighters, giving up a significant portion of their cargo capacity to mount warship-grade weapons and engineering plants. They move +4D6 when under All Ahead Full special orders as warships do. • They are worth one assault point in planetary assault scenarios when within 30 cm of the planet edge and count as a half-transport (rounding DOWN) in scenarios that require transports. This means that if it is the only one remaining in a convoy scenario, it counts as zero. • When included in a Rogue Trader escort squadron and not being used as a transport in scenarios that require them, it offers +1 Ld to Reload Ordnance by ensuring escorts have a ready supply of torpedoes before the battle. This effect is not cumulative if there is more than one Rogue Trader cargo vessel in the escort squadron."
  },
  "roguetraders_fraal_battleship": {
   "key": "roguetraders_fraal_battleship",
   "name": "FRA’AL BATTLESHIP",
   "short": "FRA’AL BATTLESHIP",
   "type": "Battleship",
   "faction": "roguetraders",
   "points": 250,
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
    "page": 194,
    "fleet": "ROGUE TRADERS",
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
     "name": "Prow lance battery",
     "fi": "Prow lance battery",
     "type": "lance",
     "loc": "prow",
     "arc": "F",
     "aw": 3,
     "range": 30,
     "str": 3
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 3
   },
   "special": "• The Fra’al utilize a complex targeting matrix that greatly improves the accuracy of their weapon batteries at long range. They treat all targets less than 30 cm as closing and do not suffer a column shift for firing at targets greater than 30 cm. • Fra’al battleships cannot use Come To New Heading special orders. • When taken in a pirate fleet list, they may not use any fleet re-rolls, and they will attempt to disengage when crippled (+1 Ld bonus when doing so). • The Fra’al are exceedingly xenophobic and will not lightly countenance risking their few capital ships in an alliance with any race. While they may well each be accompanied by a squadron of their escorts in larger raids, they can just as well operate singly or in pairs. Using only the profile above, they may be used as a substitution for an enemy in any scenario where the chosen or randomly selected threat is a ship worth up to 250 points. • Up to two ships in a pirate fleet may be Fra’al battleships, rolling for leadership normally and counting as cruisers against the fleet list."
  },
  "roguetraders_stryxis_caravan_vessel": {
   "key": "roguetraders_stryxis_caravan_vessel",
   "name": "STRYXIS CARAVAN VESSEL",
   "short": "STRYXIS CARAVAN VESSEL",
   "type": "Defence",
   "faction": "roguetraders",
   "points": 80,
   "speed": 10,
   "turn": 0,
   "moveMode": "rok",
   "fixedMove": 10,
   "noCnh": true,
   "noBr": true,
   "aafSlide": true,
   "noSpeedLoss": true,
   "shields": 2,
   "hits": 8,
   "turrets": 2,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 196,
    "fleet": "ROGUE TRADERS",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Ghost-Light Macrobattery",
     "fi": "Ghost-Light Macrobattery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 0,
     "range": 45,
     "fp": 10
    },
    {
     "id": "w1",
     "name": "Ghost-Light Lance",
     "fi": "Ghost-Light Lance",
     "type": "lance",
     "loc": "hull",
     "arc": "ALL",
     "aw": 1,
     "range": 30,
     "str": 3
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• The Stryxis rely on weapon technology called “Ghost-Light” that when striking unshielded vessels inflict horrific crew casualties while only minimally affecting a ship’s hull. In damage terms they function as standard weapon batteries and lances in all respects but will not roll for or inflict critical damage. • Stryxis caravan vessels are unique constructions and follow the special movement rules outlined below. • The Stryxis are bitter enemies of the Eldar and cannot ally with any fleet that contains Eldar vessels."
  },
  "chaos_the_planet_killer": {
   "key": "chaos_the_planet_killer",
   "name": "THE PLANET KILLER",
   "short": "THE PLANET KILLER",
   "type": "Battleship",
   "faction": "chaos",
   "points": 505,
   "speed": 20,
   "turn": 45,
   "shields": 4,
   "hits": 14,
   "turrets": 5,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 252,
    "fleet": "CHAOS",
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
     "range": 60,
     "fp": 12
    },
    {
     "id": "w1",
     "name": "Port weapons battery",
     "fi": "Port weapons battery",
     "type": "battery",
     "loc": "port",
     "arc": "L",
     "aw": 1,
     "range": 60,
     "fp": 6
    },
    {
     "id": "w2",
     "name": "Starboard weapons battery",
     "fi": "Starboard weapons battery",
     "type": "battery",
     "loc": "starboard",
     "arc": "R",
     "aw": 2,
     "range": 60,
     "fp": 6
    },
    {
     "id": "w3",
     "name": "Dorsal lance battery",
     "fi": "Dorsal lance battery",
     "type": "lance",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 3,
     "range": 60,
     "str": 6
    },
    {
     "id": "w4",
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "LFR",
     "aw": 4,
     "speed": 30,
     "str": 9
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Planet Killer is notoriously slow to manoeuvre and so cannot use the Come to New Heading special orders."
  },
  "chaos_chaos_battle_barge": {
   "key": "chaos_chaos_battle_barge",
   "name": "CHAOS BATTLE BARGE",
   "short": "CHAOS BATTLE BARGE",
   "type": "Battleship",
   "faction": "chaos",
   "points": 410,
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
    "page": 255,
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
     "name": "Port launch bays",
     "fi": "Port launch bays",
     "type": "bay",
     "loc": "port",
     "aw": 3,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w4",
     "name": "Starboard launch bays",
     "fi": "Starboard launch bays",
     "type": "bay",
     "loc": "starboard",
     "aw": 4,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w5",
     "name": "Prow launch bays",
     "fi": "Prow launch bays",
     "type": "bay",
     "loc": "prow",
     "aw": 5,
     "bays": 2,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w6",
     "name": "Prow lance battery",
     "fi": "Prow lance battery",
     "type": "lance",
     "loc": "prow",
     "arc": "F",
     "aw": 6,
     "range": 30,
     "str": 4
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• Chaos battle barges are ponderous vessels and cannot use Come To New Heading special orders."
  },
  "chaos_scion_of_prospero_thousand_sons_battle_barge": {
   "key": "chaos_scion_of_prospero_thousand_sons_battle_barge",
   "name": "SCION OF PROSPERO, THOUSAND SONS BATTLE BARGE",
   "short": "SCION OF PROSPERO, THOUSAND SONS BATTLE BARGE",
   "type": "Battleship",
   "faction": "chaos",
   "points": 450,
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
    "page": 258,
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
     "fp": 9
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
     "fp": 9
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
     "str": 4
    },
    {
     "id": "w3",
     "name": "Port launch bays",
     "fi": "Port launch bays",
     "type": "bay",
     "loc": "port",
     "aw": 3,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w4",
     "name": "Starboard launch bays",
     "fi": "Starboard launch bays",
     "type": "bay",
     "loc": "starboard",
     "aw": 4,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w5",
     "name": "Prow launch bays",
     "fi": "Prow launch bays",
     "type": "bay",
     "loc": "prow",
     "aw": 5,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w6",
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 6,
     "speed": 30,
     "str": 6
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Scion of Prospero is a unique vessel; only one may ever be in a Chaos fleet. • It is a ponderous vessel and may not use Come To New Heading special orders. • Mark of Tzeentch: This ship bears the Mark of Tzeentch as part of its point cost; it does not have to be paid for separately by the ship’s commander. • Flagship: If chosen, the Scion of Prospero must be used as the fleet’s flagship and have its Warmaster placed aboard it unless the Planet Killer is also present, in which case a Chaos Lord must lead it. This vessel may only bear the Mark of Tzeentch. It cannot be used in any fleet that has Death Guard Chaos Space Marines or any vessels bearing the Mark of Nurgle unless the fleet is being led by Abaddon the Despoiler, as there is ageless enmity between the servants of the Bringer of Change and those of the Lord of Decay. • Vortex of Chaos: Favoured horrors of Tzeentch writhe and cavort amidst the very bulkheads and girders, and a swirling vortex of Chaos surrounds this vessel. At the end of each Movement Phase, any ship within 15 cm of this vessel (friend or foe!) must place a blast marker in base contact with it. • Vagaries of Fate: The Changer of Ways provides for command of the Fates, affording its auguries snatched glimpses of the future. The ship is gifted with an additional re-roll added to that from the Mark of Tzeentch, but the daemons bound to the hull are easily enraged by a commander’s inability to use this foresight and inflict 1 damage if this ship’s or its Lord’s re-rolls fail for any reason. FLEET LISTS Tzeentch (pg. 236)"
  },
  "chaos_wage_of_sin_emperors_children_battle_barge": {
   "key": "chaos_wage_of_sin_emperors_children_battle_barge",
   "name": "WAGE OF SIN, EMPEROR'S CHILDREN BATTLE BARGE",
   "short": "WAGE OF SIN, EMPEROR'S CHILDREN BATTLE BARGE",
   "type": "Battleship",
   "faction": "chaos",
   "points": 430,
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
    "page": 260,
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
     "range": 45,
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
     "name": "Port launch bays",
     "fi": "Port launch bays",
     "type": "bay",
     "loc": "port",
     "aw": 3,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w4",
     "name": "Starboard launch bays",
     "fi": "Starboard launch bays",
     "type": "bay",
     "loc": "starboard",
     "aw": 4,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w5",
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 5,
     "speed": 30,
     "str": 9
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Wage Of Sin is a unique vessel; only one may ever be in a Chaos fleet. • It is a ponderous vessel and may not use Come To New Heading special orders. • Mark of Slaanesh: This ship bears the Mark of Slaanesh as part of its point cost; it does not have to be paid for separately by the ship’s commander. • Flagship: If chosen, the Wage Of Sin must be used as the fleet’s flagship and have its Warmaster placed aboard it unless the Planet Killer is also present, in which case a Chaos Lord must lead it. This vessel may only bear the Mark of Slaanesh. It cannot be used in any fleet that has World Eaters Chaos Space Marines or any vessels bearing the Mark of Khorne unless the fleet is being led by Abaddon the Despoiler, as there remains unforgivable animosity between the World Eaters and the Emperor’s Children dating from the Battle of Skalathrax. • Palace of Pleasure: The glittering domes and spires of this ancient vessel are dedicated to every perverse and extreme form of stimulation imaginable, and a retinue of Noise Marines have made it their permanent conveyance. This ship always counts as being crewed by Emperor’s Children Chaos Space Marines (included it its cost), following the rules on pg. 223."
  },
  "chaos_terminus_est_death_guard_battle_barge": {
   "key": "chaos_terminus_est_death_guard_battle_barge",
   "name": "TERMINUS EST, DEATH GUARD BATTLE BARGE",
   "short": "TERMINUS EST, DEATH GUARD BATTLE BARGE",
   "type": "Battleship",
   "faction": "chaos",
   "points": 430,
   "speed": 20,
   "turn": 45,
   "shields": 4,
   "hits": 13,
   "turrets": 4,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 262,
    "fleet": "CHAOS",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Port Hives of Nurgle",
     "fi": "Port Hives of Nurgle",
     "type": "battery",
     "loc": "port",
     "arc": "L",
     "aw": 0,
     "range": 30,
     "fp": 6
    },
    {
     "id": "w1",
     "name": "Starboard Hives of Nurgle",
     "fi": "Starboard Hives of Nurgle",
     "type": "battery",
     "loc": "starboard",
     "arc": "R",
     "aw": 1,
     "range": 30,
     "fp": 6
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
     "str": 4
    },
    {
     "id": "w3",
     "name": "Port launch bays",
     "fi": "Port launch bays",
     "type": "bay",
     "loc": "port",
     "aw": 3,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w4",
     "name": "Starboard launch bays",
     "fi": "Starboard launch bays",
     "type": "bay",
     "loc": "starboard",
     "aw": 4,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w5",
     "name": "Prow launch bays",
     "fi": "Prow launch bays",
     "type": "bay",
     "loc": "prow",
     "aw": 5,
     "bays": 3,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w6",
     "name": "Prow lance battery",
     "fi": "Prow lance battery",
     "type": "lance",
     "loc": "prow",
     "arc": "LFR",
     "aw": 6,
     "range": 30,
     "str": 4
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Terminus Est is a unique vessel; only one may ever be in a Chaos fleet. • It is a ponderous vessel and may not use Come To New Heading special orders. • Mark of Nurgle: This ship bears the Mark of Nurgle as part of its point cost; it does not have to be paid for separately by the ship’s commander. The extra hit is already included in its profile. • Flagship: If chosen, the Terminus Est must be used as the fleet’s flagship and have its Warmaster placed aboard it unless the Planet Killer is also present, in which case a Chaos Lord must lead it. This vessel may only bear the Mark of Nurgle. It cannot be used with any fleet that has Thousand Sons Chaos Space Marines or vessels bearing the Mark of Tzeentch unless the fleet is being led by Abaddon the Despoiler, as there is ageless enmity between the servants of the Bringer of Change and those of the Lord of Decay. • Miasma of Pestilence: The Terminus Est is surrounded by vast swarming clouds of the same Warp-spawned flies which buzz and howl through its interior and first transformed Typhus into the Host of the Destroyer Hive. This miasma permeates outwards from the ship through blisters, boils and fractures in its surface or through corroded discharge tubes and weapon barrels. It replaces the ship’s turrets and works in exactly the same way as turrets against attack craft but has no effect against torpedoes. The miasma is so thick that it obscures and distorts the shape of the Terminus Est, meaning that vessels within 15 cm do not benefit from a left column shift when firing at it."
  },
  "chaos_slaverer_world_eaters_battle_barge": {
   "key": "chaos_slaverer_world_eaters_battle_barge",
   "name": "SLAVERER, WORLD EATERS BATTLE BARGE",
   "short": "SLAVERER, WORLD EATERS BATTLE BARGE",
   "type": "Battleship",
   "faction": "chaos",
   "points": 380,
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
    "page": 264,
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
     "str": 3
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
     "str": 3
    },
    {
     "id": "w2",
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 2,
     "range": 45,
     "fp": 8
    },
    {
     "id": "w3",
     "name": "Port weapons battery",
     "fi": "Port weapons battery",
     "type": "battery",
     "loc": "port",
     "arc": "L",
     "aw": 3,
     "range": 30,
     "fp": 12
    },
    {
     "id": "w4",
     "name": "Starboard weapons battery",
     "fi": "Starboard weapons battery",
     "type": "battery",
     "loc": "starboard",
     "arc": "R",
     "aw": 4,
     "range": 30,
     "fp": 12
    },
    {
     "id": "w5",
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 5,
     "speed": 30,
     "str": 9
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• The Slaverer is a unique vessel; only one may ever be in a Chaos fleet. • It is a ponderous vessel and may not use Come To New Heading special orders. • Mark of Khorne: This ship bears the Mark of Khorne as part of its point cost; it does not have to be paid for separately by the ship’s commander. If it is not the flagship, a Chaos Lord must lead it. • Berzerker Horde: As part of its cost, it embarks Chaos Space Marines with the Mark of Khorne, following all rules for Chaos Space Marines on pg. 223. It also embarks a retinue of Khorne Berzerkers, giving it a boarding modifier of +2 in addition to its improved boarding value. It is embarked with Chosen Terminators and may roll two D6 and pick the highest D6 when conducting a teleport Hit and Run attack each turn. • Chariot of Slaughter: This vessel may only bear the Mark of Khorne. If chosen, it does not have to be used as the fleet’s flagship unless it is the most expensive vessel present. It cannot be used in any fleet that has Emperor’s Children Chaos Space Marines or any vessels bearing the Mark of Slaanesh unless the fleet is being led by Abaddon the Despoiler, as there remains unforgivable enmity between the World Eaters and the Emperor’s Children. FROM NATE MONTES The Slaverer replaces the Conqueror as a named World Eaters ship, as the Conqueror has been retconned to a Gloriana battleship in the official lore. In all respects, the rules for the Slaverer are identical to the Conqueror rules from the 2010 Compendium. The ship's description has been changed to represent this infamous vessel."
  },
  "chaos_despoiler_class_battleship": {
   "key": "chaos_despoiler_class_battleship",
   "name": "DESPOILER CLASS BATTLESHIP",
   "short": "DESPOILER",
   "type": "Battleship",
   "faction": "chaos",
   "points": 400,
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
   "special": "• May not use Come to New Heading special orders."
  },
  "chaos_desolator_class_battleship": {
   "key": "chaos_desolator_class_battleship",
   "name": "DESOLATOR CLASS BATTLESHIP",
   "short": "DESOLATOR",
   "type": "Battleship",
   "faction": "chaos",
   "points": 300,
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
   "special": "• May not use Come to New Heading special orders."
  },
  "chaos_retaliator_class_grand_cruiser": {
   "key": "chaos_retaliator_class_grand_cruiser",
   "name": "RETALIATOR CLASS GRAND CRUISER",
   "short": "RETALIATOR",
   "type": "Grand Cruiser",
   "faction": "chaos",
   "points": 260,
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
    "page": 268,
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
     "name": "Port lance battery",
     "fi": "Port lance battery",
     "type": "lance",
     "loc": "port",
     "arc": "L",
     "aw": 2,
     "range": 45,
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
     "range": 45,
     "str": 2
    },
    {
     "id": "w4",
     "name": "Port launch bays",
     "fi": "Port launch bays",
     "type": "bay",
     "loc": "port",
     "aw": 4,
     "bays": 2,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    },
    {
     "id": "w5",
     "name": "Starboard launch bays",
     "fi": "Starboard launch bays",
     "type": "bay",
     "loc": "starboard",
     "aw": 5,
     "bays": 2,
     "craft": [
      "swiftdeath",
      "doomfire",
      "dreadclaw"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 3
   },
   "ignoresProwCrit": true,
   "special": "• The Retaliator class grand cruiser completely ignores prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally."
  },
  "chaos_repulsive_class_grand_cruiser": {
   "key": "chaos_repulsive_class_grand_cruiser",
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
   }
  },
  "chaos_vengeance_class_grand_cruiser": {
   "key": "chaos_vengeance_class_grand_cruiser",
   "name": "VENGEANCE CLASS GRAND CRUISER",
   "short": "VENGEANCE",
   "type": "Grand Cruiser",
   "faction": "chaos",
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
    "page": 270,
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
     "range": 60,
     "fp": 10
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
     "fp": 10
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 3
   },
   "ignoresProwCrit": true,
   "special": "• The Vengeance class grand cruiser completely ignores prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally."
  },
  "chaos_executor_class_grand_cruiser": {
   "key": "chaos_executor_class_grand_cruiser",
   "name": "EXECUTOR CLASS GRAND CRUISER",
   "short": "EXECUTOR",
   "type": "Grand Cruiser",
   "faction": "chaos",
   "points": 210,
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
    "page": 271,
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
     "name": "Port lance battery",
     "fi": "Port lance battery",
     "type": "lance",
     "loc": "port",
     "arc": "L",
     "aw": 2,
     "range": 45,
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
     "range": 45,
     "str": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 3
   },
   "ignoresProwCrit": true,
   "special": "• The Executor class grand cruiser completely ignores prow critical damage, regardless of the cause. If any critical damage rolled against the table results in a Prow Armament Damaged critical hit, it is assumed the critical damage did not take place, and it does not move up to the next higher critical damage. If the critical damage is caused by the ship taking a hit, the hit itself still counts normally."
  },
  "chaos_styx_class_heavy_cruiser": {
   "key": "chaos_styx_class_heavy_cruiser",
   "name": "STYX CLASS HEAVY CRUISER",
   "short": "STYX",
   "type": "Cruiser",
   "faction": "chaos",
   "points": 260,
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
   }
  },
  "chaos_hecate_class_heavy_cruiser": {
   "key": "chaos_hecate_class_heavy_cruiser",
   "name": "HECATE CLASS HEAVY CRUISER",
   "short": "HECATE",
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
   }
  },
  "chaos_hades_class_heavy_cruiser": {
   "key": "chaos_hades_class_heavy_cruiser",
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
   }
  },
  "chaos_acheron_class_heavy_cruiser": {
   "key": "chaos_acheron_class_heavy_cruiser",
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
   }
  },
  "chaos_devastation_class_cruiser": {
   "key": "chaos_devastation_class_cruiser",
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
   }
  },
  "chaos_carnage_class_cruiser": {
   "key": "chaos_carnage_class_cruiser",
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
   }
  },
  "chaos_inferno_class_cruiser": {
   "key": "chaos_inferno_class_cruiser",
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
   }
  },
  "chaos_murder_class_cruiser": {
   "key": "chaos_murder_class_cruiser",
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
   }
  },
  "chaos_slaughter_class_cruiser": {
   "key": "chaos_slaughter_class_cruiser",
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
   "special": "• Improved thrusters: moves +5D6 on All Ahead Full special orders."
  },
  "chaos_idolator_class_raider": {
   "key": "chaos_idolator_class_raider",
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
   "special": "• Does not suffer a column shift for firing over 30 cm."
  },
  "chaos_infidel_class_raider": {
   "key": "chaos_infidel_class_raider",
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
   }
  },
  "chaos_iconoclast_class_destroyer": {
   "key": "chaos_iconoclast_class_destroyer",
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
   }
  },
  "chaos_activated_blackstone_fortress": {
   "key": "chaos_activated_blackstone_fortress",
   "name": "ACTIVATED BLACKSTONE FORTRESS",
   "short": "ACTIVATED BLACKSTONE FORTRESS",
   "type": "Defence",
   "faction": "chaos",
   "points": 750,
   "speed": 10,
   "turn": 180,
   "moveMode": "omni",
   "freeTurn": true,
   "noSecondMove": true,
   "noCnh": true,
   "noBr": true,
   "noAaf": true,
   "shields": 6,
   "hits": 16,
   "turrets": 0,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 284,
    "fleet": "CHAOS",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Warp cannons",
     "fi": "Warp cannons",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 0,
     "range": 90,
     "fp": 8
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 6
   },
   "special": "• A Blackstone Fortress cannot go onto special orders but is assumed to automatically pass all other Leadership tests it is required to make. • The Blackstone Fortress can move up to 10 cm in any direction in the movement phase: it does not turn like a normal ship. • It has no crew and so does not add a D6 to its boarding score during a boarding action. • Super-Mega-Death Shot (not while crippled): after two turns without moving or firing it stays still and fires in the next shooting phase - trace a straight line 90 cm from its stem with the Nova Cannon template. Any ship, friend or foe, whose stem touches the template takes 8 lance shots ignoring shields and similar mechanisms; a ship whose stem touches the centre is destroyed. In Exterminatus, from the low orbit table, the planet is destroyed on a 2+. Up to three Fortresses never further apart than the template's diameter may combine the shot: each extra Fortress adds 90 cm of range and 8 lance shots. While charging, ordnance and escorts touching the area between them are destroyed; a capital ship touching it takes 8 lance shots per charging Fortress (no shields, no Brace), and each Fortress then takes D6 hits, cannot move or shoot next turn and must recharge."
  },
  "chaos_chaos_space_hulk": {
   "key": "chaos_chaos_space_hulk",
   "name": "CHAOS SPACE HULK",
   "short": "CHAOS SPACE HULK",
   "type": "Defence",
   "faction": "chaos",
   "points": 650,
   "speed": 10,
   "turn": 45,
   "moveMode": "hulk",
   "fixedMove": 10,
   "noCnh": true,
   "noBr": true,
   "noAaf": true,
   "noSpeedLoss": true,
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
   }
  },
  "chaos_transport": {
   "key": "chaos_transport",
   "name": "TRANSPORT",
   "short": "TRANSPORT",
   "type": "Escort",
   "faction": "chaos",
   "points": 0,
   "speed": 15,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 289,
    "fleet": "CHAOS",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 0,
     "range": 15,
     "fp": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• Transports do not have the powerful drives routinely fitted to warships. Transports using All Ahead Full orders only add +3D 6cm to their speed. • Transports reduce their randomly rolled Leadership by one, so they will have a Leadership value of between 5 and 8. • Transports have 'special' for their points value as they are usually only used as objectives in missions or as fire ships for planetary defence purposes."
  },
  "eldar_void_stalker_class_battleship": {
   "key": "eldar_void_stalker_class_battleship",
   "name": "VOID STALKER CLASS BATTLESHIP",
   "short": "VOID STALKER",
   "type": "Battleship",
   "faction": "eldar",
   "points": 380,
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
   }
  },
  "eldar_eclipse_class_cruiser": {
   "key": "eldar_eclipse_class_cruiser",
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
   }
  },
  "eldar_shadow_class_cruiser": {
   "key": "eldar_shadow_class_cruiser",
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
   }
  },
  "eldar_aurora_class_light_cruiser": {
   "key": "eldar_aurora_class_light_cruiser",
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
   }
  },
  "eldar_solaris_class_light_cruiser": {
   "key": "eldar_solaris_class_light_cruiser",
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
   }
  },
  "eldar_hellebore_class_frigate": {
   "key": "eldar_hellebore_class_frigate",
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
   }
  },
  "eldar_aconite_class_frigate": {
   "key": "eldar_aconite_class_frigate",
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
   }
  },
  "eldar_hemlock_class_destroyer": {
   "key": "eldar_hemlock_class_destroyer",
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
   "special": "• A Hemlock class destroyer cannot initiate boarding actions. A ship that boards a Hemlock class destroyer gains a +1 modifier in addition to any other modifiers."
  },
  "eldar_nightshade_class_destroyer": {
   "key": "eldar_nightshade_class_destroyer",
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
   }
  },
  "eldar_flame_of_asuryan_yriels_flagship": {
   "key": "eldar_flame_of_asuryan_yriels_flagship",
   "name": "FLAME OF ASURYAN, YRIEL'S FLAGSHIP",
   "short": "FLAME OF ASURYAN, YRIEL'S FLAGSHIP",
   "type": "Cruiser",
   "faction": "eldar",
   "points": 320,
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
   "hits": 8,
   "turrets": 0,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 329,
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
      "nightwing",
      "phoenix",
      "vampire"
     ]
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
     "fp": 16
    },
    {
     "id": "w2",
     "name": "Keel pulsar lance",
     "fi": "Keel pulsar lance",
     "type": "lance",
     "loc": "keel",
     "arc": "LF",
     "aw": 2,
     "range": 30,
     "str": 1,
     "pulsar": 3
    },
    {
     "id": "w3",
     "name": "Keel pulsar lance",
     "fi": "Keel pulsar lance",
     "type": "lance",
     "loc": "keel",
     "arc": "FR",
     "aw": 3,
     "range": 30,
     "str": 1,
     "pulsar": 3
    }
   ],
   "defence": {
    "kind": "holofields",
    "shields": 0
   },
   "special": "• It is a unique vessel, only one may ever be included in the fleet. • The Flame of Asuryan embarks the most fearsome members of Yriel’s own pirate warband, which count as an Aspect Warrior fighting crew."
  },
  "eldar_dragonship": {
   "key": "eldar_dragonship",
   "name": "DRAGONSHIP",
   "short": "DRAGONSHIP",
   "type": "Cruiser",
   "faction": "eldar",
   "points": 260,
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
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 330,
    "fleet": "ELDAR",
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
     "fp": 14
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
     "str": 3,
     "pulsar": 3
    },
    {
     "id": "w2",
     "name": "Keel launch bays",
     "fi": "Keel launch bays",
     "type": "bay",
     "loc": "keel",
     "aw": 2,
     "bays": 4,
     "craft": [
      "nightwing",
      "phoenix"
     ]
    },
    {
     "id": "w3",
     "name": "Keel torpedoes",
     "fi": "Keel torpedoes",
     "type": "torpedo",
     "loc": "keel",
     "arc": "F",
     "aw": 3,
     "speed": 30,
     "str": 8
    }
   ],
   "defence": {
    "kind": "holofields",
    "shields": 0
   },
   "special": "• Choose one prow and one keel weapon options for each Dragonship in the fleet as part of its point cost."
  },
  "eldar_wraithship": {
   "key": "eldar_wraithship",
   "name": "WRAITHSHIP",
   "short": "WRAITHSHIP",
   "type": "Cruiser",
   "faction": "eldar",
   "points": 160,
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
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 331,
    "fleet": "ELDAR",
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
     "fp": 8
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
    },
    {
     "id": "w2",
     "name": "Keel launch bays",
     "fi": "Keel launch bays",
     "type": "bay",
     "loc": "keel",
     "aw": 2,
     "bays": 2,
     "craft": [
      "nightwing",
      "phoenix"
     ]
    },
    {
     "id": "w3",
     "name": "Keel torpedoes",
     "fi": "Keel torpedoes",
     "type": "torpedo",
     "loc": "keel",
     "arc": "F",
     "aw": 3,
     "speed": 30,
     "str": 4
    }
   ],
   "defence": {
    "kind": "holofields",
    "shields": 0
   },
   "special": "• Choose one prow and one keel weapon options for each Wraithship in the fleet as part of its point cost."
  },
  "eldar_shadowhunter": {
   "key": "eldar_shadowhunter",
   "name": "SHADOWHUNTER",
   "short": "SHADOWHUNTER",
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
    "page": 332,
    "fleet": "ELDAR",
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
     "fp": 3
    },
    {
     "id": "w1",
     "name": "Prow shadow lance",
     "fi": "Prow shadow lance",
     "type": "lance",
     "loc": "prow",
     "arc": "F",
     "aw": 1,
     "range": 30,
     "str": 1
    }
   ],
   "defence": {
    "kind": "holofields",
    "shields": 0
   },
   "special": "• Shadowhunters are so nimble that they can even pursue attack craft with ease, harrying the smaller vessels with an agility impossible for other escorts. When coming in base contact with any attack craft, they may re-roll a failed holofield save (the second roll stands). This effect only works against attack craft, and markers that behave only as fighters are still ignored normally. • Due to their extremely small size and crew complement, Shadowhunters cannot initiate boarding actions. • A ship that successfully boards a Shadowhunter gains a +1 modifier in addition to any other modifiers. • All hit and run attacks against Shadowhunters add +1 to their roll."
  },
  "eldar_transport": {
   "key": "eldar_transport",
   "name": "TRANSPORT",
   "short": "TRANSPORT",
   "type": "Escort",
   "faction": "eldar",
   "points": 0,
   "speed": 10,
   "turn": 180,
   "speeds": [
    10,
    10,
    15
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
    "page": 333,
    "fleet": "ELDAR",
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
     "arc": "F",
     "aw": 0,
     "range": 15,
     "fp": 1
    }
   ],
   "defence": {
    "kind": "holofields",
    "shields": 0
   },
   "special": "• Though Eldar transports are like their other starships in that they are crewed by those who have elected the Path of the Mariner, these ships are generally led by Craftmasters that are less experienced than those who pilot true warships and thus suffer a -1 modifier against the Eldar leadership table. • Eldar transports are reserved for scenarios that require transports, for which they have the value of a full transport or two assault points."
  },
  "eldar_haven_space_station": {
   "key": "eldar_haven_space_station",
   "name": "HAVEN SPACE STATION",
   "short": "HAVEN SPACE STATION",
   "type": "Defence",
   "faction": "eldar",
   "points": 200,
   "speed": 20,
   "turn": 45,
   "shields": 0,
   "hits": 8,
   "turrets": 0,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 334,
    "fleet": "ELDAR",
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
     "arc": "ALL",
     "aw": 0,
     "range": 60,
     "fp": 8
    },
    {
     "id": "w1",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 1,
     "bays": 5,
     "craft": [
      "darkstar",
      "eagle"
     ]
    },
    {
     "id": "w2",
     "name": "Pulsar lances",
     "fi": "Pulsar lances",
     "type": "lance",
     "loc": "hull",
     "arc": "ALL",
     "aw": 2,
     "range": 45,
     "str": 3,
     "pulsar": 3
    }
   ],
   "defence": {
    "kind": "holofields",
    "shields": 0
   },
   "special": "• Netherfield: imparts an additional right column shift (in addition to that imparted by holofields) for all weapons that use the gunnery table. • Polarization Field: does not risk suffering a hit for being in contact with blast markers and ignores all effects of solar flares."
  },
  "darkeldar_torture_class_cruiser": {
   "key": "darkeldar_torture_class_cruiser",
   "name": "TORTURE CLASS CRUISER",
   "short": "TORTURE",
   "type": "Cruiser",
   "faction": "darkeldar",
   "points": 210,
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
    }
   ],
   "defence": {
    "kind": "shadowfield",
    "shields": 0
   },
   "altWeapons": [
    {
     "id": "alt0",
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
     ],
     "opt": "Additional armament — launch bays",
     "grp": "torture_arm"
    },
    {
     "id": "alt1",
     "name": "Prow phantom lance",
     "fi": "Prow phantom lance",
     "type": "lance",
     "loc": "prow",
     "arc": "F",
     "aw": 2,
     "range": 30,
     "str": 2,
     "phantom": true,
     "opt": "Additional armament — prow phantom lance",
     "grp": "torture_arm"
    },
    {
     "id": "alt2",
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 3,
     "speed": 30,
     "str": 4,
     "opt": "Additional armament — prow torpedoes",
     "grp": "torture_arm"
    },
    {
     "id": "alt3",
     "name": "Impaler assault module",
     "fi": "Impaler assault module",
     "loc": "prow",
     "type": "impaler",
     "speed": 30,
     "arc": "F",
     "aw": 4,
     "opt": "Additional armament — Impaler module I",
     "grp": "torture_arm"
    }
   ]
  },
  "darkeldar_corsair_class_escort": {
   "key": "darkeldar_corsair_class_escort",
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
     "fp": 3,
     "opt": "Additional armament — weapons battery",
     "grp": "corsair_arm",
     "optDefault": true
    }
   ],
   "defence": {
    "kind": "shadowfield",
    "shields": 0
   },
   "altWeapons": [
    {
     "id": "alt0",
     "name": "Prow phantom lance",
     "fi": "Prow phantom lance",
     "type": "lance",
     "loc": "prow",
     "arc": "F",
     "aw": 2,
     "range": 30,
     "str": 1,
     "phantom": true,
     "opt": "Additional armament — phantom lance",
     "grp": "corsair_arm"
    },
    {
     "id": "alt1",
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 3,
     "speed": 30,
     "str": 2,
     "opt": "Additional armament — torpedoes",
     "grp": "corsair_arm"
    },
    {
     "id": "alt2",
     "name": "Impaler assault module",
     "fi": "Impaler assault module",
     "loc": "prow",
     "type": "impaler",
     "speed": 30,
     "arc": "F",
     "aw": 4,
     "opt": "Additional armament — Impaler module",
     "grp": "corsair_arm"
    }
   ]
  },
  "ork_hammer_class_battlekroozer": {
   "key": "ork_hammer_class_battlekroozer",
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
   "special": "• When Leadership values are generated for the Ork fleet, Hammer class battlekroozers can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass a Hammer class battlekroozer may not use Come to New Heading special orders. • In each turn, these launchas can either fire torpedoes or be used as a bombardment cannon. The launchas must be reloaded using the Reload Ordnance special order after each shot and can only fire if they are loaded."
  },
  "ork_dethdeala_battleship": {
   "key": "ork_dethdeala_battleship",
   "name": "DETHDEALA BATTLESHIP",
   "short": "DETHDEALA BATTLESHIP",
   "type": "Battleship",
   "faction": "ork",
   "points": 275,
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
    "shields": 2
   },
   "special": "• The Dethdeala is a unique vessel. Only one may be included in a fleet. • When Leadership values are generated for the Ork fleet, Dethdeala can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass Dethdeala may not use Come to New Heading special orders. • Dethdeala is equipped with powerful ‘Soopa Enginez’ and may roll 4D6 when making an All Ahead Full special order, as opposed to the 2D6 normally rolled by Ork vessels."
  },
  "ork_gorbags_revenge_battleship": {
   "key": "ork_gorbags_revenge_battleship",
   "name": "GORBAG’S REVENGE BATTLESHIP",
   "short": "GORBAG’S REVENGE BATTLESHIP",
   "type": "Battleship",
   "faction": "ork",
   "points": 310,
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
    "page": 377,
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
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 1,
     "speed": 30,
     "strDice": {
      "n": 1,
      "d": 6,
      "plus": 2
     }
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
    },
    {
     "id": "w7",
     "name": "Port launch bays",
     "fi": "Port launch bays",
     "type": "bay",
     "loc": "port",
     "aw": 7,
     "bays": 2,
     "craft": [
      "fightabomma",
      "assault"
     ]
    },
    {
     "id": "w8",
     "name": "Starboard launch bays",
     "fi": "Starboard launch bays",
     "type": "bay",
     "loc": "starboard",
     "aw": 8,
     "bays": 2,
     "craft": [
      "fightabomma",
      "assault"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• When Leadership values are generated for the Ork fleet, Gorbag’s Revenge can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass Gorbag’s Revenge may not use Come to New Heading special orders."
  },
  "ork_slamblasta_battleship": {
   "key": "ork_slamblasta_battleship",
   "name": "SLAMBLASTA BATTLESHIP",
   "short": "SLAMBLASTA BATTLESHIP",
   "type": "Battleship",
   "faction": "ork",
   "points": 295,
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
    "page": 378,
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
     "name": "Prow lance battery",
     "fi": "Prow lance battery",
     "type": "lance",
     "loc": "prow",
     "arc": "F",
     "aw": 1,
     "range": 45,
     "str": 2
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
      "plus": 6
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
      "plus": 6
     }
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• When Leadership values are generated for the Ork fleet, Slamblasta can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass Slamblasta may not use Come to New Heading special orders."
  },
  "ork_kroolboy_battleship": {
   "key": "ork_kroolboy_battleship",
   "name": "KROOLBOY BATTLESHIP",
   "short": "KROOLBOY BATTLESHIP",
   "type": "Battleship",
   "faction": "ork",
   "points": 270,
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
   "special": "• When Leadership values are generated for the Ork fleet, Kroolboy can opt to swap Leadership ratings with a Kill Kroozer or Terror Ship to represent the warlord dragooning the best crew in the fleet aboard his vessel. • Due to its poorly distributed mass Kroolboy may not use Come to New Heading special orders. • Kroolboy is equipped with powerful ‘Soopa Enginez’ and may roll 4D6 when making an All Ahead Full special order, as opposed to the 2D6 normally rolled by Ork vessels."
  },
  "ork_terror_ship": {
   "key": "ork_terror_ship",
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
   }
  },
  "ork_zukovs_klaw_assault_kroozer": {
   "key": "ork_zukovs_klaw_assault_kroozer",
   "name": "ZUKOV'S KLAW ASSAULT KROOZER",
   "short": "ZUKOV'S KLAW ASSAULT KROOZER",
   "type": "Cruiser",
   "faction": "ork",
   "points": 210,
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
    "page": 381,
    "fleet": "ORKS",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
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
     "name": "Prow gunz",
     "fi": "Prow gunz",
     "type": "battery",
     "loc": "prow",
     "arc": "F",
     "aw": 4,
     "range": 45,
     "fpDice": {
      "n": 1,
      "d": 6,
      "plus": 2
     }
    },
    {
     "id": "w3",
     "name": "Prow torpedoes",
     "fi": "Prow torpedoes",
     "type": "torpedo",
     "loc": "prow",
     "arc": "F",
     "aw": 5,
     "speed": 30,
     "strDice": {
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
   "special": "• Zukov’s Klaw is a Terror Ship that can only be used exactly as described in these special rules. • It is of the Goff Clan, giving it both a +1 leadership modifier when attempting to ram and an additional +1 modifier during boarding actions. • It is upgraded to be an Assault Karrier with boarding torpedoes and may launch one additional assault boat during the ordnance phase any time it launches assault boats normally (even if crippled or braced, but not both), but it may not use any other types of attack craft. • It is also equipped with Klaws as part of its point cost, which does not affect the number of Gubbins a Warlord can upgrade this vessel with for the appropriate points if used as a Warlord’s personal ship. • Zukov’s Klaw has a Traktor Field and must be mounted on a large (60 mm) base. • Cannot use Come To New Heading special orders."
  },
  "ork_kill_kroozer": {
   "key": "ork_kill_kroozer",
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
   }
  },
  "ork_lite_kroozer": {
   "key": "ork_lite_kroozer",
   "name": "LITE KROOZER",
   "short": "LITE KROOZER",
   "type": "Cruiser",
   "faction": "ork",
   "points": 90,
   "speed": 20,
   "turn": 45,
   "shields": 1,
   "hits": 6,
   "turrets": 1,
   "armour": {
    "front": 6,
    "side": 5,
    "rear": 4
   },
   "source": {
    "page": 383,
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
      "d": 3,
      "plus": 1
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
      "d": 3,
      "plus": 1
     }
    },
    {
     "id": "w2",
     "name": "Prow gunz",
     "fi": "Prow gunz",
     "type": "battery",
     "loc": "prow",
     "arc": "F",
     "aw": 2,
     "range": 30,
     "fp": 2
    },
    {
     "id": "w3",
     "name": "Prow heavy gunz",
     "fi": "Prow heavy gunz",
     "type": "battery",
     "loc": "prow",
     "arc": "F",
     "aw": 3,
     "range": 15,
     "fp": 4
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   }
  },
  "ork_onslaught_attack_ship": {
   "key": "ork_onslaught_attack_ship",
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
   }
  },
  "ork_savage_gunship": {
   "key": "ork_savage_gunship",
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
   }
  },
  "ork_ravager_attack_ship": {
   "key": "ork_ravager_attack_ship",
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
   }
  },
  "ork_brute_ram_ship": {
   "key": "ork_brute_ram_ship",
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
   "special": "• The Brute ram ship is built for smashing into an enemy vessel at top speed, hence it rolls 4 dice to damage an opposing ship when it rams."
  },
  "ork_grunt_assault_ship": {
   "key": "ork_grunt_assault_ship",
   "name": "GRUNT ASSAULT SHIP",
   "short": "GRUNT ASSAULT SHIP",
   "type": "Escort",
   "faction": "ork",
   "points": 30,
   "speed": 25,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 2,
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
   "special": "Grunt assault ships embark huge crews of Ork boarding parties and are equipped with tractor fields, powerful boarding drills, etc. • These ships are equipped with a tractor field and must be mounted on a large 60 mm base. • They roll 2D6 against an opposing ship when ramming. • Count as 2HP when determining their boarding value (before other modifiers). • Due to their poorly distributed mass, they cannot use Come To New Heading special orders."
  },
  "ork_ork_hulk": {
   "key": "ork_ork_hulk",
   "name": "ORK HULK",
   "short": "ORK HULK",
   "type": "Defence",
   "faction": "ork",
   "points": 600,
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
   }
  },
  "ork_rok": {
   "key": "ork_rok",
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
   }
  },
  "necron_cairn_class_tombship": {
   "key": "necron_cairn_class_tombship",
   "name": "CAIRN CLASS TOMBSHIP",
   "short": "CAIRN",
   "type": "Battleship",
   "faction": "necron",
   "points": 500,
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
   "starPulse": 20
  },
  "necron_scythe_class_harvest_ship": {
   "key": "necron_scythe_class_harvest_ship",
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
   "starPulse": 20
  },
  "necron_shroud_class_light_cruiser": {
   "key": "necron_shroud_class_light_cruiser",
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
   "special": "• The Shroud is an especially stealthy vessel. Its hull is a further refinement of the normal Necron design, which is even harder to detect. As long as it is not crippled a Shroud will never activate orbital mines or grant the enemy bonuses to their Command checks if it is on special orders. • The Shroud’s superior sensors are capable of relaying information gleaned to the rest of the fleet. If a Necron fleet has any uncrippled Shrouds on the battlefield the whole fleet will get an extra +1 to their Command checks when any enemy vessel is on special orders."
  },
  "necron_jackal_class_raider": {
   "key": "necron_jackal_class_raider",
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
   }
  },
  "necron_dirge_class_raider": {
   "key": "necron_dirge_class_raider",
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
   }
  },
  "tyranid_hive_ship": {
   "key": "tyranid_hive_ship",
   "name": "HIVE SHIP",
   "short": "HIVE SHIP",
   "type": "Battleship",
   "faction": "tyranid",
   "points": 0,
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
     "name": "Pyro-acid battery",
     "fi": "Pyro-acid battery",
     "type": "battery",
     "loc": "prow",
     "arc": "F",
     "aw": 0,
     "range": 45,
     "fp": 8,
     "pyroAcid": true
    },
    {
     "id": "w2",
     "name": "Feeder tentacles & massive claws",
     "fi": "Feeder tentacles & massive claws",
     "type": "contact",
     "loc": "prow",
     "arc": "F",
     "aw": 1,
     "mode": "tentacles"
    },
    {
     "id": "w3",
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
     "id": "w4",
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
     "id": "w5",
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
     "id": "w6",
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
     "id": "w7",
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
     "id": "w8",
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
     "id": "w9",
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
     "id": "w10",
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
     "id": "w11",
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
     "id": "w12",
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
     "id": "w14",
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
     "id": "w15",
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
   "special": "• Hive ships are large and cumbersome, and hence may not use Come to New Heading special orders. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel."
  },
  "tyranid_cruiser": {
   "key": "tyranid_cruiser",
   "name": "CRUISER",
   "short": "CRUISER",
   "type": "Cruiser",
   "faction": "tyranid",
   "points": 0,
   "speed": 20,
   "turn": 45,
   "shields": 0,
   "hits": 6,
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
     "name": "Pyro-acid battery",
     "fi": "Pyro-acid battery",
     "type": "battery",
     "loc": "prow",
     "arc": "LFR",
     "aw": 0,
     "range": 30,
     "fp": 8,
     "pyroAcid": true
    },
    {
     "id": "w2",
     "name": "Feeder tentacles",
     "fi": "Feeder tentacles",
     "type": "contact",
     "loc": "prow",
     "arc": "F",
     "aw": 1,
     "mode": "tentacles"
    },
    {
     "id": "w4",
     "name": "Massive claws",
     "fi": "Massive claws",
     "type": "contact",
     "loc": "prow",
     "arc": "F",
     "aw": 2,
     "mode": "claws",
     "pairs": 1
    },
    {
     "id": "w5",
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
     "id": "w7",
     "name": "Feeder tentacles",
     "fi": "Feeder tentacles",
     "type": "contact",
     "loc": "thorax",
     "arc": "F",
     "aw": 4,
     "mode": "tentacles"
    },
    {
     "id": "w9",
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
     "id": "w10",
     "name": "Boarding torpedoes",
     "fi": "Boarding torpedoes",
     "type": "torpedo",
     "loc": "thorax",
     "arc": "F",
     "aw": 6,
     "speed": 15,
     "str": 4,
     "boarding": true
    },
    {
     "id": "w11",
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
     "id": "w12",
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
     "id": "w13",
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
     "id": "w14",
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
   "spores": 2,
   "defence": {
    "kind": "none",
    "shields": 0
   },
   "special": "• Prow and thorax torpedoes cannot be combined into a single salvo, they must be launched separately."
  },
  "tyranid_kraken": {
   "key": "tyranid_kraken",
   "name": "KRAKEN",
   "short": "KRAKEN",
   "type": "Escort",
   "faction": "tyranid",
   "points": 0,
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
     "name": "Pyro-acid battery",
     "fi": "Pyro-acid battery",
     "type": "battery",
     "loc": "hull",
     "arc": "F",
     "aw": 0,
     "range": 30,
     "fp": 6,
     "pyroAcid": true
    },
    {
     "id": "w2",
     "name": "Feeder tentacles",
     "fi": "Feeder tentacles",
     "type": "contact",
     "loc": "hull",
     "arc": "F",
     "aw": 1,
     "mode": "tentacles"
    },
    {
     "id": "w4",
     "name": "Massive claws",
     "fi": "Massive claws",
     "type": "contact",
     "loc": "hull",
     "arc": "F",
     "aw": 2,
     "mode": "claws",
     "pairs": 1
    },
    {
     "id": "w5",
     "name": "Bio-plasma discharge",
     "fi": "Bio-plasma discharge",
     "type": "lance",
     "loc": "hull",
     "arc": "F",
     "aw": 3,
     "range": 15,
     "str": 2,
     "bioPlasma": true
    },
    {
     "id": "w6",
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
   "special": "• Kraken have no spore cysts but are amazingly durable and capable of regenerating damage. As such Kraken count as always being on Brace for Impact special orders when they take damage, receiving a 4+ save against each hit sustained, including those sustained when rolling a 6 for moving through blast markers. This ability in no way affects the Kraken and they may use other special orders as normal. • As Tyranid Kraken do not have spores, they cannot evolve the ability to use spores and thus cannot take the additional spore cysts refit."
  },
  "tyranid_vanguard_drone_ship": {
   "key": "tyranid_vanguard_drone_ship",
   "name": "VANGUARD DRONE SHIP",
   "short": "VANGUARD DRONE SHIP",
   "type": "Escort",
   "faction": "tyranid",
   "points": 0,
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
    },
    {
     "id": "w2",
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
   "special": "• Enemies within 15 cm of a Vanguard drone ship can always be targeted by other Tyranid vessels."
  },
  "tyranid_escort_drone": {
   "key": "tyranid_escort_drone",
   "name": "ESCORT DRONE",
   "short": "ESCORT DRONE",
   "type": "Escort",
   "faction": "tyranid",
   "points": 0,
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
    },
    {
     "id": "w2",
     "name": "Feeder tentacles",
     "fi": "Feeder tentacles",
     "type": "contact",
     "loc": "hull",
     "arc": "F",
     "aw": 1,
     "mode": "tentacles"
    },
    {
     "id": "w3",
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
   "special": "• Escort drones subject to Instinctive Behaviour case 7 (‘must move towards a planet’) may instead move towards the nearest hive ship. • Any ship attempting to fire upon a hive ship suffers -1 Ld when attempting to ignore closer targets if a squadron containing only Escort Drones is in base contact with the hive ship as well as in between the hive ship and the firing vessel."
  },
  "tau_galleath_explorer_class_starship_vashya_mk_xxiii_configuration": {
   "key": "tau_galleath_explorer_class_starship_vashya_mk_xxiii_configuration",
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
   "special": "• To equip a Gal’leath class vessel with a gravitic launcher requires the replacement of one segment of launch bays with additional stowage for the drone guided missiles, reducing the vessel’s launch capacity."
  },
  "tau_larshi_hero_class_starship_vashya_configuration": {
   "key": "tau_larshi_hero_class_starship_vashya_configuration",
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
   "special": "• All Lar’shi class vessels are fitted with a prow deflector to raise their frontal armour to 6. This is disabled if the ship suffers a Prow critical hit."
  },
  "tau_ilfannor_merchant_class_starship_kelshan_configuration": {
   "key": "tau_ilfannor_merchant_class_starship_kelshan_configuration",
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
   "boardingValueMultiplier": 0.5
  },
  "tau_kirqath_defender_class_starship": {
   "key": "tau_kirqath_defender_class_starship",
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
   "boardingValueMultiplier": 0.5
  },
  "tau_sketherqan_messenger_class_starship": {
   "key": "tau_sketherqan_messenger_class_starship",
   "name": "SKETHER’QAN (MESSENGER) CLASS STARSHIP",
   "short": "SKETHER’QAN (MESSENGER)",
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
   "special": "• The Messenger is an exception to normal Escort rules as it is not always deployed in squadrons, and can function independently. • The Skether’qan is equipped with a Tracking System."
  },
  "tau_kassl_orca_gunship": {
   "key": "tau_kassl_orca_gunship",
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
   "special": "• You may not have more Orcas than the gravitic hook capacity of the fleet. Each Orca costs 25 points as much of their cost is included in the value of the parent ship. • Orcas are transported to battle on gravitic hooks. However, this has no effect in game terms – Orcas do not start a game attached to their parent ship, and can never be docked during a game. Likewise, the number of gravitic hooks is unimportant when calculating victory points (your opponent does not get VPs for surviving orcas just because there aren’t enough gravitic hooks to notionally transport them to safety)."
  },
  "tau_ores_elleath_custodian_class_battleship": {
   "key": "tau_ores_elleath_custodian_class_battleship",
   "name": "OR’ES EL’LEATH (CUSTODIAN) CLASS BATTLESHIP",
   "short": "OR’ES EL’LEATH (CUSTODIAN)",
   "type": "Battleship",
   "faction": "tau",
   "points": 330,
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
   "special": "• The gravitic hooks of Custodian battleships are enclosed in a single shrouded, hangar- type enclosure specifically designed for Kir’la (Warden) gunships and are unsuitable for the transport of or to count for other escort types. • Custodian battleships cannot undergo Come To New Heading special orders. • Custodian battleships are equipped with a deflector that raises its prow armour to 6+. This is disabled whenever the vessel suffers a prow critical hit (repairable normally). • The Custodian has an integrated Tracking System coupled to an extremely sophisticated sensor suite. It has a range of 20 cm (instead of 10 cm)."
  },
  "tau_larshivre_protector_class_cruiser_tolku_configuration": {
   "key": "tau_larshivre_protector_class_cruiser_tolku_configuration",
   "name": "LAR’SHI’VRE (PROTECTOR) CLASS CRUISER — T’OLKU CONFIGURATION",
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
    "page": 470,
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
     "fp": 6
    },
    {
     "id": "w3",
     "name": "Port ion cannon",
     "fi": "Port ion cannon",
     "type": "lance",
     "loc": "port",
     "arc": "LF",
     "aw": 3,
     "range": 30,
     "str": 1
    },
    {
     "id": "w4",
     "name": "Starboard ion cannon",
     "fi": "Starboard ion cannon",
     "type": "lance",
     "loc": "starboard",
     "arc": "FR",
     "aw": 4,
     "range": 30,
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
   "special": "• All Protector class cruisers are equipped with a deflector that raises its prow armour to 6+. This is disabled whenever the vessel suffers a prow critical hit (repairable normally). • Long-range ion cannons are a recent development; T’olku configuration Protectors must outnumber those of the Vior’la configuration in a Tau fleet."
  },
  "tau_ilporrui_emissary_class_envoy_ship_dalyth_configuration": {
   "key": "tau_ilporrui_emissary_class_envoy_ship_dalyth_configuration",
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
   "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort."
  },
  "tau_kirshasvre_castellan_class_escort": {
   "key": "tau_kirshasvre_castellan_class_escort",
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
   "special": "• This vessel may squadron with any other Tau escorts normally except Orcas (max. six per squadron), but those in a squadron with Wardens may not also be with any other escort type."
  },
  "tau_kirla_warden_class_gunship": {
   "key": "tau_kirla_warden_class_gunship",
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
   "special": "• Any Tau fleet may bring Wardens to battle on gravitic hooks instead of Orcas. • Any ship equipped with Wardens can only be equipped with Wardens and may not have other hook-transported escorts. • These then form an independent squadron in all respects (including separate leadership), as they are Kor’or’vesh vessels and not necessarily related to the parent vessel transporting them. They may squadron with Castellan escorts in the fleet if present (max. six per squadron) but not with any other escort types."
  },
  "tau_ilemaar_courier_class_merchant_transport": {
   "key": "tau_ilemaar_courier_class_merchant_transport",
   "name": "IL’EMAAR (COURIER) CLASS MERCHANT TRANSPORT",
   "short": "IL’EMAAR (COURIER)",
   "type": "Escort",
   "faction": "tau",
   "points": 0,
   "speed": 20,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 476,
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
     "range": 30,
     "fp": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• Il’Emaar merchant transports support the Kor’vattra in a variety of missions but are usually crewed by more junior members of the Kor-caste. They have a -1 modifier when determining base leadership. • These vessels are reserved for scenarios that require transports, for which they have the value of a full transport or two assault points."
  },
  "tau_kor_caste_orbital_city": {
   "key": "tau_kor_caste_orbital_city",
   "name": "KOR CASTE ORBITAL CITY",
   "short": "KOR CASTE ORBITAL CITY",
   "type": "Defence",
   "faction": "tau",
   "points": 150,
   "speed": 0,
   "turn": 0,
   "shields": 3,
   "hits": 10,
   "turrets": 4,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 478,
    "fleet": "TAU",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Railgun battery",
     "fi": "Railgun battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 0,
     "range": 45,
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
      "barracuda",
      "manta"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 3
   },
   "boardingValueMultiplier": 0.5,
   "tracking": 10,
   "special": "• Like many deep-space way-stations, Tau Orbital Cities are equipped with comprehensive sensor and communication suites with a high degree of automation. They are equipped with a Tracking System. • Orcas and Wardens assigned to guard an Orbital City have a base leadership of 7 and cannot squadron with other escorts."
  },
  "tau_security_orbital": {
   "key": "tau_security_orbital",
   "name": "SECURITY ORBITAL",
   "short": "SECURITY ORBITAL",
   "type": "Defence",
   "faction": "tau",
   "points": 50,
   "speed": 0,
   "turn": 0,
   "shields": 1,
   "hits": 4,
   "turrets": 4,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 479,
    "fleet": "TAU",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Railgun battery",
     "fi": "Railgun battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 0,
     "range": 45,
     "fp": 4
    },
    {
     "id": "w1",
     "name": "Ion cannon",
     "fi": "Ion cannon",
     "type": "lance",
     "loc": "hull",
     "arc": "ALL",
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
   "tracking": 10,
   "special": "• Like many deep-space way-stations, Tau Security Orbitals are equipped with comprehensive sensor and communication suites with a high degree of automation. They are equipped with a Tracking System."
  },
  "tau_orbitals": {
   "key": "tau_orbitals",
   "name": "ORBITALS",
   "short": "ORBITALS",
   "type": "Defence",
   "faction": "tau",
   "points": 0,
   "speed": 0,
   "turn": 0,
   "shields": 1,
   "hits": 4,
   "turrets": 2,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 480,
    "fleet": "TAU",
    "turretLabel": "TURRETS"
   },
   "configurable": true,
   "weapons": [
    {
     "id": "w0",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 0,
     "bays": 1,
     "craft": [
      "barracuda",
      "manta"
     ]
    },
    {
     "id": "w1",
     "name": "Railgun battery",
     "fi": "Railgun battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 2,
     "range": 45,
     "fp": 3
    },
    {
     "id": "w2",
     "name": "Ion cannon",
     "fi": "Ion cannon",
     "type": "lance",
     "loc": "hull",
     "arc": "ALL",
     "aw": 3,
     "range": 30,
     "str": 1
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "boardingValueMultiplier": 0.5,
   "special": "• A core module supplies the command, communication, energy and sensor facilities for an array along with habitats for all key staff. A core module and all its ancillary modules are treated as one model for game purposes. • Normally individual orbital modules are assembled into arrays of up to five. The first module must be the core module and no more than four other modules can be added. An Orbital costs its core plus the sum of all added modules. • Each security module adds +1 turret to the Core module. • Each security module includes one of the defence systems below, at the points cost shown. • Orcas and Wardens assigned to guard an Orbital have a base leadership of 7 and cannot squadron with other escorts. • Up to four modules in all: security, manufacturing & research and habitat modules, each bought below (J171)."
  },
  "tau_waystation": {
   "key": "tau_waystation",
   "name": "WAYSTATION",
   "short": "WAYSTATION",
   "type": "Defence",
   "faction": "tau",
   "points": 0,
   "speed": 0,
   "turn": 0,
   "shields": 1,
   "hits": 4,
   "turrets": 3,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 481,
    "fleet": "TAU",
    "turretLabel": "TURRETS"
   },
   "configurable": true,
   "weapons": [
    {
     "id": "w0",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 0,
     "bays": 1,
     "craft": [
      "barracuda",
      "manta"
     ]
    },
    {
     "id": "w1",
     "name": "Railgun battery",
     "fi": "Railgun battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 2,
     "range": 45,
     "fp": 3
    },
    {
     "id": "w2",
     "name": "Ion cannon",
     "fi": "Ion cannon",
     "type": "lance",
     "loc": "hull",
     "arc": "ALL",
     "aw": 3,
     "range": 30,
     "str": 1
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "boardingValueMultiplier": 0.5,
   "tracking": 10,
   "special": "• Tau Waystations can be used in any scenario where the Tau are defenders, even if planetary defences are not normally permitted. • Because of their immense data handling facilities they count as having tracking systems. • Orcas and Wardens assigned to guard a Waystation have a base leadership of 7 and cannot squadron with other escorts. • Choose one of the defence systems below. This defines the point cost for the waystation."
  },
  "demiurg_stronghold_commerce_vessel": {
   "key": "demiurg_stronghold_commerce_vessel",
   "name": "‘STRONGHOLD’ COMMERCE VESSEL",
   "short": "‘STRONGHOLD’ COMMERCE VESSEL",
   "type": "Battleship",
   "faction": "demiurg",
   "points": 350,
   "speed": 15,
   "turn": 45,
   "shields": 4,
   "hits": 10,
   "turrets": 4,
   "armour": {
    "front": 6,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 488,
    "fleet": "DEMIURG",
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
     "range": 30,
     "fp": 12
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
     "str": 3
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
     "str": 3
    },
    {
     "id": "w4",
     "name": "Prow weapons battery",
     "fi": "Prow weapons battery",
     "type": "battery",
     "loc": "prow",
     "arc": "F",
     "aw": 4,
     "range": 45,
     "fp": 14
    },
    {
     "id": "w5",
     "name": "Dorsal torpedo silos",
     "fi": "Dorsal torpedo silos",
     "type": "torpedo",
     "loc": "dorsal",
     "arc": "ALL",
     "aw": 6,
     "speed": 30,
     "str": 6
    },
    {
     "id": "w6",
     "name": "Dorsal launch bays",
     "fi": "Dorsal launch bays",
     "type": "bay",
     "loc": "dorsal",
     "aw": 7,
     "bays": 3,
     "craft": [
      "fighter",
      "bomber",
      "assault"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• Demiurg Stronghold class ships are heavily automated and count their Ld value as 10 at the start of the battle. The Stronghold's Ld will drop by -1 for each point of damage it suffers, but its Ld value will not drop any further than 5. • Bridge smashed critical hits will not inflict additional Leadership loss on a Demiurg ship, but instead cause an extra point of damage (and possible attendant Ld loss) on the vessel. • A Stronghold class vessel is worth 350 Victory points normally but in a pure Demiurg fleet or one fighting against Orks it is worth 400 Victory points instead to reflect its extra determination. This does not affect its starting point cost. • Demiurg ‘Stronghold’ class vessels cannot employ Come to New Heading orders."
  },
  "demiurg_bastion_commerce_vessel": {
   "key": "demiurg_bastion_commerce_vessel",
   "name": "‘BASTION’ COMMERCE VESSEL",
   "short": "‘BASTION’ COMMERCE VESSEL",
   "type": "Cruiser",
   "faction": "demiurg",
   "points": 255,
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
    "page": 489,
    "fleet": "DEMIURG",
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
     "arc": "F",
     "aw": 4,
     "range": 45,
     "fp": 8
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• Demiurg Bastion class ships are heavily automated and count their Ld value as 9 at the start of the battle. The Bastion’s Ld will drop by -1 for each point of damage the Bastion suffers, but its Ld value will not drop any further than 5. • Bridge smashed critical hits will not inflict additional Leadership loss on a Demiurg ship, but instead cause an extra point of damage (and possible attendant Ld loss) on the vessel. • A Bastion class vessel is worth 255 Victory points normally but in a pure Demiurg fleet or one fighting against Orks it is worth 300 Victory points instead to reflect its extra determination. This does not affect its starting point cost. • Demiurg ‘Bastion’ class vessels cannot employ Come to New Heading orders. • The dorsal launch bays may launch either attack craft or torpedoes if reloaded but may not launch both attack craft and torpedoes in the same turn."
  },
  "demiurg_citadel_commerce_vessel": {
   "key": "demiurg_citadel_commerce_vessel",
   "name": "‘CITADEL’ COMMERCE VESSEL",
   "short": "‘CITADEL’ COMMERCE VESSEL",
   "type": "Cruiser",
   "faction": "demiurg",
   "points": 185,
   "speed": 20,
   "turn": 45,
   "shields": 2,
   "hits": 6,
   "turrets": 3,
   "armour": {
    "front": 6,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 490,
    "fleet": "DEMIURG",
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
     "arc": "F",
     "aw": 2,
     "range": 45,
     "fp": 8
    },
    {
     "id": "w3",
     "name": "Dorsal torpedo silos",
     "fi": "Dorsal torpedo silos",
     "type": "torpedo",
     "loc": "dorsal",
     "arc": "ALL",
     "aw": 4,
     "speed": 30,
     "str": 4
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• Demiurg Citadel class ships are heavily automated and count their Ld value as 9 at the start of the battle. The Citadel’s Ld will drop by -1 for each point of damage it suffers, but its Ld value will not drop any further than 5. • Bridge smashed critical hits will not inflict additional Leadership loss on a Demiurg ship, but instead cause an extra point of damage (and possible attendant Ld loss) on the vessel. • A Citadel class vessel is worth 185 Victory points normally but in a pure Demiurg fleet or one fighting against Orks it is worth 200 Victory points instead to reflect its extra determination. This does not affect its starting point cost. • Demiurg ‘Citadel’ class vessels cannot employ Come to New Heading special orders."
  },
  "nicassar_dhow": {
   "key": "nicassar_dhow",
   "name": "DHOW",
   "short": "DHOW",
   "type": "Escort",
   "faction": "nicassar",
   "points": 45,
   "speed": 20,
   "turn": 180,
   "shields": 2,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 491,
    "fleet": "NICASSAR",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Port railgun battery",
     "fi": "Port railgun battery",
     "type": "battery",
     "loc": "port",
     "arc": "L",
     "aw": 0,
     "range": 30,
     "fp": 3
    },
    {
     "id": "w1",
     "name": "Starboard railgun battery",
     "fi": "Starboard railgun battery",
     "type": "battery",
     "loc": "starboard",
     "arc": "R",
     "aw": 1,
     "range": 30,
     "fp": 3
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• Tau fleets may bring Dhows to battle on gravitic hooks instead of Orcas. Any ship equipped with Dhows can only be equipped with Dhows and may not have Orcas. These then form a squadron separate of their parent ship. • Their Leadership is the same as their parent ship +1 as the Nicassar are natural spacefarers."
  },
  "nicassar_caravan": {
   "key": "nicassar_caravan",
   "name": "CARAVAN",
   "short": "CARAVAN",
   "type": "Defence",
   "faction": "nicassar",
   "points": 200,
   "speed": 10,
   "turn": 180,
   "moveMode": "omni",
   "freeTurn": true,
   "noSecondMove": true,
   "fixedMove": 10,
   "noCnh": true,
   "noBr": true,
   "noAaf": true,
   "noSpeedLoss": true,
   "catastrophicMode": "blast4",
   "shields": 4,
   "hits": 8,
   "turrets": 6,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 492,
    "fleet": "NICASSAR",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Railgun battery",
     "fi": "Railgun battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 0,
     "range": 30,
     "fp": 10
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• Their point cost and profile above reflects a slightly modified Nicassar Rig and four Dhows. Nicassar Caravans are ponderously slow, but like their individual Dhows, they are surprisingly manoeuvrable. • A Nicassar Caravan moves 10 cm in any direction during the movement phase, no more, no less. • It is not slowed down by blast markers, celestial phenomena or being crippled. • Cannot take Burn Retros, Come To New Heading or All Ahead Full special orders. • Nicassar Caravans have +1 Leadership (max. 10)."
  },
  "nicassar_rig": {
   "key": "nicassar_rig",
   "name": "RIG",
   "short": "RIG",
   "type": "Defence",
   "faction": "nicassar",
   "points": 40,
   "speed": 0,
   "turn": 0,
   "shields": 1,
   "hits": 4,
   "turrets": 6,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 493,
    "fleet": "NICASSAR",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• For every Nicassar Rig in the fleet, four Dhows must be purchased. Their gravitic hooks count toward the number of Dhows in the fleet and cannot be used on any other escort type."
  },
  "kroot_warsphere": {
   "key": "kroot_warsphere",
   "name": "WARSPHERE",
   "short": "WARSPHERE",
   "type": "Defence",
   "faction": "kroot",
   "points": 145,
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
   "shields": 2,
   "hits": 10,
   "turrets": 3,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 494,
    "fleet": "KROOT",
    "turretLabel": "TURRETS"
   },
   "configurable": true,
   "weapons": [
    {
     "id": "w0",
     "name": "Weapons battery",
     "fi": "Weapons battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 0,
     "range": 30,
     "fp": 12
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "special": "• Kroot Warspheres have powerful engines firing in all direction, and this, coupled with the unique, spherical designs of their ships means no command check is needed for All Ahead Full special orders. • During planetary assaults, Kroot Warspheres cannot return to flight during a battle once they have landed. However, they are not destroyed and only count as disengaged for purposes of victory points. • The Kroot approach spacefaring with an innate sense bereft of the technological advances so keenly sought by other races. When the Damocles Crusade revealed shortcomings in the Warsphere compared to Imperial starships, the Kroot adapted simply by constructing larger Warspheres."
  },
  "defences_ramilies_class_star_fort": {
   "key": "defences_ramilies_class_star_fort",
   "name": "RAMILIES CLASS STAR FORT",
   "short": "RAMILIES",
   "type": "Defence",
   "faction": "defences",
   "points": 875,
   "speed": 0,
   "turn": 0,
   "shields": 4,
   "hits": 12,
   "turrets": 4,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 500,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "range": 60,
     "fp": 12
    },
    {
     "id": "w1",
     "name": "Lance battery",
     "fi": "Lance battery",
     "type": "lance",
     "loc": "hull",
     "arc": "LFR",
     "aw": 1,
     "range": 60,
     "str": 5
    },
    {
     "id": "w2",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 2,
     "bays": 4,
     "craft": [
      "fighter",
      "bomber"
     ]
    },
    {
     "id": "w3",
     "name": "Weapons battery",
     "fi": "Weapons battery",
     "type": "battery",
     "loc": "hull",
     "arc": "ALL",
     "aw": 3,
     "range": 45,
     "fp": 4
    },
    {
     "id": "w4",
     "name": "Torpedo silos",
     "fi": "Torpedo silos",
     "type": "torpedo",
     "loc": "hull",
     "arc": "ALL",
     "aw": 4,
     "speed": 30,
     "str": 9
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 4
   },
   "special": "• Availability: The Ramilies is available to Imperial and Chaos Fleets, subject to the rules below. • Deployment & Scenarios: A Ramilies can be deployed as an orbital defence or, in appropriate scenarios such as Planetary Assault, Exterminatus, Surprise Attack, or Hunter, Prey as a replacement for a planet. In such scenarios orbital defences may be sited within 30 cm of a Ramilies class star fort. A Ramilies is bought from the fleet’s points, rather than defences to represent its rarity and importance. Ramilies may only be used by prior agreement in competitive games (it’s unlikely to be ambushing you in the middle of a fleet engagement after all), but can prove to be a good ‘surprising find’ for players in Umpired scenarios."
  },
  "defences_blackstone_fortress": {
   "key": "defences_blackstone_fortress",
   "name": "BLACKSTONE FORTRESS",
   "short": "BLACKSTONE FORTRESS",
   "type": "Defence",
   "faction": "defences",
   "points": 400,
   "speed": 0,
   "turn": 0,
   "shields": 6,
   "hits": 16,
   "turrets": 6,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 506,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "arc": "ALL",
     "aw": 0,
     "range": 60,
     "fp": 20
    },
    {
     "id": "w1",
     "name": "Lance battery",
     "fi": "Lance battery",
     "type": "lance",
     "loc": "hull",
     "arc": "ALL",
     "aw": 1,
     "range": 60,
     "str": 4
    },
    {
     "id": "w2",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 2,
     "bays": 8,
     "craft": [
      "fighter",
      "bomber"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 6
   }
  },
  "defences_space_station": {
   "key": "defences_space_station",
   "name": "SPACE STATION",
   "short": "SPACE STATION",
   "type": "Defence",
   "faction": "defences",
   "points": 150,
   "speed": 0,
   "turn": 0,
   "shields": 2,
   "hits": 8,
   "turrets": 4,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 507,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "arc": "ALL",
     "aw": 0,
     "range": 60,
     "fp": 12
    },
    {
     "id": "w1",
     "name": "Lance battery",
     "fi": "Lance battery",
     "type": "lance",
     "loc": "hull",
     "arc": "ALL",
     "aw": 1,
     "range": 30,
     "str": 3
    },
    {
     "id": "w2",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 2,
     "bays": 4,
     "craft": [
      "fighter",
      "bomber"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   }
  },
  "defences_orbital_dock": {
   "key": "defences_orbital_dock",
   "name": "ORBITAL DOCK",
   "short": "ORBITAL DOCK",
   "type": "Defence",
   "faction": "defences",
   "points": 90,
   "speed": 0,
   "turn": 0,
   "shields": 2,
   "hits": 6,
   "turrets": 3,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 508,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "arc": "ALL",
     "aw": 0,
     "range": 30,
     "fp": 4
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
      "fighter",
      "bomber"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   }
  },
  "defences_orbital_defence_laser_platform": {
   "key": "defences_orbital_defence_laser_platform",
   "name": "ORBITAL DEFENCE LASER PLATFORM",
   "short": "ORBITAL DEFENCE LASER PLATFORM",
   "type": "Defence",
   "faction": "defences",
   "points": 30,
   "speed": 0,
   "turn": 0,
   "shields": 1,
   "hits": 1,
   "turrets": 2,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 509,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "arc": "ALL",
     "aw": 0,
     "range": 30,
     "str": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   }
  },
  "defences_orbital_torpedo_launcher": {
   "key": "defences_orbital_torpedo_launcher",
   "name": "ORBITAL TORPEDO LAUNCHER",
   "short": "ORBITAL TORPEDO LAUNCHER",
   "type": "Defence",
   "faction": "defences",
   "points": 30,
   "speed": 0,
   "turn": 0,
   "shields": 1,
   "hits": 1,
   "turrets": 2,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 510,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "arc": "ALL",
     "aw": 0,
     "speed": 30,
     "str": 6
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   }
  },
  "defences_orbital_weapons_platform": {
   "key": "defences_orbital_weapons_platform",
   "name": "ORBITAL WEAPONS PLATFORM",
   "short": "ORBITAL WEAPONS PLATFORM",
   "type": "Defence",
   "faction": "defences",
   "points": 30,
   "speed": 0,
   "turn": 0,
   "shields": 1,
   "hits": 1,
   "turrets": 2,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 511,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "arc": "ALL",
     "aw": 0,
     "range": 60,
     "fp": 6
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   }
  },
  "defences_defence_monitor": {
   "key": "defences_defence_monitor",
   "name": "DEFENCE MONITOR",
   "short": "DEFENCE MONITOR",
   "type": "Escort",
   "faction": "defences",
   "points": 60,
   "speed": 10,
   "turn": 45,
   "shields": 2,
   "hits": 1,
   "turrets": 2,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 514,
    "fleet": "HIGH ORBIT DEFENCES",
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
     "fp": 8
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
    "shields": 2
   }
  },
  "defences_system_ship": {
   "key": "defences_system_ship",
   "name": "SYSTEM SHIP",
   "short": "SYSTEM SHIP",
   "type": "Escort",
   "faction": "defences",
   "points": 20,
   "speed": 15,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 515,
    "fleet": "HIGH ORBIT DEFENCES",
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
   }
  },
  "defences_fire_ship": {
   "key": "defences_fire_ship",
   "name": "FIRE SHIP",
   "short": "FIRE SHIP",
   "type": "Escort",
   "faction": "defences",
   "points": 10,
   "speed": 15,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 516,
    "fleet": "HIGH ORBIT DEFENCES",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• The controlling player can detonate a fire ship at any point in its movement phase, inflicting D3 Fire critical hits on every ship within 3D6 cm. As with any escort suffering a critical hit, escorts within the fire ship's blast will be automatically destroyed, as are any Ordnance markers. Remove the detonated fire ship and put a Blast marker in its place."
  },
  "defences_air_base": {
   "key": "defences_air_base",
   "name": "AIR BASE",
   "short": "AIR BASE",
   "type": "Ground",
   "faction": "defences",
   "points": 20,
   "speed": 0,
   "turn": 0,
   "shields": 0,
   "hits": 1,
   "turrets": 2,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": 517,
    "fleet": "LOW ORBIT DEFENCES",
    "turretLabel": "TURRETS"
   },
   "configurable": false,
   "weapons": [
    {
     "id": "w0",
     "name": "Launch bays",
     "fi": "Launch bays",
     "type": "bay",
     "loc": "hull",
     "aw": 0,
     "bays": 4,
     "craft": [
      "fighter",
      "bomber"
     ]
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 0
   }
  },
  "additional_escort_carrier": {
   "key": "additional_escort_carrier",
   "name": "ESCORT CARRIER",
   "short": "ESCORT CARRIER",
   "type": "Escort",
   "faction": "additional",
   "points": 60,
   "speed": 15,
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
    "page": 521,
    "fleet": "ADDITIONAL VESSELS",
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
     "bays": 1,
     "craft": [
      "fighter",
      "bomber"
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
      "fighter",
      "bomber"
     ]
    },
    {
     "id": "w2",
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 2,
     "range": 15,
     "fp": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 1
   },
   "special": "• Escort carriers do not count as freighters for victory conditions. • They make Reload Ordnance checks at -1 Ld."
  },
  "additional_q_ship": {
   "key": "additional_q_ship",
   "name": "Q-SHIP",
   "short": "Q-SHIP",
   "type": "Escort",
   "faction": "additional",
   "points": 60,
   "speed": 15,
   "turn": 45,
   "shields": 2,
   "hits": 1,
   "turrets": 2,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 522,
    "fleet": "ADDITIONAL VESSELS",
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
    "shields": 2
   },
   "special": "• Q-ships are not declared as such when deployed onto the table; the owning player must write down which freighters are Q-ships at the start of the game. The owning player may reveal the ship as a Q-ship at any time during the game; it is, obviously, also revealed as a Q-ship if it is hit twice by enemy fire (thus producing two blast markers.) It is permissible for the owning player to ‘hold back’ one of his Turrets if the Q-ship is attacked by enemy attack craft (to avoid revealing it), but this is a dangerous gamble. • Q-ships do not count as freighters for victory conditions, as they have no transport capacity."
  },
  "additional_armed_freighter": {
   "key": "additional_armed_freighter",
   "name": "ARMED FREIGHTER",
   "short": "ARMED FREIGHTER",
   "type": "Escort",
   "faction": "additional",
   "points": 20,
   "speed": 15,
   "turn": 45,
   "shields": 1,
   "hits": 1,
   "turrets": 1,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 523,
    "fleet": "ADDITIONAL VESSELS",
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
   "special": "• An armed freighter reduces its cargo capacity to carry bigger guns and reactors; it therefore counts as only half a freighter in scenarios that involve them. Round fractions down at the end of the game; therefore, if only one armed freighter and nothing else escapes a Convoy scenario, you lose."
  },
  "additional_heavy_transport": {
   "key": "additional_heavy_transport",
   "name": "HEAVY TRANSPORT",
   "short": "HEAVY TRANSPORT",
   "type": "Cruiser",
   "faction": "additional",
   "points": 0,
   "speed": 15,
   "turn": 45,
   "shields": 2,
   "hits": 6,
   "turrets": 2,
   "armour": {
    "front": 5,
    "side": 5,
    "rear": 5
   },
   "source": {
    "page": 524,
    "fleet": "ADDITIONAL VESSELS",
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
     "range": 15,
     "fp": 3
    },
    {
     "id": "w1",
     "name": "Starboard weapons battery",
     "fi": "Starboard weapons battery",
     "type": "battery",
     "loc": "starboard",
     "arc": "R",
     "aw": 1,
     "range": 15,
     "fp": 3
    },
    {
     "id": "w2",
     "name": "Dorsal weapons battery",
     "fi": "Dorsal weapons battery",
     "type": "battery",
     "loc": "dorsal",
     "arc": "LFR",
     "aw": 2,
     "range": 15,
     "fp": 2
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   }
  },
  "defences_defence_laser_silo": {
   "key": "defences_defence_laser_silo",
   "name": "DEFENCE LASER SILO",
   "short": "DEFENCE LASER SILO",
   "type": "Ground",
   "faction": "defences",
   "points": 15,
   "speed": 0,
   "turn": 0,
   "shields": 0,
   "hits": 1,
   "turrets": 0,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": null,
    "fleet": "LOW ORBIT DEFENCES",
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
     "arc": "F",
     "aw": 0,
     "range": 60,
     "str": 3
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 0
   }
  },
  "defences_missile_silo": {
   "key": "defences_missile_silo",
   "name": "MISSILE SILO",
   "short": "MISSILE SILO",
   "type": "Ground",
   "faction": "defences",
   "points": 5,
   "speed": 0,
   "turn": 0,
   "shields": 0,
   "hits": 1,
   "turrets": 0,
   "armour": {
    "front": 6,
    "side": 6,
    "rear": 6
   },
   "source": {
    "page": null,
    "fleet": "LOW ORBIT DEFENCES",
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
     "str": 6
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 0
   }
  },
  "tau_galleath_explorer_class_starship_borkan_mk_xxiv_configuration": {
   "key": "tau_galleath_explorer_class_starship_borkan_mk_xxiv_configuration",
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
   "special": "• To equip a Gal’leath class vessel with a gravitic launcher requires the replacement of one segment of launch bays with additional stowage for the drone guided missiles, reducing the vessel’s launch capacity."
  },
  "tau_larshi_hero_class_starship_tolku_configuration": {
   "key": "tau_larshi_hero_class_starship_tolku_configuration",
   "name": "LAR’SHI (HERO) CLASS STARSHIP — T’OLKU CONFIGURATION",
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
     "name": "Port Railgun battery",
     "fi": "Port Railgun battery",
     "type": "battery",
     "loc": "port",
     "arc": "LF",
     "aw": 4,
     "range": 45,
     "fp": 4
    },
    {
     "id": "w5",
     "name": "Starboard Railgun battery",
     "fi": "Starboard Railgun battery",
     "type": "battery",
     "loc": "starboard",
     "arc": "FR",
     "aw": 5,
     "range": 45,
     "fp": 4
    }
   ],
   "defence": {
    "kind": "shields",
    "shields": 2
   },
   "boardingValueMultiplier": 0.5,
   "special": "• All Lar’shi class vessels are fitted with a prow deflector to raise their frontal armour to 6. This is disabled if the ship suffers a Prow critical hit."
  },
  "tau_ilfannor_merchant_class_starship_dalyth_configuration": {
   "key": "tau_ilfannor_merchant_class_starship_dalyth_configuration",
   "name": "IL’FANNOR (MERCHANT) CLASS STARSHIP — DAL’YTH CONFIGURATION",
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
   "boardingValueMultiplier": 0.5
  },
  "tau_larshivre_protector_class_cruiser_viorla_configuration": {
   "key": "tau_larshivre_protector_class_cruiser_viorla_configuration",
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
   "special": "• All Protector class cruisers are equipped with a deflector that raises its prow armour to 6+. This is disabled whenever the vessel suffers a prow critical hit (repairable normally). • Long-range ion cannons are a recent development; T’olku configuration Protectors must outnumber those of the Vior’la configuration in a Tau fleet."
  },
  "tau_ilporrui_emissary_class_envoy_ship_borkan_configuration": {
   "key": "tau_ilporrui_emissary_class_envoy_ship_borkan_configuration",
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
   "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort."
  },
  "tau_ilporrui_emissary_class_envoy_ship_sacea_configuration": {
   "key": "tau_ilporrui_emissary_class_envoy_ship_sacea_configuration",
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
   "special": "• A large number of Il’Porrui vessels were equipped with specialized gravitic hooks for supporting Kir’la “Warden” gunships so that it may have a form of escort on long-range emissary missions. These gravitic hooks are specially designed for Wardens and cannot be used to tow or count for any other kind of escort."
  }
 },
 "meta": {
  "generated": 174,
  "byFaction": {
   "imperial": 34,
   "spacemarines": 7,
   "admech": 1,
   "inquisition": 4,
   "roguetraders": 12,
   "chaos": 27,
   "eldar": 15,
   "darkeldar": 2,
   "ork": 16,
   "necron": 5,
   "tyranid": 5,
   "tau": 22,
   "demiurg": 3,
   "nicassar": 3,
   "kroot": 1,
   "defences": 13,
   "additional": 4
  }
 }
};
