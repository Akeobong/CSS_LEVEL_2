Ecommerce frontend (minimal)

Files:
- index.html — product listing
- product.html — product detail
- sell.html — seller add-item form
- cart.html — simple cart stored in localStorage
- styles.css — basic styles
- main.js — small client to call backend-ecommerce at http://localhost:5001/api

To try:
1. Run backend-ecommerce (`npm install` then `npm run dev`) on port 5001.
2. Open `New_Project/ecommerce/index.html` in a browser.

Notes:
- Seller actions require a JWT token stored as `token` in localStorage (see `backend-ecommerce/routes/auth.js`).
- Image upload is simplified: the form accepts image URL; I can add file upload later.
