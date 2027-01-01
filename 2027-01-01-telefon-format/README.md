# Telefon raqam formatlagich

Telefon raqamlarini ortiqcha belgilar, bo‘shliqlar va qavslarni olib tashlab, yagona `+998 90 123 45 67` ko‘rinishiga keltiradigan kichik Python CLI dasturi. U raqamlarni internetga yubormaydi va hech qanday ma’lumot saqlamaydi.

## Talablar

- Python 3.9 yoki undan yangi versiya;
- tashqi paketlar kerak emas.

## Ishga tushirish

Raqamlarni argument sifatida berish:

```bash
python telefon_format.py "90 123 45 67" "+998 (91) 000-00-00"
```

Bir nechta raqamni fayldan tekshirish:

```bash
cat raqamlar.txt | python telefon_format.py
```

Har bir to‘g‘ri raqam formatlangan holda chiqadi. Noto‘g‘ri raqam bo‘lsa, xatolar soni stderr’ga yoziladi va dastur 1-kod bilan tugaydi.

## Testlar

```bash
python -m unittest -v
```

Testlar 9 xonali, `+998`, `00` va `8` bilan boshlangan ko‘rinishlar, noto‘g‘ri qiymatlar hamda aralash ro‘yxatni tekshiradi.

## Fayllar

- `telefon_format.py` — formatlash, tekshirish va CLI;
- `test_telefon_format.py` — avtomatik testlar;
- `package.json` — test va ishga tushirish buyruqlari;
- `README.md` — o‘zbekcha qo‘llanma.
