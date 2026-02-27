# 🎬 Kino Qidirish Ilovasi

Bu loyiha OMDB API yordamida kinolarni qidirish, ularning ma'lumotlarini ko'rish va sevimlilarga qo'shish imkoniyatini beradi.

## ✨ Xususiyatlar

- 🔍 **Kino qidirish** - OMDB API yordamida kinolarni qidirish
- 📋 **Tafsilotli ma'lumotlar** - Har bir kino uchun to'liq ma'lumotlar (rating, janr, rejissor, aktyorlar va boshqalar)
- ⭐ **Rating ko'rsatish** - IMDb va boshqa manbalardan ratinglar
- ❤️ **Sevimlilar ro'yxati** - Sevimli kinolarni localStorage da saqlash
- 📱 **Responsive dizayn** - Barcha qurilmalarda ishlaydi
- 🎨 **Zamonaviy UI** - Chiroyli va foydalanishga qulay interfeys

## 🚀 Qo'llash

### 1. API kalitini olish

1. [OMDB API](http://www.omdbapi.com/apikey.aspx) saytiga kiring
2. Bepul API kalitini oling
3. `script.js` faylida `YOUR_API_KEY` o'rniga olingan kalitni kiriting:

```javascript
const OMDB_API_KEY = 'sizning_api_kalitingiz';
```

### 2. Loyihani ishga tushirish

Loyihani ishga tushirish uchun oddiy HTTP server kerak. Quyidagi usullardan birini tanlang:

#### Usul 1: Python yordamida (Python 3 o'rnatilgan bo'lsa)

```bash
# Python 3
python -m http.server 8000

# Yoki Python 2
python -m SimpleHTTPServer 8000
```

Keyin brauzerda `http://localhost:8000` ga kiring.

#### Usul 2: Node.js yordamida (http-server)

```bash
# http-server ni o'rnatish
npm install -g http-server

# Server ishga tushirish
http-server
```

#### Usul 3: VS Code Live Server

VS Code da "Live Server" extension ni o'rnating va `index.html` faylini ochib, "Go Live" tugmasini bosing.

#### Usul 4: To'g'ridan-to'g'ri ochish

Ba'zi brauzerlarda `index.html` faylini to'g'ridan-to'g'ri ochish ham ishlaydi, lekin API so'rovlari CORS sababli ishlamasligi mumkin.

## 📁 Fayl strukturası

```
Movie Search App/
│
├── index.html      # Asosiy HTML fayl
├── styles.css      # CSS stillar
├── script.js       # JavaScript funksiyalar
└── README.md       # Loyiha haqida ma'lumot
```

## 🎯 Foydalanish

1. **Kino qidirish**: Qidiruv maydoniga kino nomini kiriting va "Qidirish" tugmasini bosing yoki Enter tugmasini bosing.

2. **Tafsilotlarni ko'rish**: Har bir kino kartasida "Tafsilotlar" tugmasini bosing.

3. **Sevimlilarga qo'shish**: Kino kartasida yoki tafsilotlar sahifasida "+ Sevimli" tugmasini bosing.

4. **Sevimlilarni ko'rish**: Yuqoridagi "Sevimli Kinolar" tabini bosing.

5. **Sevimlilardan olib tashlash**: Sevimli kino kartasida yoki tafsilotlar sahifasida "Sevimlilardan o'chirish" tugmasini bosing.

## 💾 Ma'lumotlar saqlanishi

Sevimli kinolar brauzerning **localStorage** xotirasida saqlanadi. Bu ma'lumotlar:
- Brauzer cache tozalanmaguncha saqlanadi
- Brauzer o'chirilganda ham saqlanadi
- Har bir brauzer uchun alohida

## 🛠️ Texnologiyalar

- **HTML5** - Markup
- **CSS3** - Styling (Grid, Flexbox, Animatsiyalar)
- **JavaScript (ES6+)** - Funksionallik (Async/Await, Fetch API)
- **OMDB API** - Kino ma'lumotlari

## 📝 API haqida

Bu loyiha [OMDB API](http://www.omdbapi.com/) dan foydalanadi. API:
- Bepul versiyada kuniga 1000 ta so'rov limiti bor
- To'liq kino ma'lumotlarini beradi
- Rating, poster, tafsilotlar va boshqa ma'lumotlarni qo'llab-quvvatlaydi

## 🎨 Dizayn xususiyatlari

- Gradient fonlar
- Hover effektlari
- Smooth animatsiyalar
- Responsive dizayn (mobil, planshet, desktop)
- Modal oynalar
- Loading indikatorlari

## 📄 Litsenziya

Bu loyiha ochiq manba loyihadir va erkin foydalanish uchun yaratilgan.

## 🤝 Yordam

Agar muammo yuzaga kelsa:
1. API kalitini to'g'ri kiriting
2. Internet aloqasini tekshiring
3. Brauzer konsolini ochib xatoliklarni ko'ring (F12)

---

**Yaratuvchi**: Movie Search App
**Versiya**: 1.0.0