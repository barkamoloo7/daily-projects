# Kunlik suv nazorati

React yordamida yaratilgan kichik brauzer ilovasi. Ichilgan suv miqdorini qo‘shish, kunlik maqsadni o‘zgartirish, bajarilish foizini ko‘rish va bugungi hisobni tozalash mumkin. Holat brauzerning `localStorage` xotirasida saqlanadi.

## Talablar

- zamonaviy brauzer;
- Python 3 — mahalliy serverni ishga tushirish uchun;
- Node.js 18 yoki yangi — testlar uchun;
- React skriptlarini yuklashda internet aloqasi.

## Ishga tushirish

Loyiha papkasida:

```bash
npm start
```

So‘ng brauzerda [http://localhost:8000](http://localhost:8000) manzilini oching. To‘xtatish uchun terminalda `Ctrl+C` bosing.

Ilova React 18’ning CDN versiyasidan foydalanadi, shu sababli `npm install` talab qilinmaydi.

## Testlar

```bash
npm test
```

Testlar Node.js ichki `node:test` vositasida holatni boshqarish, tekshirish va jarayonni hisoblash funksiyalarini sinaydi.

## Fayllar

- `index.html` — sahifa va React ulanishlari;
- `app.js` — React interfeysi;
- `tracker.js` — sof hisoblash va holat funksiyalari;
- `style.css` — moslashuvchan dizayn;
- `tracker.test.js` — avtomatik testlar;
- `package.json` — ishga tushirish va test buyruqlari.
