"""The data pipeline, one module per stage. build_data.py runs them in this
order; a stage imports what it uses from the ones before it."""
STAGES = ["inputs", "ships", "weapon_menu", "rule_detectors", "section_guard", "page_refs", "row_classes", "row_texts", "profile_types", "inquisition_allies", "races", "special_rows", "defences", "section_kinds", "chapters_marks", "output"]
