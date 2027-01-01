"""Build the urban road graph from OpenStreetMap (ODbL).
curl -fLO https://download.bbbike.org/osm/bbbike/Helsinki/Helsinki.osm.pbf
uv run --with osmium --with scipy scripts/routes.py Helsinki.osm.pbf
"""
import sys
from pathlib import Path

import numpy as np
import osmium
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import connected_components

# Local equirectangular coordinates in metres, with north at the top.
points = {}
edges = []
classes = {
    "motorway": 3, "trunk": 3, "primary": 3,
    "secondary": 2, "tertiary": 2, "unclassified": 1,
    "residential": 1, "living_street": 1,
}


class Roads(osmium.SimpleHandler):
    def way(self, way):
        tags = way.tags
        kind = tags.get("highway", "").removesuffix("_link")
        if kind not in classes or tags.get("area") == "yes":
            return
        access = next((tags[k] for k in ("motorcar", "motor_vehicle", "vehicle", "access")
                       if k in tags), "yes")
        if access in ("no", "private", "destination", "customers"):
            return
        default = "yes" if kind == "motorway" or tags.get("junction") == "roundabout" else "no"
        direction = tags.get("oneway", default)
        prev = None
        for node in way.nodes:
            if not node.location.valid() or not (24.588 <= node.lon <= 25.242 and 60.113 <= node.lat <= 60.353):
                prev = None
                continue
            point = (round((node.lon - 24.588) * 55400), round((60.353 - node.lat) * 111400))
            i = points.setdefault(node.ref, (len(points), *point))[0]
            if prev is not None and prev != i:
                a, b = (i, prev) if direction == "-1" else (prev, i)
                edges.append((a, b, classes[kind], direction in ("yes", "1", "true", "-1")))
            prev = i


Roads().apply_file(sys.argv[1], locations=True)
# Keep only the largest strongly connected component so any pair is routable.
a, b, kind, one_way = np.asarray(edges).T
u = np.r_[a, b[one_way == 0]]
v = np.r_[b, a[one_way == 0]]
matrix = csr_matrix((np.ones(len(u)), (u, v)), shape=(len(points), len(points)))
_, labels = connected_components(matrix, connection="strong")
keep = labels == np.bincount(labels).argmax()
index = np.cumsum(keep) - 1
xy = np.asarray(list(points.values()))[keep, 1:]
mask = keep[a] & keep[b]
# High bits of the two indices carry the road class and direction flag.
links = np.column_stack((index[a] | (kind << 30), index[b] | (one_way << 31)))[mask]
with Path("public/routes/roads.bin").open("wb") as out:
    np.array([len(xy)], dtype="<u4").tofile(out)
    xy.astype("<u2").tofile(out)
    links.astype("<u4").tofile(out)
print(len(xy), "vertices,", len(links), "segments")
