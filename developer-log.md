# 🧠 Developer Log

## AI Strategy
- Broke application into components (ProductList, ProductCard, Cart)
- Used Context API for global state management
- Leveraged AI to scaffold initial structure and testing setup

---

## Human Audit

1. Fixed Cart Context issue in tests  
   → Wrapped components with CartProvider in test environment

2. Resolved Jest + Vite compatibility  
   → Added Babel config and jsdom environment

3. Fixed React import issue  
   → Added explicit React imports for Jest compatibility

---

## Verification

- Used AI to generate unit test cases for:
  - Product fetching
  - Cart addition logic

- Verified edge cases manually:
  - Adding duplicate items increases quantity
  - Cart total updates correctly