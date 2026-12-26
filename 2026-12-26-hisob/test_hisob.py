import unittest
from hisob import taqsimla


class TestHisob(unittest.TestCase):
    def test_qoldiq(self):
        self.assertEqual(taqsimla(100000, 3), [(1, 33334), (2, 33333)])

    def test_teng(self):
        self.assertEqual(taqsimla(80, 4), [(4, 20)])

    def test_jami(self):
        for total in range(100):
            for people in range(1, 12):
                groups = taqsimla(total, people)
                self.assertEqual(sum(n for n, _ in groups), people)
                self.assertEqual(sum(n*x for n, x in groups), total)

    def test_xato(self):
        for args in [(-1, 2), (10, 0), (1, -2)]:
            with self.assertRaises(ValueError):
                taqsimla(*args)
