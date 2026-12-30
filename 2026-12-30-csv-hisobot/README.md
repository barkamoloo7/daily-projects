# CSV hisobotchi

CSV jadvalni o‘qib, qatorlar soni, ustunlar ro‘yxati va sonli ustunlar uchun yig‘indi, o‘rtacha, minimum hamda maksimumni chiqaradigan kichik JavaScript CLI dasturi. Tashqi paket talab qilmaydi.

## Talablar

- Node.js 18 yoki undan yangi versiya;
- qo‘shimcha kutubxonalar kerak emas.

## Ishga tushirish

CSV faylini argument sifatida bering:

```bash
npm start -- savdo.csv
```

Yoki stdin orqali:

```bash
printf 'nom,narx\nOlma,12000\nNok,15000\n' | npm start
```

Birinchi qator ustun nomlari bo‘lishi kerak. Son bo‘lmagan qiymatlar statistikaga qo‘shilmaydi. Qo‘shtirnoq ichidagi vergullar va ikki martalik qo‘shtirnoqlar qo‘llab-quvvatlanadi.

## Testlar

```bash
npm test
```

Testlar CSV ajratish, qo‘shtirnoqli qiymatlar, statistik hisob, bo‘sh fayl va xatolarni tekshiradi.

## Fayllar

- `csvHisobot.js` — CSV parser va statistika funksiyalari;
- `cli.js` — buyruq satri interfeysi;
- `csvHisobot.test.js` — avtomatik testlar;
- `package.json` — ishga tushirish va test buyruqlari.
