"""Clean and re-join map layers in geo/ (idempotent). Run: python3 -I tools/build_geo.py
- make wards valid; rebuild corporations and the GBA boundary by dissolving wards
- drop points at [0,0]; keep only points inside GBA; re-assign ward/corporation by location
- write geo/meta.json with counts (total, inside, dropped) and spatial point counts per assembly constituency
"""
import json, pathlib
from shapely.geometry import shape, mapping, Point
from shapely.ops import unary_union
from shapely import make_valid, set_precision
from shapely.strtree import STRtree

G = pathlib.Path(__file__).resolve().parent.parent / "geo"
load = lambda f: json.loads((G / f"{f}.geojson").read_text())
def save(f, fc): (G / f"{f}.geojson").write_text(json.dumps(fc, separators=(",", ":")))
def polys(g):
    g = make_valid(g)
    if g.geom_type == "GeometryCollection":
        g = unary_union([p for p in g.geoms if p.geom_type in ("Polygon", "MultiPolygon")])
    return set_precision(g, 1e-5)
def rnd(geom):
    def r(c):
        return [r(x) for x in c] if isinstance(c[0], (list, tuple)) else [round(c[0], 5), round(c[1], 5)]
    m = mapping(geom); m = {"type": m["type"], "coordinates": r(m["coordinates"])}
    return m

wards = load("gba_wards")
for f in wards["features"]:
    f["geometry"] = rnd(polys(shape(f["geometry"])))
save("gba_wards", wards)
W = [(f["properties"], shape(f["geometry"])) for f in wards["features"]]

corps = load("gba_corporations")
for f in corps["features"]:
    c = f["properties"]["corporation"]
    f["geometry"] = rnd(polys(unary_union([g for p, g in W if p["corporation"] == c])))
save("gba_corporations", corps)
gba = polys(unary_union([g for _, g in W]))
save("gba_boundary", {"type": "FeatureCollection", "features": [{"type": "Feature", "properties": {"name": "Greater Bengaluru Authority"}, "geometry": rnd(gba)}]})

tree = STRtree([g for _, g in W])
acs = load("assembly_ac")
AC = [(f["properties"]["ac_no"], shape(f["geometry"])) for f in acs["features"]]
meta = {"points": {}, "ac_spatial": {}, "corp_area_sqkm": {}}
KEEP = ["uid", "ward_no", "ward_name", "corporation", "ac_no", "ac_name"]
for name in ["flood_prone_points", "flood_vulnerable_points", "fire_stations", "lakes_bbmp_points"]:
    fc = load(name); out = []; zero = outside = retag = 0
    for f in fc["features"]:
        x, y = f["geometry"]["coordinates"][:2]
        if abs(x) < 1 and abs(y) < 1:
            zero += 1; continue
        pt = Point(x, y)
        hit = [i for i in tree.query(pt) if W[i][1].covers(pt)]
        if not hit:
            outside += 1; continue
        p = W[hit[0]][0]
        if f["properties"].get("uid") != p["uid"]:
            retag += 1
        for k in KEEP:
            f["properties"][k] = p.get(k)
        f["geometry"] = {"type": "Point", "coordinates": [round(x, 5), round(y, 5)]}
        out.append(f)
    fc["features"] = out; save(name, fc)
    meta["points"][name] = {"source_total": len(out) + zero + outside, "inside_gba": len(out), "dropped_zero_coords": zero, "dropped_outside_gba": outside, "ward_retagged": retag}
    for no, g in AC:
        meta["ac_spatial"].setdefault(str(no), 0)
        if name in ("flood_prone_points", "flood_vulnerable_points"):
            meta["ac_spatial"][str(no)] += sum(1 for f in out if g.covers(Point(f["geometry"]["coordinates"])))
# area in sq km (local equal-area approximation at 13 N)
import math
k = (111.32 * math.cos(math.radians(12.97))) * 110.57
for f in corps["features"]:
    meta["corp_area_sqkm"][f["properties"]["corporation"]] = round(shape(f["geometry"]).area * k, 1)
meta["gba_area_sqkm"] = round(gba.area * k, 1)
(G / "meta.json").write_text(json.dumps(meta, indent=1))
print(json.dumps(meta["points"], indent=1), meta["corp_area_sqkm"], meta["gba_area_sqkm"])

# ward risk attributes: area, 2011 density, distance from ward centre to nearest listed fire station (all computed)
import math as _m
fire = [shape(f["geometry"]) for f in load("fire_stations")["features"]]
kx, ky = 111.32 * _m.cos(_m.radians(12.97)), 110.57
for f in wards["features"]:
    g = shape(f["geometry"]); c = g.representative_point()
    area = g.area * kx * ky
    f["properties"]["area_sqkm"] = round(area, 2)
    pop = f["properties"].get("population_2011")
    f["properties"]["density_2011"] = round(pop / area) if pop and area else None
    f["properties"]["fire_km"] = round(min(_m.hypot((c.x - q.x) * kx, (c.y - q.y) * ky) for q in fire), 1) if fire else None
save("gba_wards", wards)
dens = sorted(f["properties"]["density_2011"] for f in wards["features"] if f["properties"]["density_2011"])
fk = sorted(f["properties"]["fire_km"] for f in wards["features"] if f["properties"]["fire_km"] is not None)
meta["wards"] = {"density_2011_median": dens[len(dens)//2], "density_2011_max": dens[-1], "fire_km_median": fk[len(fk)//2], "fire_km_max": fk[-1], "wards_over_5km_from_fire": sum(1 for x in fk if x > 5)}
(G / "meta.json").write_text(json.dumps(meta, indent=1))
print(meta["wards"])
