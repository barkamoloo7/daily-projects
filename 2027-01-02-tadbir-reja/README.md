# Tadbirlar rejalashtiruvchisi

JSON formatidagi tadbirlar ro‘yxatini tekshiradigan JavaScript CLI dasturi. U vaqtlarni solishtirib, ustma-ust tushgan tadbir juftliklarini topadi. Bir tadbir tugagan vaqtda boshqasi boshlansa, bu to‘qnashuv hisoblanmaydi.

## Talablar

- Node.js 18 yoki undan yangi versiya;
- tashqi paketlar kerak emas.

## Ishga tushirish

`reja.json` faylini yarating:

```json
[
  {"title": "Dars", "start": "09:00", "end": "10:30"},
  {"title": "Qo‘ng‘iroq", "start": "10:00", "end": "11:00"}
]
```

Keyin ishga tushiring:

```bash
npm start -- reja.json
```

Stdin orqali ham ishlaydi:

```bash
printf '[{"title":"A","start":"09:00","end":"10:00"}]' | npm start
```

To‘qnashuv topilsa, hisobot chiqadi va dastur 2-kod bilan tugaydi. JSON yoki vaqt formati noto‘g‘ri bo‘lsa, 1-kod qaytariladi.

## Testlar

```bash
npm test
```

Testlar vaqtni aylantirish, tadbir validatsiyasi, haqiqiy to‘qnashuv, chegaradosh vaqtlar va o‘zbekcha hisobotni tekshiradi.

## Fayllar

- `reja.js` — vaqt va to‘qnashuv funksiyalari;
- `cli.js` — buyruq satri interfeysi;
- `reja.test.js` — avtomatik testlar;
- `package.json` — ishga tushirish va test buyruqlari;
- `README.md` — o‘zbekcha qo‘llanma.
