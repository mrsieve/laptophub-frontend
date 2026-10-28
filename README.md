<div align="center">

# LaptopHub : Laptop & MacBook Store

</div>

## 🛠️ Tech Stack

**ភាសាសរសេរកូដ និង ឧបករណ៍**

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite&logoColor=white)
![React Router](https://img.shields.io/badge/React%20Router-6-CA4245?style=flat&logo=reactrouter&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![VS Code](https://img.shields.io/badge/VS%20Code-007ACC?style=flat&logo=visualstudiocode&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=flat&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=flat&logo=github&logoColor=white)
![License](https://img.shields.io/badge/License-Non--Commercial-red.svg?style=flat)

---

## ✨ Features

- **Product Catalog**: ម៉ឺនុយផលិតផលចែកតាមប្រភេទ **MacOS / Windows / Gaming / Ultrabook / Business / Student** អាច Filter និង Sort តាមតម្លៃបាន
- **Product Detail**: ទំព័រលម្អិតផលិតផល បង្ហាញ Specs ពេញលេញ
- **Shopping Cart**: Add, កែចំនួន, លុប ហើយរក្សាទុកក្នុង localStorage
- **Wishlist**: ចុចបេះដូងរក្សាទុកផលិតផលចូលចិត្ត និង Add to Cart ពី Wishlist បានផ្ទាល់
- **Checkout Form**: មាន Validation ពេញលេញ (COD, Card, ABA PayWay) ហើយការបញ្ជាទិញជាការក្លែងធ្វើ (demo)
- **Contact Form**: មាន Validation ហើយការផ្ញើសារជាការក្លែងធ្វើ (demo)
- **Rating & Review**: អតិថិជនអាចដាក់ផ្កាយ និងមតិនៅទំព័រដើម
- **Toast Notification**: ជូនដំណឹងរាល់សកម្មភាព (Add to cart, Wishlist...)
- **Responsive ពេញលេញ**: គ្រប់ទំហំអេក្រង់ (Mobile / Tablet / Desktop)
- **Navbar ពេញលេញ**: Hamburger Menu, Search, Categories Dropdown, Scroll-to-top
- **Frontend Only**: ទិន្នន័យជា static ក្នុង `products.js` គ្មាន backend ឬ API ពិតទេ
- **Deploy-ready**: មាន `vercel.json` សម្រាប់ដាក់លើ Vercel

---

## 🧭 Pages & Routes

| Route | Page | មុខងារ |
|---|---|---|
| `/` | Home | Hero, Categories, Popular Products, Reviews |
| `/shop` | Shop | ម៉ឺនុយពេញលេញ + Filter/Sort |
| `/product/:id` | ProductDetail | ព័ត៌មានលម្អិតផលិតផល |
| `/cart` | Cart | កន្ត្រកទំនិញ |
| `/checkout` | Checkout | Form បញ្ជាទិញ |
| `/about` | About | អំពីហាង |
| `/contact` | Contact | ទំនាក់ទំនង + ផែនទី |
| `*` | NotFound | ទំព័រ 404 |

---

## 📁 Project Structure

```
Laptop-Hub-Frontend/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── brand/             → ឡូហ្គោហាង
│       └── products/          → រូបភាពផលិតផល
├── src/
│   ├── api/
│   │   ├── cartApi.js         → Cart (localStorage)
│   │   └── wishlistApi.js     → Wishlist (localStorage)
│   ├── assets/                → banner, logo, icons
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Layout.jsx
│   │   ├── ProductCard.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── WishlistDrawer.jsx
│   │   ├── Loader.jsx
│   │   └── ScrollTop.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── WishlistContext.jsx
│   │   └── ToastContext.jsx
│   ├── data/
│   │   └── products.js        → Static product catalog
│   ├── hooks/
│   │   └── useCart.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Shop.jsx
│   │   ├── ProductDetail.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── routes/
│   │   └── AppRoutes.jsx      → កំណត់ Route ទាំងអស់
│   ├── styles/
│   │   └── style.css
│   ├── utils/
│   │   ├── formatCurrency.js
│   │   ├── productHelpers.js
│   │   └── validators.js
│   ├── App.jsx                → Root (Providers + Routes)
│   └── main.jsx               → Entry point
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vercel.json                → Vercel deployment config
├── vite.config.js
├── LICENSE
└── README.md
```

---

## 🚀 How to Run

1. Clone Repository :

   ```bash
   git clone <url-repo> laptophub-frontend
   cd laptophub-frontend
   ```

2. Install Dependencies :

   ```bash
   npm install
   ```

3. Run Development Server :

   ```bash
   npm run dev
   ```

   បើក Browser ទៅ `http://localhost:5173`

4. Build សម្រាប់ Production :

   ```bash
   npm run build
   ```

5. Preview Production Build :

   ```bash
   npm run preview
   ```

---

## 📄 License

**Non-Commercial License :** អ្នកអាចប្រើ ចម្លង កែប្រែ និងចែកចាយកូដនេះដោយសេរីសម្រាប់គោលបំណងមិនមែនពាណិជ្ជកម្ម (រៀនសូត្រ ស្រាវជ្រាវ ឬ project ផ្ទាល់ខ្លួន) ឲ្យតែរក្សាទុកសេចក្តីជូនដំណឹង Copyright។ ហាមលក់ ផ្តល់អាជ្ញាប័ណ្ណបន្ត ឬយកទៅប្រើរកប្រាក់ បើគ្មានការអនុញ្ញាតជាលាយលក្ខណ៍អក្សរ។ មើលព័ត៌មានលម្អិតក្នុងឯកសារ [LICENSE](LICENSE)។

---

## 👤 Author

**Built with ❤️ and code by Mr. Siev E**
