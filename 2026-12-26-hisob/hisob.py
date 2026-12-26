"""Hisobni do‘stlar orasida butun so‘mlarda taqsimlash."""
import argparse


def taqsimla(summa, soni):
    if summa < 0 or soni < 1:
        raise ValueError("Summa manfiy bo‘lmasin, odamlar soni kamida 1 bo‘lsin.")
    ulush, qoldiq = divmod(summa, soni)
    return [(n, pul) for n, pul in ((qoldiq, ulush + 1),
                                    (soni - qoldiq, ulush)) if n]


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("summa", type=int)
    parser.add_argument("soni", type=int)
    args = parser.parse_args()
    try:
        for n, pul in taqsimla(args.summa, args.soni):
            print(f"{n} kishi {pul:,} so‘mdan".replace(",", " "))
    except ValueError as error:
        parser.error(str(error))
