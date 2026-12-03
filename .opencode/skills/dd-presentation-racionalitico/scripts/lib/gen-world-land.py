#!/usr/bin/env python3
"""Genera world-land.mjs desde Natural Earth 110m land.

Uso:
    python3 gen-world-land.py [ruta/al/ne_110m_land.geojson]

Si no se pasa un archivo, descarga el GeoJSON de Natural Earth. El resultado
se escribe junto a este script y queda listo para el renderer `map`.
"""

import json
import math
import sys
import urllib.request
from pathlib import Path

URL = (
    "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/"
    "master/geojson/ne_110m_land.geojson"
)
HERE = Path(__file__).resolve().parent
OUT = HERE / "world-land.mjs"

W, H = 1000, 420
LON0, LON1 = -180, 180
LAT_TOP, LAT_BOT = 84, -58
SX = W / (LON1 - LON0)
SY = H / (LAT_TOP - LAT_BOT)


def rings_of(geometry):
    if geometry["type"] == "Polygon":
        return geometry["coordinates"]
    out = []
    for polygon in geometry["coordinates"]:
        out.extend(polygon)
    return out


def perpendicular(point, a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    den = dx * dx + dy * dy
    if den == 0:
        return math.dist(point, a)
    t = max(0, min(1, ((point[0] - a[0]) * dx + (point[1] - a[1]) * dy) / den))
    return math.dist(point, (a[0] + t * dx, a[1] + t * dy))


def douglas_peucker(points, epsilon):
    if len(points) < 3:
        return points
    dmax, index = 0, 0
    for i in range(1, len(points) - 1):
        distance = perpendicular(points[i], points[0], points[-1])
        if distance > dmax:
            dmax, index = distance, i
    if dmax <= epsilon:
        return [points[0], points[-1]]
    left = douglas_peucker(points[: index + 1], epsilon)[:-1]
    right = douglas_peucker(points[index:], epsilon)
    return left + right


def main():
    if len(sys.argv) > 1:
        data = json.loads(Path(sys.argv[1]).read_text())
    else:
        with urllib.request.urlopen(URL) as response:
            data = json.load(response)

    paths = []
    for feature in data["features"]:
        for ring in rings_of(feature["geometry"]):
            # Antártida: queda fuera del encuadre del mapa.
            if max(point[1] for point in ring) < -55:
                continue
            closed = ring[:-1] if ring[0] == ring[-1] else ring
            simplified = douglas_peucker(closed + [closed[0]], 0.3)
            if simplified and simplified[0] == simplified[-1]:
                simplified = simplified[:-1]
            if len(simplified) < 4:
                continue
            projected = [
                ((lon - LON0) * SX, (LAT_TOP - lat) * SY) for lon, lat in simplified
            ]
            commands, previous = [], None
            for x, y in projected:
                x, y = round(x, 1), round(y, 1)
                if (x, y) == previous:
                    continue
                commands.append(f"{x:.1f} {y:.1f}")
                previous = (x, y)
            if len(commands) < 4:
                continue
            paths.append("M" + "L".join(commands) + "Z")

    lines = ["  " + json.dumps(path) + "," for path in paths]
    OUT.write_text(
        """/**
 * world-land.mjs — Contornos de tierra (Natural Earth 110m, dominio público)
 * proyectados a un mapa equirectangular para las láminas de la skill.
 *
 * Fuente: ne_110m_land.geojson · Natural Earth (public domain).
 * Proyección: x = (lon + 180) / 360 * 1000 · y = (84 - lat) / 142 * 420.
 * Simplificado con Douglas–Peucker (ε = 0.3°) para mantener el HTML liviano.
 * Antártida excluida: queda fuera del encuadre del mapa.
 *
 * Generado con scripts/lib/gen-world-land.py; no editar a mano.
 */

export const WORLD_VIEW = {
  width: 1000,
  height: 420,
  lon0: -180,
  lon1: 180,
  latTop: 84,
  latBottom: -58,
};

export const WORLD_LAND_PATHS = [
"""
        + "\n".join(lines)
        + """
];

export function projectWorld(lon, lat) {
  return {
    x: ((lon - WORLD_VIEW.lon0) / (WORLD_VIEW.lon1 - WORLD_VIEW.lon0)) * WORLD_VIEW.width,
    y: ((WORLD_VIEW.latTop - lat) / (WORLD_VIEW.latTop - WORLD_VIEW.latBottom)) * WORLD_VIEW.height,
  };
}
"""
    )
    print(f"✔ {len(paths)} paths → {OUT}")


if __name__ == "__main__":
    main()
