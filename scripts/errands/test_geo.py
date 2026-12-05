"""Characterization tests for scripts/errands/geo.py."""

import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))
import geo
import paths


class GeoTests(unittest.TestCase):
    def test_load_background_and_stations(self):
        bg = {
            "elements": [
                {
                    "type": "way",
                    "tags": {"highway": "primary"},
                    "geometry": [
                        {"lon": 103.90, "lat": 1.35},
                        {"lon": 103.91, "lat": 1.35},
                    ],
                },
                {
                    "type": "way",
                    "tags": {"highway": "secondary"},
                    "geometry": [
                        {"lon": 103.90, "lat": 1.36},
                        {"lon": 103.91, "lat": 1.36},
                    ],
                },
                {
                    "type": "way",
                    "tags": {"railway": "subway"},
                    "geometry": [
                        {"lon": 103.90, "lat": 1.355},
                        {"lon": 103.91, "lat": 1.355},
                    ],
                },
                {
                    "type": "way",
                    "tags": {"railway": "subway", "tunnel": "building_passage"},
                    "geometry": [
                        {"lon": 103.90, "lat": 1.356},
                        {"lon": 103.91, "lat": 1.356},
                    ],
                },
                # Large park (> 4e-6 deg^2)
                {
                    "type": "way",
                    "tags": {"leisure": "park"},
                    "geometry": [
                        {"lon": 103.90, "lat": 1.35},
                        {"lon": 103.91, "lat": 1.35},
                        {"lon": 103.91, "lat": 1.36},
                        {"lon": 103.90, "lat": 1.36},
                        {"lon": 103.90, "lat": 1.35},
                    ],
                },
                # Tiny park (<= 4e-6 deg^2) -> skipped
                {
                    "type": "way",
                    "tags": {"leisure": "park"},
                    "geometry": [
                        {"lon": 103.90, "lat": 1.35},
                        {"lon": 103.9001, "lat": 1.35},
                        {"lon": 103.9001, "lat": 1.3501},
                        {"lon": 103.90, "lat": 1.3501},
                    ],
                },
                # Mall as node, way geometry, and bounds
                {
                    "type": "node",
                    "tags": {"shop": "mall", "name": "Node Mall"},
                    "lon": 103.902,
                    "lat": 1.352,
                },
                {
                    "type": "way",
                    "tags": {
                        "shop": "mall",
                        "name": "Local Name",
                        "name:en": "Way Mall",
                    },
                    "geometry": [
                        {"lon": 103.90, "lat": 1.35},
                        {"lon": 103.904, "lat": 1.35},
                        {"lon": 103.904, "lat": 1.354},
                        {"lon": 103.90, "lat": 1.354},
                    ],
                },
                {
                    "type": "relation",
                    "tags": {"shop": "mall", "name": "Bounds Mall"},
                    "bounds": {
                        "minlon": 103.90,
                        "maxlon": 103.902,
                        "minlat": 1.35,
                        "maxlat": 1.352,
                    },
                },
            ]
        }
        stations = {
            "elements": [
                {
                    "type": "node",
                    "tags": {
                        "railway": "station",
                        "station": "subway",
                        "name": "Tampines",
                    },
                    "lon": 103.94,
                    "lat": 1.35,
                },
                {
                    "type": "way",
                    "tags": {
                        "railway": "station",
                        "station": "subway",
                        "name:en": "Tampines",
                        "name": "T",
                    },
                    "center": {"lon": 103.95, "lat": 1.36},
                },
                {
                    "type": "way",
                    "tags": {
                        "railway": "station",
                        "station": "subway",
                        "name": "Geom Stn",
                    },
                    "geometry": [
                        {"lon": 103.90, "lat": 1.35},
                        {"lon": 103.92, "lat": 1.37},
                    ],
                },
                {
                    "type": "relation",
                    "tags": {
                        "railway": "station",
                        "station": "subway",
                        "name": "Bounds Stn",
                    },
                    "bounds": {
                        "minlon": 103.90,
                        "maxlon": 103.92,
                        "minlat": 1.35,
                        "maxlat": 1.37,
                    },
                },
                # Skipped stations
                {
                    "type": "node",
                    "tags": {
                        "railway": "station",
                        "station": "subway",
                        "name": "Under Construction",
                        "construction:railway": "station",
                    },
                    "lon": 103.90,
                    "lat": 1.35,
                },
                {
                    "type": "node",
                    "tags": {
                        "railway": "station",
                        "station": "subway",
                        "name": "Future Stn",
                        "opening_date": "2027-01",
                    },
                    "lon": 103.90,
                    "lat": 1.35,
                },
                {
                    "type": "node",
                    "tags": {
                        "railway": "station",
                        "station": "light_rail",
                        "name": "LRT",
                    },
                    "lon": 103.90,
                    "lat": 1.35,
                },
            ]
        }

        with tempfile.TemporaryDirectory() as tmp:
            tmp_path = Path(tmp)
            (tmp_path / "osm_background.json").write_text(json.dumps(bg))
            (tmp_path / "osm_stations.json").write_text(json.dumps(stations))
            with mock.patch.object(paths, "cache", return_value=tmp_path):
                data = geo.load()

        self.assertEqual([len(r) for r in data["roads"]], [1, 1])
        self.assertEqual(len(data["rail"]), 1)
        self.assertEqual(len(data["parks"]), 1)
        self.assertEqual(
            [m[0] for m in data["malls"]], ["Node Mall", "Way Mall", "Bounds Mall"]
        )
        st_by_name = {n: (round(x, 4), round(y, 4)) for n, x, y in data["stations"]}
        self.assertEqual(
            st_by_name,
            {
                "Tampines": (103.945, 1.355),
                "Geom Stn": (103.91, 1.36),
                "Bounds Stn": (103.91, 1.36),
            },
        )

        # for_town deduplicates malls sorted by area descending and packs geometries
        rings = [
            [
                (103.89, 1.34),
                (103.96, 1.34),
                (103.96, 1.38),
                (103.89, 1.38),
                (103.89, 1.34),
            ]
        ]
        town = geo.for_town(data, rings)
        self.assertEqual(
            [m[0] for m in town["malls"]], ["Way Mall", "Bounds Mall", "Node Mall"]
        )
        self.assertEqual(len(town["stations"]), 3)
        self.assertEqual(len(town["parks"]), 1)

    def test_join_merges_connected_segments_regardless_of_direction(self):
        segs = [
            [(0.0, 0.0), (1.0, 0.0)],
            [(2.0, 0.0), (1.0, 0.0)],  # reversed continuation
            [(0.0, 0.0), (-1.0, 0.0)],  # prepend reversed
        ]
        joined = geo.join(segs)
        self.assertEqual(len(joined), 1)
        self.assertEqual(joined[0], [(-1.0, 0.0), (0.0, 0.0), (1.0, 0.0), (2.0, 0.0)])


if __name__ == "__main__":
    unittest.main()
