# -*- coding: utf-8 -*-
"""Assembles bfg_data.json: ship profiles + fleet lists + list rules that can be
checked by machine.

Rules are tied to the list's OWN sections ('Battleships', 'Cruisers', 'KROOZERS'),
not to the ships' TYPE field: in the book e.g. a 'heavy cruiser' has the stats of a
'Cruiser', so counting by the type field would give wrong results.

Run order:  extract.py -> lists.py -> build_data.py

The pipeline itself is the package data_pipeline/, one module per stage in
the order of its STAGES. A stage does its work when it is imported;
--prove-guard is read by the last one, output.
"""
import importlib, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from data_pipeline import STAGES
for stage in STAGES:
    importlib.import_module("data_pipeline." + stage)
