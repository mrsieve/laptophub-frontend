<div align="center">

# Frontend Demo : LaptopHub (Laptop & MacBook Store)

![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Pages](https://img.shields.io/badge/Pages-8-2ea44f?style=for-the-badge)
![Responsive](https://img.shields.io/badge/Responsive-Yes-brightgreen?style=for-the-badge)

</div>

---

## ✨ Features

- ម៉ឺនុយផលិតផលចែកតាមប្រភេទ **MacOS / Windows / Gaming / Ultrabook / Business / Student** 
- ម៉ឺនុយផលិតផលអាច Filter និង Sort តាមតម្លៃបាន
- ទំព័រលម្អិតផលិតផល (Product Detail) បង្ហាញ Specs ពេញលេញ
- កន្ត្រកទំនិញ (Cart) សម្រាប់ Add, កែចំនួន, លុប
- Checkout Form មាន Validation ពេញលេញ (COD, Card, ABA PayWay)
- Wishlist (បេះដូង) សម្រាប់រក្សាទុកផលិតផលចូលចិត្ត និង Add to Cart ពី Wishlist បានផ្ទាល់
- Form ទំនាក់ទំនង (Contact) មាន Validation
- Rating/Review System នៅទំព័រដើម
- Responsive ពេញលេញ គ្រប់ទំហំអេក្រង់ (Mobile / Tablet / Desktop)
- Navbar មាន Hamburger Menu, Search, Categories Dropdown, Scroll-to-top
- Routing ពេញលេញជាមួយ React Router (8 pages)
- Deploy-ready សម្រាប់ Vercel

## 📁 Project Structure

```
Laptop-Hub-Frontend/
├── public/
│   ├── favicon.svg
│   └── images/                   → រូបភាពម៉ាកយីហោ និងផលិតផល
├── src/
│   ├── api/                      → cartApi.js, wishlistApi.js (localStorage persistence)
│   ├── assets/                   → រូបភាព, icons ខាងក្នុង
│   ├── components/               → Navbar, Footer, Layout, ProductCard, Drawers...
│   ├── context/                  → CartContext, WishlistContext, ToastContext
│   ├── data/                     → products.js (static product catalog)
│   ├── hooks/                    → useCart.js
│   ├── pages/
│   │   ├── Home.jsx              → ទំព័រដើម (Hero, Categories, Popular, Reviews)
│   │   ├── Shop.jsx              → ម៉ឺនុយពេញលេញ + Filter/Sort
│   │   ├── ProductDetail.jsx     → ព័ត៌មានលម្អិតផលិតផល
│   │   ├── Cart.jsx              → កន្ត្រកទំនិញ
│   │   ├── Checkout.jsx          → Form បញ្ជាទិញ
│   │   ├── About.jsx             → អំពីហាង
│   │   ├── Contact.jsx           → ទំនាក់ទំនង + ផែនទី
│   │   └── NotFound.jsx          → 404
│   ├── routes/
│   │   └── AppRoutes.jsx         → កំណត់ Route ទាំងអស់
│   ├── styles/                   → style.css
│   ├── App.jsx                   → Root component (Providers + Routes)
│   └── main.jsx                  → Entry point
├── index.html
├── package.json
├── vercel.json                   → Vercel deployment config
├── vite.config.js
└── README.md
```

---

## 🚀 How to Run

1. Clone Repository នេះ:
```bash
git clone <repo-url>
cd name-project
```
2. ដំឡើង dependencies:
```bash
npm install
```
3. Run development server:
```bash
npm run dev
```
4. Build សម្រាប់ Production:
```bash
npm run build
```

## 👤 Author

Developed by **Mr. Siev E**

## 📄 License

MIT : see [LICENSE](LICENSE).
