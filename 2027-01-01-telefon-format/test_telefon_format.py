import unittest

from telefon_format import clean_lines, digits_only, is_valid_phone, normalize_phone


class TelefonFormatTestlari(unittest.TestCase):
    def test_oddiy_9_xonali_raqamni_formatlaydi(self):
        self.assertEqual(normalize_phone("90 123 45 67"), "+998 90 123 45 67")

    def test_plus_va_00_korinishlarini_qabul_qiladi(self):
        self.assertEqual(normalize_phone("+998901234567"), "+998 90 123 45 67")
        self.assertEqual(normalize_phone("00998901234567"), "+998 90 123 45 67")

    def test_8_bilan_boshlangan_raqamni_qabul_qiladi(self):
        self.assertEqual(normalize_phone("8 (90) 123-45-67"), "+998 90 123 45 67")

    def test_raqam_belgilarini_ajratadi(self):
        self.assertEqual(digits_only("+998 (90) 123-45-67"), "998901234567")

    def test_valid_va_invalid_raqamlarni_ajratadi(self):
        valid, invalid = clean_lines("90 123 45 67\n\n12345\n+998 91 000 00 00")
        self.assertEqual(valid, ["+998 90 123 45 67", "+998 91 000 00 00"])
        self.assertEqual(invalid, ["12345"])
        self.assertTrue(is_valid_phone("91 555 66 77"))
        self.assertFalse(is_valid_phone("999"))

    def test_noto_gri_turga_xato_qaytaradi(self):
        with self.assertRaises(ValueError):
            normalize_phone("+1 555 123 4567")
        with self.assertRaises(TypeError):
            normalize_phone(901234567)


if __name__ == "__main__":
    unittest.main()
