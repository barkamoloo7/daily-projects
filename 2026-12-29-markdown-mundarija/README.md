# Markdown mundarija generatori

Markdown faylidagi `#`–`######` ko‘rinishidagi sarlavhalarni topib, GitHub havolalariga ega mundarija yaratadigan kichik Python CLI dasturi. Kod bloklari ichidagi sarlavhalar ataylab hisobga olinmaydi; takroriy sarlavhalar uchun anchor oxiriga raqam qo‘shiladi.

## Talablar

- Python 3.9 yoki undan yangi versiya;
- tashqi paketlar kerak emas.

## Ishga tushirish

Fayl orqali:

```bash
python mundarija.py maqola.md
```

Standart kirish oqimi orqali:

```bash
cat maqola.md | python mundarija.py
```

Faqat 2–3-darajali sarlavhalarni olish:

```bash
python mundarija.py maqola.md --min-level 2 --max-level 3
```

Natijani maqolaning kerakli joyiga nusxalab qo‘ying.

## Testlar

```bash
python -m unittest -v
```

Testlar sarlavha ajratish, kod bloklarini tashlab ketish, takroriy anchorlar, daraja filtri va xatolarni tekshiradi.

## Fayllar

- `mundarija.py` — CLI va asosiy funksiyalar;
- `test_mundarija.py` — avtomatik testlar;
- `README.md` — o‘zbekcha foydalanish qo‘llanmasi.
