"""Characterization tests for scripts/errands/emit.py."""

import contextlib
import io
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

import paths


def _import_emit():
    if "emit" in sys.modules:
        return sys.modules["emit"]
    with tempfile.TemporaryDirectory() as tmp:
        tmp_path = Path(tmp)
        (tmp_path / "hdb.csv").write_text(
            "blk_no,street,residential,commercial,market_hawker,miscellaneous\n"
        )
        with mock.patch.object(paths, "cache", return_value=tmp_path):
            import emit
    return emit


def _row(
    fid: str,
    name: str,
    town: str,
    lat: float,
    lon: float,
    entries: dict,
    *,
    phone: str = "",
    hours: list | None = None,
    rating: float | None = None,
    count: int = 0,
    acra: bool = False,
):
    return {
        "fid": fid,
        "name": name,
        "town": town,
        "addr": f"1 {town} Rd",
        "lat": lat,
        "lon": lon,
        "gcat": "shop",
        "pid": f"pid-{fid}",
        "phone": phone,
        "hours": hours or [],
        "rating": rating,
        "count": count,
        "acra": acra,
        "entries": entries,
    }


class EmitTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.emit = _import_emit()

    def test_main_and_check_emit_towns_away_fallbacks_advice_and_index(self):
        emit = self.emit
        sv = [
            {
                "id": "money",
                "label": "Money changer",
                "words": ["fx"],
                "callout": False,
            },
            {
                "id": "pawn",
                "label": "Pawnshop",
                "words": ["pawn"],
                "callout": False,
            },
            {
                "id": "tailor",
                "label": "Tailor",
                "words": ["hem"],
                "callout": False,
            },
        ]
        # Town A (Bedok) has 1 good money changer, 1 warned money changer;
        # Town B (Tampines, ~3km away) has 2 good money changers;
        # Town C (Jurong, >15km away) has 1 good money changer (too far for Bedok away).
        rows = [
            _row(
                "f2",
                "Bedok FX Good",
                "Bedok",
                1.324,
                103.930,
                {
                    "money": {
                        "warn": False,
                        "score": 4.9,
                        "remarks": [["n", "Good rates"], ["n", "Good rates"]],
                    }
                },
                phone="6123 4567",
                hours=["Mon 9-5"],
                rating=4.9,
                count=50,
                acra=True,
            ),
            _row(
                "f1",
                "Bedok FX Warn",
                "Bedok",
                1.325,
                103.931,
                {"money": {"warn": True, "score": 3.0, "remarks": [["w", "Watch"]]}},
                rating=3.0,
                count=5,
            ),
            _row(
                "f3",
                "Tampines FX One",
                "Tampines",
                1.352,
                103.945,
                {
                    "money": {
                        "warn": False,
                        "score": 4.8,
                        "remarks": [["n", "Near MRT"]],
                    }
                },
                phone="6765 4321",
                rating=4.8,
                count=80,
            ),
            _row(
                "f4",
                "Tampines FX Two",
                "Tampines",
                1.353,
                103.946,
                {
                    "money": {"warn": False, "score": 4.5, "remarks": []},
                    "pawn": {"warn": False, "score": None, "remarks": []},
                },
                rating=4.5,
                count=20,
            ),
            _row(
                "f5",
                "Jurong Far FX",
                "Jurong",
                1.333,
                103.743,
                {"money": {"warn": False, "score": 4.9, "remarks": []}},
                rating=4.9,
                count=10,
            ),
        ]
        towns = [
            {"name": "Bedok", "area": "Bedok", "rings": []},
            {"name": "Bedok", "area": "Chai Chee", "rings": []},
            {"name": "Bedok", "area": "Chai Chee", "rings": []},
            {"name": "Tampines", "area": "Tampines", "rings": []},
            {"name": "Jurong", "area": "Jurong East", "rings": []},
        ]
        prior = {"money": 4.612, "pawn": 4.2, "tailor": 4.0}
        queries = {
            "q1": {"at": "2026-11-28T10:00:00Z"},
            "q2": {"at": "2026-11-29T10:00:00Z", "fail": True},
        }
        mas_geo = {
            "features": [
                {
                    "properties": {"NAME": "Bedok FX Good Pte Ltd"},
                    "geometry": {"coordinates": [103.930, 1.324]},
                }
            ]
        }

        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            cache = root / "cache"
            cache.mkdir()
            (cache / "moneychangers.geojson").write_text(json.dumps(mas_geo))
            advice = root / "advice.tsv"
            advice.write_text(
                "cat\tremark\tsource\n"
                "money\tCheck money changer rates first.\tMAS\n"
                "money\tCompare pawn interest rates.\tMinLaw\n"
                "money\tUnrelated general tip.\t\n"
                "tailor\tBring your own fabric.\tLocal\n"
            )
            out = root / "out"
            stdout = io.StringIO()

            with (
                mock.patch.object(emit.build, "SV", sv),
                mock.patch.object(
                    emit.build, "build", return_value=(rows, towns, prior, queries)
                ),
                mock.patch.object(emit.geo, "load", return_value={"stub": True}),
                mock.patch.object(
                    emit.geo, "for_town", return_value={"roads": [], "malls": []}
                ),
                mock.patch.object(paths, "cache", return_value=cache),
                mock.patch.object(paths, "ADVICE", advice),
                contextlib.redirect_stdout(stdout),
            ):
                emit.main(out)
                emit.check(out)

            idx = json.loads((out / "data/index.json").read_text())
            self.assertEqual(idx["stats"]["shops"], 5)
            self.assertEqual(idx["stats"]["phones"], 2)
            self.assertEqual(idx["stats"]["warned"], 1)
            self.assertEqual(idx["stats"]["registered"], 1)
            self.assertEqual(idx["stats"]["mas_matched"], 1)
            self.assertEqual(idx["stats"]["mas_list"], 1)
            self.assertEqual(idx["stats"]["searches"], 2)
            self.assertEqual(idx["stats"]["failed"], 1)
            self.assertEqual(idx["stats"]["first"], "2026-11-28T10:00:00Z")
            self.assertEqual(idx["stats"]["last"], "2026-11-29T10:00:00Z")

            sv_by_id = {s["id"]: s for s in idx["services"]}
            self.assertEqual(
                sv_by_id["money"]["advice"],
                [["Check money changer rates first.", "MAS"]],
            )
            self.assertEqual(
                sv_by_id["pawn"]["advice"],
                [["Compare pawn interest rates.", "MinLaw"]],
            )
            self.assertEqual(
                sv_by_id["tailor"]["advice"], [["Bring your own fabric.", "Local"]]
            )
            self.assertEqual(sv_by_id["money"]["high"], 60)
            self.assertEqual(sv_by_id["tailor"]["high"], 0)

            bedok = json.loads((out / "data/bedok.json").read_text())
            shops_by_id = {s["id"]: s for s in bedok["shops"]}
            # Bedok has 2 local shops (good ordered before warned), plus 2 Tampines away shops (Jurong excluded >7km)
            local_names = [shops_by_id[i]["n"] for i in bedok["lists"]["money"]]
            self.assertEqual(local_names, ["Bedok FX Good", "Bedok FX Warn"])
            away_names = [shops_by_id[i]["n"] for i in bedok["away"]["money"]]
            self.assertEqual(away_names, ["Tampines FX One", "Tampines FX Two"])
            # Bedok FX Good matched MAS and deduplicated its repeated remark
            good_shop = shops_by_id[bedok["lists"]["money"][0]]
            self.assertEqual(
                good_shop["rem"],
                [
                    ["g", "On the MAS list of licensed money changers."],
                    ["n", "Good rates"],
                ],
            )
            self.assertEqual(good_shop["sv"]["money"], [0, 1, 1])
            self.assertEqual(good_shop["p"], "6123 4567")
            self.assertEqual(good_shop["h"], ["Mon 9-5"])
            self.assertEqual(good_shop["r"], 4.9)
            self.assertEqual(good_shop["c"], 50)
            # Away shop carries 't' field with its home town
            away_shop = shops_by_id[bedok["away"]["money"][0]]
            self.assertEqual(away_shop["t"], "Tampines")

            town_by_slug = {t["slug"]: t for t in idx["towns"]}
            self.assertEqual(town_by_slug["bedok"]["areas"], ["Chai Chee"])
            self.assertEqual(town_by_slug["bedok"]["shops"], 2)
            self.assertEqual(town_by_slug["bedok"]["phones"], 1)


if __name__ == "__main__":
    unittest.main()
