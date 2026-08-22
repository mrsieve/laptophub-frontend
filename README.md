<div align="center">

# Frontend Demo : LaptopHub (Laptop & MacBook Store)

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-In%20Progress-orange?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-Yes-brightgreen?style=for-the-badge)

</div>

---

## ✨ Features

- ម៉ឺនុយផលិតផលចែកតាមប្រភេទ **MacOS / Windows / Gaming / Ultrabook / Business / Student**
- កន្ត្រកទំនិញ (Cart) និង Wishlist រក្សាទុកនៅលើ localStorage
- Toast notification សម្រាប់ជូនដំណឹងរាល់សកម្មភាព (Add to cart, Wishlist...)
- Layout រួម (Navbar, Footer, Cart/Wishlist Drawer) ប្រើឡើងវិញគ្រប់ទំព័រ
- Responsive ពេញលេញ គ្រប់ទំហំអេក្រង់ (Mobile / Tablet / Desktop)

## 📁 Project Structure

```
Laptop-Hub-Frontend/
├── public/
│   ├── favicon.svg
│   └── images/            → រូបភាពម៉ាកយីហោ និងផលិតផល
├── src/
│   ├── api/               → cartApi.js, wishlistApi.js (localStorage persistence)
│   ├── assets/            → រូបភាព, icons ខាងក្នុង
│   ├── components/        → Navbar, Footer, Layout, ProductCard, Drawers...
│   ├── context/           → CartContext, WishlistContext, ToastContext
│   ├── data/              → products.js (static product catalog)
│   ├── hooks/             → useCart.js
│   ├── styles/            → style.css
│   ├── pages/             → 🚧 កំពុងសាងសង់
│   └── routes/            → 🚧 កំពុងសាងសង់
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 How to Run

1. Clone Repository នេះ:
```bash
git clone <repo-url>
cd Laptop-Hub-Frontend
```
2. ដំឡើង dependencies:
```bash
npm install
```
3. Run development server:
```bash
npm run dev
```
