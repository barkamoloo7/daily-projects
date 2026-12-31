# Retsept konvertori

React yordamida yaratilgan kichik brauzer ilovasi. Ingredient miqdorlarini asl porsiyadan kerakli porsiyaga mutanosib o‘zgartiradi. Masalan, 2 kishilik retseptni 5 kishiga moslaydi. Miqdorsiz “ta’bga ko‘ra” kabi ingredientlar o‘z holicha qoladi.

## Talablar

- zamonaviy brauzer;
- Python 3 — mahalliy server uchun;
- Node.js 18 yoki yangi — testlar uchun;
- React 18 CDN skriptlarini yuklash uchun internet.

## Ishga tushirish

```bash
npm start
```

Keyin [http://localhost:8000](http://localhost:8000) manzilini brauzerda oching. To‘xtatish uchun `Ctrl+C` bosing.

`npm install` kerak emas: React CDN orqali ulanadi.

## Testlar

```bash
npm test
```

Testlar ingredientni ajratish, o‘nlik vergul, porsiyaga moslash, yaxlitlash va noto‘g‘ri qiymatlarni tekshiradi.

## Fayllar

- `index.html` — sahifa va React ulanishlari;
- `app.js` — React interfeysi;
- `retsept.js` — sof konvertatsiya funksiyalari;
- `style.css` — moslashuvchan dizayn;
- `retsept.test.js` — avtomatik testlar;
- `package.json` — ishga tushirish va test buyruqlari.
