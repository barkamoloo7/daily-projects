import unittest

from mundarija import build_toc, extract_headings, generate_toc, slugify


class MundarijaTestlari(unittest.TestCase):
    def test_slugify_uzbekcha_va_belgilar(self):
        self.assertEqual(slugify("O‘quv reja: Python!"), "oquv-reja-python")

    def test_sarlavhalarni_topadi_va_kod_blokini_otkazadi(self):
        text = "# Bosh sahifa\n\n```md\n# Koddagi sarlavha\n```\n## Bo‘lim"
        headings = extract_headings(text)
        self.assertEqual([(item.level, item.title) for item in headings], [(1, "Bosh sahifa"), (2, "Bo‘lim")])

    def test_takroriy_anchorlarga_raqam_qoshadi(self):
        headings = extract_headings("# Reja\n## Reja\n### Reja")
        self.assertEqual([item.anchor for item in headings], ["reja", "reja-1", "reja-2"])

    def test_daraja_filtri_va_mundarija_indentatsiyasi(self):
        text = "# Kirish\n## A\n### A.1\n# Yakun"
        self.assertEqual(generate_toc(text, min_level=2, max_level=3), "## Mundarija\n\n- [A](#a)\n  - [A.1](#a1)")

    def test_sarlavha_bolmasa_xabar(self):
        self.assertEqual(build_toc([]), "## Mundarija\n\n_Sarlavhalar topilmadi._")

    def test_noto_gri_daraja_rad_etiladi(self):
        with self.assertRaises(ValueError):
            extract_headings("# Test", min_level=0)


if __name__ == "__main__":
    unittest.main()
