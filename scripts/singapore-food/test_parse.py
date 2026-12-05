"""Tests of the extraction rules: place names, addresses, dish prices and the same-name rule."""

import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import parse  # noqa: E402
from places import same_name  # noqa: E402

GUIDE = """
<p>Intro text about steaks in Singapore that has no address at all.</p>
<h3>1. Meat N' Chill</h3>
<p>Hang out at <b>Meat N' Chill</b>. Order the <b>Angus Ribeye ($36++)</b> or the <b>Signature Pork Ribs ($22++)</b>.</p>
<p>Address: 805 Bukit Timah Road, #01-04, Sixth Avenue Centre, Singapore 279883<br />Opening hours: Daily 11am to 10pm</p>
<h3>2. Big Fish Small Fish</h3>
<p>Big Fish Small Fish has a <b>Dory ($15.90++)</b>. It has many outlets.</p>
<h3><b>3. Tip Top Western</b></h3>
<p><b>Tip Top Western Food</b> sells <b>Fish &amp; Chips ($8)</b> and a set for two <b>Mixed Grill ($30 for two)</b>.</p>
<p>Address: 84 Marine Parade Central, #01-22, Marine Parade Central Market and Food Centre, Singapore 440084</p>
"""

ADDRESS_FIRST = """
<p>Here are the cafes.</p>
<p><strong>Baristart Coffee Singapore<br />65 Tras Street Singapore 079004 (Tanjong Pagar MRT)<br />Opening Hours: 10am - 10pm</strong></p>
<p>Baristart Coffee uses Hokkaido milk. Try the Shiro Kuma ($12.80).</p>
<p><strong>Sugar Thieves<br />BLK 333, Kreta Ayer Rd, #01-23, Singapore 080333</strong></p>
<p>Sugar Thieves is a small cafe. I liked the Strawberry Watermelon Cake ($8.90).</p>
"""

HAWKER = """
<p>Zion Riverside Food Centre has 32 stalls.</p>
<h2>1. Chey Sua Carrot Cake (#02-30)</h2>
<p>Chey Sua Carrot Cake fries a White Carrot Cake (S$3/S$4/S$5).</p>
<p>Wed to Sun: 6.30am – 1pm</p>
<h2>2. Come Daily Fried Hokkien Prawn Mee (#02-27)</h2>
<p>The Fried Hokkien Prawn Mee (S$5/S$8/S$10) uses yellow mee.</p>
"""


def items(html, title="10 places", url=""):
    return parse.extract(parse.blocks_of(html), title, url)


class Names(unittest.TestCase):
    def test_real_names_pass(self):
        for name in [
            "The Only Burger",
            "New Deli",
            "Song Han Carrot Cake",
            "328 Katong Laksa",
            "PS.Cafe",
            "Rajarani Thosai",
            "Paradise Now",
            "dipndip",
            "Birds Of Paradise",
        ]:
            self.assertEqual(parse.heading_name(name), name)

    def test_taglines_and_generic_words_fail(self):
        for text in [
            "Hidden away in an industrial complex",
            "Viral milk tea from China",
            "Desserts",
            "Final thoughts",
            "Tekka Centre",
            "Bugis",
            "Why we like it",
            "October 2026",
            "Best for",
            "20 February 2026",
            "87 Club Street",
            "51 Upper Bukit Timah Road",
            "New Sichuan Claypot Restaurant In Jurong East With",
            "25 Places For Japanese Bakes",
            "KOMA's Anniversary Menu",
            "The Smart Local",
        ]:
            self.assertEqual(parse.heading_name(text), "", text)

    def test_number_and_tagline_are_cut(self):
        self.assertEqual(
            parse.heading_name("3. Tip Top Western – old-school fish and chips"),
            "Tip Top Western",
        )
        self.assertEqual(
            parse.heading_name("Honolulu Cafe has handmade taro tarts and buns"),
            "Honolulu Cafe",
        )
        self.assertEqual(
            parse.title_name(
                "MukJja Review: Family-Run Korean Restaurant With Popular Jjajangmyeon"
            ),
            "MukJja",
        )

    def test_same_name(self):
        self.assertTrue(same_name("Rajarani Thosai", "Raja Rani Thosai"))
        self.assertTrue(same_name("New Deli", "New Deli Bakery"))
        self.assertTrue(same_name("Song Han Carrot Cake", "Song Han Carrot Cake Stall"))
        self.assertFalse(same_name("Ah Seng Duck Rice", "Ah Seng Hai Nam Coffee"))
        self.assertFalse(same_name("Tian Tian Chicken Rice", "Ah Tai Chicken Rice"))


class Guides(unittest.TestCase):
    def test_heading_layout(self):
        got = items(GUIDE)
        self.assertEqual(
            [it["name"] for it in got], ["Meat N' Chill", "Tip Top Western"]
        )
        self.assertEqual(got[0]["addrs"][0]["postal"], "279883")
        self.assertEqual(got[0]["addrs"][0]["unit"], "#01-04")
        self.assertEqual(
            [p[:3] for p in got[0]["prices"]],
            [["Angus Ribeye", 36.0, "++"], ["Pork Ribs", 22.0, "++"]],
        )  # "Signature" is a lead word, not part of the dish
        # The place between them has no address: its prices go to nobody. The set for two is left out.
        self.assertEqual([p[:3] for p in got[1]["prices"]], [["Fish & Chips", 8.0, ""]])

    def test_address_first_layout(self):
        got = items(ADDRESS_FIRST)
        self.assertEqual(
            [it["name"] for it in got], ["Baristart Coffee Singapore", "Sugar Thieves"]
        )
        self.assertEqual([p[0] for p in got[0]["prices"]], ["Shiro Kuma"])
        self.assertEqual(
            [p[0] for p in got[1]["prices"]], ["Strawberry Watermelon Cake"]
        )

    def test_unit_in_heading(self):
        got = items(HAWKER, "11 best hawker stalls at Zion Riverside Food Centre")
        self.assertEqual(
            [it["name"] for it in got],
            ["Chey Sua Carrot Cake", "Come Daily Fried Hokkien Prawn Mee"],
        )
        self.assertEqual(
            got[0]["addrs"][0], {"postal": "", "unit": "#02-30", "venue": ""}
        )
        # Three sizes: the middle one.
        self.assertEqual(got[0]["prices"][0][:2], ["White Carrot Cake", 4.0])
        self.assertEqual(got[1]["prices"][0][:2], ["Fried Hokkien Prawn Mee", 8.0])


class Prices(unittest.TestCase):
    def test_marks_and_promotions(self):
        got = parse.prices_in(
            "Try the Truffle Cream Pasta ($21+) and the Wagyu Don ($18.90 nett). The Lobster Roll ($20, U.P. $28) is on promotion."
        )
        self.assertEqual(
            [p[:3] for p in got],
            [["Truffle Cream Pasta", 21.0, "+"], ["Wagyu Don", 18.9, ""]],
        )

    def test_whole_dish_names(self):
        got = parse.prices_in(
            "Add some doughy You Tiao (S$1.20). The bowls are Chili Chicken Liver + Gizzard (S$8.90). Choose Small ($3) or Large ($8)."
        )
        self.assertEqual(
            [p[:2] for p in got],
            [["You Tiao", 1.2], ["Chili Chicken Liver + Gizzard", 8.9]],
        )

    def test_outlet_label_is_not_a_name(self):
        html = "<h3>5. Sushidan</h3><p>Sushidan serves omakase.</p><p>Parkway Parade<br />Address: 80 Marine Parade Road, #01-10, Parkway Parade, Singapore 449269<br />Opening hours: Daily 11am to 10pm</p><h3>6. Kappo Other</h3><p>Text.</p><p>Address: 1 Other Road, Singapore 123456</p><h3>7. Third Place</h3><p>Address: 2 Third Road, Singapore 234567</p>"
        self.assertEqual(
            [it["name"] for it in items(html)],
            ["Sushidan", "Kappo Other", "Third Place"],
        )

    def test_sentence_start_is_not_part_of_the_dish(self):
        got = parse.prices_in(
            "We ate at Dhoby Ghaut. Their Pho Beef Noodle Soup ($14.90+) was good."
        )
        self.assertEqual(got[0][0], "Pho Beef Noodle Soup")


if __name__ == "__main__":
    unittest.main()
