"""Create a no-JavaScript visual fallback for the Iwate municipality map.

The interactive map is still rendered from GeoJSON in app.js.  This file is
kept deliberately separate so the outline remains visible if the network is
slow, JavaScript is disabled, or a cached older script is being used.
"""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "iwate-municipalities.geojson"
TARGET = ROOT / "assets" / "iwate-municipalities.svg"
WIDTH, HEIGHT, PADDING = 420, 610, 11


def polygons(geometry: dict) -> list:
    return [geometry["coordinates"]] if geometry["type"] == "Polygon" else geometry["coordinates"]


def main() -> None:
    data = json.loads(SOURCE.read_text(encoding="utf-8"))
    points = [point for feature in data["features"] for polygon in polygons(feature["geometry"]) for ring in polygon for point in ring]
    xs, ys = [point[0] for point in points], [point[1] for point in points]
    min_x, max_x, min_y, max_y = min(xs), max(xs), min(ys), max(ys)
    scale = min((WIDTH - PADDING * 2) / (max_x - min_x), (HEIGHT - PADDING * 2) / (max_y - min_y))
    offset_x = (WIDTH - (max_x - min_x) * scale) / 2 - min_x * scale
    offset_y = (HEIGHT - (max_y - min_y) * scale) / 2 + max_y * scale

    def project(point: list[float]) -> tuple[float, float]:
        return point[0] * scale + offset_x, -point[1] * scale + offset_y

    def path_for(ring: list[list[float]]) -> str:
        coords = [project(point) for point in ring]
        return "M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in coords) + " Z"

    paths = []
    for feature in data["features"]:
        name = feature["properties"]["name"]
        d = " ".join(path_for(ring) for polygon in polygons(feature["geometry"]) for ring in polygon)
        paths.append(f'<path d="{d}"><title>{name}</title></path>')

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {WIDTH} {HEIGHT}" role="img" aria-labelledby="title desc">
  <title id="title">岩手県の市町村地図</title>
  <desc id="desc">岩手県の33市町村の境界を示した地図です。</desc>
  <g fill="#d7eae4" stroke="#fff" stroke-width="1.15">{"".join(paths)}</g>
</svg>\n'''
    TARGET.write_text(svg, encoding="utf-8")
    print(f"Wrote {TARGET.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
