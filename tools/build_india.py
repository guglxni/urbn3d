"""The land of the first page: India with its mountains, cut out along the border -> public/data/india/

  python tools/build_india.py WORK

WORK is a folder for downloads. INDIA.geojson in it is ne_10m_admin_0_countries_ind.geojson of Natural Earth: the borders as India draws them.
Heights are the terrain tiles on AWS, colours and the lights at night NASA's Blue and Black Marble.

land.bin   the surface and the cut along the border
land.webp  its colours
maps.webp  four grey pictures in one: how steep it is to the east and to the south, the lights at night, how open to the sky. In the sea the last
           one says how near the coast is. maps-small.webp is the same for phones
"""
import io
import json
import math
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import numpy as np
import shapely
from PIL import Image, ImageDraw
from shapely.geometry import Polygon, box, shape
from shapely.ops import unary_union

from columns import pack_corners, pack_shorts

ZOOM = 7
TILES = {
    'height': 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',
    'colour': 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/BlueMarble_NextGeneration/default/GoogleMapsCompatible_Level8/{z}/{y}/{x}.jpeg',
    'night': 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_Black_Marble/default/2016-01-01/GoogleMapsCompatible_Level8/{z}/{y}/{x}.png',
}
WEST, NORTH, EAST, SOUTH = 67.6, 37.5, 97.9, 6.2  # degrees
MIDDLE = (82.6, 22.0)  # longitude, latitude
SQUEEZE = math.cos(math.radians(22.5))  # a degree of longitude is shorter. One unit is a degree of latitude
SIZE = (1072, 1200)  # of the pictures
CELL = 0.115  # units: of the surface
COAST = 0.045  # units: how high the lowest land is
PEAK = 1.55  # units for 6000 metres
FLAT, SLOPE = 0.85, 1.6  # units around a city where the land is level, and where it is as it was


def tile_at(lon, lat):
    angle = np.radians(lat)
    return (lon + 180) / 360 * 2**ZOOM, (1 - np.log(np.tan(angle) + 1 / np.cos(angle)) / math.pi) / 2 * 2**ZOOM


def sheet_of(kind, work):
    """All tiles of a kind in one picture, and the first tile"""
    (west, north), (east, south) = tile_at(WEST, NORTH), tile_at(EAST, SOUTH)
    left, top = int(west), int(north)
    names = [(x, y) for x in range(left, int(east) + 1) for y in range(top, int(south) + 1)]
    (work / kind).mkdir(parents=True, exist_ok=True)

    def fetch(name):
        path = work / kind / f'{ZOOM}_{name[0]}_{name[1]}'
        if not path.exists():
            address = TILES[kind].format(z=ZOOM, x=name[0], y=name[1])
            request = urllib.request.Request(address, headers={'User-Agent': 'city-3d-builder/0.1'})
            for attempt in range(8):
                try:
                    path.write_bytes(urllib.request.urlopen(request, timeout=30).read())
                    break
                except OSError:
                    if attempt == 7:
                        raise
                    time.sleep(2 + 2 * attempt)
        return np.asarray(Image.open(io.BytesIO(path.read_bytes())).convert('RGB'))

    sheet = np.zeros(((int(south) + 1 - top) * 256, (int(east) + 1 - left) * 256, 3), np.uint8)
    with ThreadPoolExecutor(3) as pool:
        for (x, y), tile in zip(names, pool.map(fetch, names), strict=True):
            sheet[(y - top) * 256 : (y - top + 1) * 256, (x - left) * 256 : (x - left + 1) * 256] = tile
    return sheet.astype(np.float32), left, top


def sample(values, px, py):
    i, j = np.clip(px.astype(int), 0, values.shape[1] - 2), np.clip(py.astype(int), 0, values.shape[0] - 2)
    fx, fy = px - i, py - j
    if values.ndim == 3:
        fx, fy = fx[..., None], fy[..., None]
    upper = values[j, i] * (1 - fx) + values[j, i + 1] * fx
    return upper * (1 - fy) + (values[j + 1, i] * (1 - fx) + values[j + 1, i + 1] * fx) * fy


def blurred(values, radius):
    """Three times the mean of a square: as good as a real blur"""
    for _ in range(3):
        for axis in (0, 1):
            padded = np.concatenate([np.repeat(values.take([0], axis), radius + 1, axis), values, np.repeat(values.take([-1], axis), radius, axis)], axis)
            total = np.cumsum(padded, axis, dtype=np.float64)
            n = values.shape[axis]
            values = (total.take(range(2 * radius + 1, 2 * radius + 1 + n), axis) - total.take(range(n), axis)) / (2 * radius + 1)
    return values


def cities():
    for path in sorted(Path('cities').glob('*/city.json')):
        city = json.loads(path.read_text(encoding='utf-8'))
        if city.get('country', 'IN') == 'IN':
            yield path.parent.name, city['lon'], city['lat']


def main():
    work, out = Path(sys.argv[1]), Path('public/data/india')
    lon = np.linspace(WEST, EAST, SIZE[0], dtype=np.float64)
    lat = np.linspace(NORTH, SOUTH, SIZE[1], dtype=np.float64)
    lons, lats = np.meshgrid(lon, lat)

    def spread(kind):
        sheet, left, top = sheet_of(kind, work)
        x, y = tile_at(lons, lats)
        return sheet, (x - left) * 256, (y - top) * 256

    sheet, px, py = spread('height')
    metres = np.maximum(0, sample(blurred(sheet[..., 0] * 256 + sheet[..., 1] + sheet[..., 2] / 256 - 32768, 1), px, py))
    high = COAST + PEAK * (metres / 6000) ** 0.82
    for _, city_lon, city_lat in cities():
        away = np.hypot((lons - city_lon) * SQUEEZE, lats - city_lat)
        near = away < FLAT
        share = np.clip((away - FLAT) / (SLOPE - FLAT), 0, 1)
        high = high[near].mean() * (1 - share * share * (3 - 2 * share)) + high * share * share * (3 - 2 * share)

    # what lies outside the border is one plain grey, so the pictures stay small
    features = json.loads((work / 'india.geojson').read_text(encoding='utf-8'))['features']
    india = shape(next(f['geometry'] for f in features if f['properties']['ADMIN'] == 'India'))
    india = shapely.transform(india, lambda p: (p - MIDDLE) * (SQUEEZE, -1))
    pixel = lambda p: ((p[:, 0] / SQUEEZE + MIDDLE[0] - WEST) / (EAST - WEST) * (SIZE[0] - 1), (NORTH - MIDDLE[1] + p[:, 1]) / (NORTH - SOUTH) * (SIZE[1] - 1))

    def mask(margin):
        picture = Image.new('L', SIZE)
        for part in india.geoms:
            ImageDraw.Draw(picture).polygon(list(zip(*pixel(np.array(part.buffer(margin).exterior.coords)), strict=True)), fill=1)
        return np.asarray(picture)

    inside, land = mask(0.12) > 0, mask(0.03).astype(float)
    keep = lambda values, other: np.where(inside if values.ndim == 2 else inside[..., None], values, other)

    # pictures
    step = ((EAST - WEST) * SQUEEZE / SIZE[0], (NORTH - SOUTH) / SIZE[1])
    south, east = np.gradient(high, step[1], step[0])
    open_sky = np.clip(0.5 + (high - blurred(high, 14)) * 1.9 + (high - blurred(high, 4)) * 3.2, 0, 1)
    sheet, px, py = spread('night')
    light = sample(sheet.max(axis=2), px, py)
    light = np.clip((light - 34) / 215, 0, 1) ** 1.25
    grey = lambda values: Image.fromarray(np.uint8(np.clip(values, 0, 1) * 255 + 0.5))
    maps = Image.new('L', (SIZE[0] * 2, SIZE[1] * 2))
    maps.paste(grey(keep(0.5 + east / 5, 0.5)), (0, 0))
    maps.paste(grey(keep(0.5 + south / 5, 0.5)), (SIZE[0], 0))
    maps.paste(grey(keep(light, 0)), (0, SIZE[1]))
    # the sea next to the coast is shallow
    shore = np.clip(blurred(land, 5) * 0.5 + blurred(land, 16) * 0.6, 0, 1)
    maps.paste(grey(np.where(land > 0.5, open_sky, shore)), SIZE)
    out.mkdir(parents=True, exist_ok=True)
    maps.save(out / 'maps.webp', quality=66, method=6)
    maps.resize(SIZE, Image.LANCZOS).save(out / 'maps-small.webp', quality=74, method=6)
    sheet, px, py = spread('colour')
    Image.fromarray(np.uint8(np.clip(keep(sample(sheet, px, py), 96), 0, 255))).save(out / 'land.webp', quality=72, method=6)

    # the surface
    india = unary_union([p.simplify(0.022) if p.area > 0.02 else p.convex_hull.buffer(0.035, 3) for p in india.geoms])
    india = [Polygon(p.exterior) for p in getattr(india, 'geoms', [india])]
    height_at = lambda p: sample(high, *pixel(p))
    places, corners, index = [], [], {}

    def number(x, z):
        key = (round(x, 4), round(z, 4))
        if key not in index:
            index[key] = len(places)
            places.append(key)
        return index[key]

    edges = []
    for part in india:
        # its points also lie where the squares cut it, so that surface and side meet
        west, north, east_, south_ = part.bounds
        shapely.prepare(part)
        for i in range(math.floor(west / CELL), math.ceil(east_ / CELL)):
            for j in range(math.floor(north / CELL), math.ceil(south_ / CELL)):
                cell = box(i * CELL, j * CELL, (i + 1) * CELL, (j + 1) * CELL)
                if part.contains(cell):
                    a, b, c, d = (number((i + di) * CELL, (j + dj) * CELL) for di, dj in ((0, 0), (0, 1), (1, 1), (1, 0)))
                    corners += [a, b, c, a, c, d] if (i + j) % 2 else [a, b, d, b, c, d]
                elif part.intersects(cell):
                    for piece in getattr(part.intersection(cell), 'geoms', [part.intersection(cell)]):
                        if piece.geom_type != 'Polygon' or piece.area < 1e-6:
                            continue
                        for triangle in shapely.constrained_delaunay_triangles(piece).geoms:
                            (ax, az), (bx, bz), (cx, cz) = list(triangle.exterior.coords)[:3]
                            looks_up = (bz - az) * (cx - ax) - (bx - ax) * (cz - az) > 0
                            corners += [number(*p) for p in (((ax, az), (bx, bz), (cx, cz)) if looks_up else ((ax, az), (cx, cz), (bx, bz)))]
        ring = [part.exterior.interpolate(d).coords[0] for d in np.arange(0, part.exterior.length, 0.06)]
        edges.append(ring)
    surface = np.array(places)
    points = np.column_stack([surface[:, 0], height_at(surface), surface[:, 1]])
    sides = [np.column_stack([np.array(r)[:, 0], height_at(np.array(r)), np.array(r)[:, 1]]) for r in edges]
    UNIT = 32767 / 18
    head = {
        **{'unit': 1 / UNIT, 'middle': MIDDLE, 'squeeze': SQUEEZE, 'west': WEST, 'north': NORTH, 'east': EAST, 'south': SOUTH},
        **{'points': len(points), 'corners': len(corners), 'rings': [len(r) for r in sides]},
        'heights': {name: round(float(height_at(np.array([[(x - MIDDLE[0]) * SQUEEZE, MIDDLE[1] - y]]))[0]), 4) for name, x, y in cities()},
    }
    text = json.dumps(head).encode()
    text += b' ' * (-(len(text) + 4) % 4)
    body = pack_shorts(np.round(np.concatenate([points, *sides]) * UNIT)) + pack_corners(corners)
    (out / 'land.bin').write_bytes(len(text).to_bytes(4, 'little') + text + body)
    print(len(points), 'points', len(corners) // 3, 'triangles', [f'{p.name} {p.stat().st_size // 1024} KB' for p in out.iterdir()])


if __name__ == '__main__':
    main()
