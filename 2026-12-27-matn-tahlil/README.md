# Matn tahlilchisi

Matn yoki `.txt` faylni tahlil qilib, belgilar, so‘zlar, noyob so‘zlar, gaplar, taxminiy o‘qish vaqti va eng ko‘p uchragan so‘zlarni ko‘rsatadigan kichik JavaScript CLI dasturi. Tashqi kutubxona talab qilmaydi.

## Talab

- Node.js 18 yoki undan yangi versiya

## Ishga tushirish

Papka ichida quyidagi buyruqlardan birini bajaring:

```bash
npm start -- "Bugun yangi loyiha tayyorladim. Loyiha foydali bo‘ldi."
```

Fayldagi matnni tekshirish:

```bash
npm start -- --file maqola.txt
```

Standart kirish oqimi orqali:

```bash
echo "Salom dunyo!" | npm start
```

## Testlar

```bash
npm test
```

Testlar Node.js ichki `node:test` moduli bilan bajariladi; `npm install` kerak emas.

## Tuzilishi

- `matnTahlil.js` — tahlil funksiyalari;
- `cli.js` — buyruq satri interfeysi;
- `matnTahlil.test.js` — avtomatik testlar;
- `package.json` — loyiha va buyruqlar tavsifi.
