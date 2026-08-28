"""Build the lightweight Iwate municipality map from MLIT source data.

Download the 2025 N03 GeoJSON into data/source/N03/ first, then run:
    python scripts/build_iwate_map.py

The command uses Mapshaper to dissolve the 8,224 source pieces into the 33
municipalities and simplify shared edges while keeping their actual geography.
"""

from pathlib import Path
import subprocess
import json
import os

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "data" / "source" / "N03" / "N03-20250101_03.geojson"
TARGET = ROOT / "assets" / "iwate-municipalities.geojson"

if not SOURCE.exists():
    raise SystemExit(f"Missing source data: {SOURCE}")

subprocess.run([
    "npx.cmd" if os.name == "nt" else "npx", "--yes", "mapshaper", str(SOURCE),
    "-dissolve", "N03_004",
    "-simplify", "3%", "keep-shapes",
    "-o", str(TARGET), "format=geojson",
], check=True)

data = json.loads(TARGET.read_text(encoding="utf-8"))
for feature in data["features"]:
    feature["properties"] = {"name": feature["properties"]["N03_004"]}
TARGET.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
