# 🛒 Shopping Cart Web Application

## 🚀 Overview

This is a responsive Shopping Cart web application built using **React (Vite)**.
It allows users to browse products, add them to a cart, and view total pricing.

The application integrates with a public API and includes unit testing for key functionality.

---

## 🧰 Tech Stack

* **Framework:** React (Vite)
* **State Management:** Context API + useReducer
* **Testing:** Jest + React Testing Library
* **Styling:** CSS (Responsive Design)

---

## 📦 Features

### ✅ Product Listing

* Fetches products from:
  https://fakestoreapi.com/products
* Displays:

  * Product image
  * Title
  * Price

---

### ✅ Add to Cart

* Add items to cart using button
* Supports multiple items
* Automatically updates quantity for duplicates

---

### ✅ Cart Functionality

* Displays added items
* Shows quantity per item
* Calculates total price dynamically

---

### ✅ Responsive Design

* Fully responsive layout:

  * Desktop
  * Tablet
  * Mobile
* Uses grid + flexbox for layout

---

### ✅ Unit Testing

Includes tests for:

* Product data fetching
* Add to Cart functionality
* Cart state updates

---

## 📁 Project Structure

```
shopping-cart-app/
│
├── src/
│   ├── components/
│   │   ├── ProductList.jsx
│   │   ├── ProductCard.jsx
│   │   └── Cart.jsx
│   │
│   ├── context/
│   │   └── CartContext.jsx
│   │
│   ├── tests/
│   │   ├── ProductList.test.jsx
│   │   └── CartContext.test.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── README.md
├── developer-log.md
├── package.json
├── babel.config.js
├── setupTests.js
└── vite.config.js
```

---

## ⚙️ Setup & Run Instructions

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/shopping-cart-app.git
cd shopping-cart-app
```

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Run the application

```bash
npm run dev
```

App will run on:

```
http://localhost:5174
```

---

## 🧪 Testing Instructions

Run unit tests:

```bash
npm test
```

Expected output:

```
PASS src/tests/ProductList.test.jsx
PASS src/tests/CartContext.test.jsx
```

---

## 🌐 Live Deployment (Optional)

You can deploy using:

* Vercel
* Netlify

Example:

```
https://your-app.vercel.app
```

---

## 🧠 Architecture & Design Decisions

* **Context API + Reducer**

  * Centralized cart state
  * Predictable updates

* **Component-Based Structure**

  * Separation of concerns
  * Reusable UI components

* **Testing Strategy**

  * Focused on core functionality
  * Mocked API responses

---

## 📌 Notes

* API used is public and requires no authentication
* Application is optimized for clarity and maintainability
* No external UI libraries used (pure CSS)

---

## 👨‍💻 Author

Developed as part of a frontend assignment.

---
