"""Regression checks for extracting from a guide that the address parser reduced to one venue."""
import unittest

from audit_prices import branch_section, plain


class PriceScopeTest(unittest.TestCase):
    def scope(self, source, unit="#B1-02"):
        ad = {"postal": "608532", "unit": unit}
        item = {"name": "Tan Yu", "addrs": [ad]}
        post = {"title": "Tan Yu and other places at Westgate", "url": "https://example.sg/tan-yu-westgate/", "html": source}
        return branch_section(post, {"items": [item]}, item, ad, plain(source))

    def test_guide_classified_from_original_headings(self):
        source = """<h2>1. Other shop</h2><p>Beef Bibimbap ($8).</p>
                    <h2>2. Tan Yu</h2><p>Whole fish ($52). Unit #B1-02.</p>
                    <h2>Getting here</h2><p>Westgate, Singapore 608532 #B1-38</p>"""
        self.assertIn("Whole fish", self.scope(source))
        self.assertNotIn("Bibimbap", self.scope(source))
        self.assertEqual("", self.scope(source, "#B1-38"))

    def test_missing_guide_heading_never_falls_back_to_body(self):
        source = """<h2>1. Other shop</h2><p>Beef Bibimbap ($8).</p>
                    <h2>2. Another shop</h2><p>Rice ($3). Singapore 608532.</p>"""
        self.assertEqual("", self.scope(source))

    def test_single_branch_article(self):
        self.assertIn("Whole fish", self.scope("<p>Whole fish ($52) at Tan Yu. Singapore 608532 #B1-02.</p>"))


if __name__ == "__main__":
    unittest.main()
