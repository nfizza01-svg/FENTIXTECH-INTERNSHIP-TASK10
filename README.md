# 🪑 Furnitur — Furniture E-Commerce Website

> **Fentix Internship — Task #10**  
> Convert a Figma Design into a fully functional E-Commerce Website using HTML, CSS & JavaScript.

---

## 📌 Task Overview

This project was assigned as **Task No. 10** during the **Fentix Internship Program**. The objective was to take a provided Figma design for a furniture e-commerce store called **"Furnitur"** and convert it into a fully functional, responsive website using only HTML, CSS, and Vanilla JavaScript — no frameworks allowed.

**Figma Design Link:** [Furnitur E-Commerce – Community](https://www.figma.com/design/2GFNLOXfGafszBJbhhWIt3/Furniture-E-commerce--Community-)

---

## 🎯 Evaluation Criteria

| Criteria | Weightage |
|----------|-----------|
| Design Implementation (Pixel Perfect) | 50% |
| JavaScript Functionality | 50% |

---

## ✅ Requirements Completed

### Design Requirements
- [x] Matched Figma design as closely as possible
- [x] Proper spacing, typography, colors, and alignment
- [x] Fully responsive (mobile, tablet, desktop)
- [x] Furniture products and categories from the design included
- [x] Industry-standard folder structure followed

### JavaScript Requirements
- [x] **Dynamic Product Rendering** — All 12 products stored in a JS array, cards generated dynamically, no hardcoded HTML
- [x] **Category Filtering** — 6 categories (Lighting, Chairs, Tables, Sofas, Decor, Storage), instant filter with no page refresh
- [x] **Persistent Shopping Cart** — Add to Cart, navbar count updates, data saved in `localStorage`, survives page refresh
- [x] **Product Search** — Live search bar filters products by name as you type

---

## 🌐 Pages Built

| Page | File | Description |
|------|------|-------------|
| Homepage | `index.html` | Hero, product grid, category filters, search |
| Shopping Cart | `cart.html` | Cart items, quantity control, order summary |
| Customer Information | `customer-info.html` | Checkout Step 2 — personal details form |
| Shipping & Payment | `shipping.html` | Checkout Step 3 — courier + payment selection |
| Review & Confirmation | `review.html` | Checkout Step 4 — final order review |
| Order Tracking | `tracking.html` | Shipping timeline tracker |
| Register / Login | `login.html` | Account creation and sign-in |

---

## 📁 Folder Structure

```
furnitur/
│
├── index.html
├── cart.html
├── customer-info.html
├── shipping.html
├── review.html
├── tracking.html
├── login.html
│
├── css/
│   ├── style.css          ← Global shared styles
│   ├── home.css
│   ├── cart.css
│   ├── shipping.css
│   ├── review.css
│   ├── tracking.css
│   └── login.css
│
└── js/
    ├── data.js            ← Products array + cart utility functions
    ├── components.js      ← Shared components (navbar, footer, checkout steps)
    ├── home.js            ← Homepage logic (filter, search, render)
    └── cart.js            ← Cart CRUD operations
```


## 🛠️ Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Page structure and semantics |
| CSS3 | Styling, responsive layout, animations |
| Vanilla JavaScript | Dynamic rendering, filtering, localStorage |
| Google Fonts (Inter) | Typography |
| Unsplash | Product images |

---

## ✨ Key Features

- **Dynamic Product Cards** — All products rendered from a JS data array
- **Category Filter** — Instant filtering by furniture category, no page reload
- **Live Search** — Products filter in real-time as user types
- **Persistent Cart** — Cart data saved in `localStorage`, survives refresh
- **4-Step Checkout** — Cart → Info → Shipping → Review with animated progress bar
- **Checkout Data Persistence** — Customer info pre-filled on revisit
- **Responsive Design** — Works on mobile, tablet, and desktop
- **Toast Notifications** — Feedback on add to cart, form errors, voucher apply

---


## 👨‍💻 Developed By

**Fizza Nadeem Khan**  
Fentix Internship Program — Task #10  
[GitHub Profile](https://github.com/nfizza01-svg/)

---

*Furnitur © 2024 — Built as part of Fentix Internship Program*
