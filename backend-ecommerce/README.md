Ecommerce backend

To run:

1. Install dependencies:

```bash
npm install
```

2. Start in dev mode (requires nodemon):

```bash
npm run dev
```

Notes:
- API base: `http://localhost:5001/api`
- Auth routes: `POST /api/auth/register`, `POST /api/auth/login` (returns JWT)
- Menu routes: `GET /api/menu`, `GET /api/menu/:id`, `POST /api/menu` (authenticated sellers — accepts multipart/form-data with `image` file),
  `PUT /api/menu/:id` (authenticated owner or admin — accepts multipart/form-data), `DELETE /api/menu/:id`.
- Uploaded files are available under `/uploads/<filename>` served by the server.

Using provided images:

- Place any images you want the site to use into `backend-ecommerce/uploads/`.
- Recommended filenames already referenced in `data/settings.json`:
    - `holiday-mall.jpg` → used for the featured banner and lifestyle category.
    - `cat-clothes.jpg`, `cat-bags.jpg`, `cat-accessories.jpg` → optional category images.
- Alternatively, open the frontend admin page (`admin-banner.html`) and upload images there; uploads will be saved into `/uploads` and `data/settings.json` will be updated automatically by the backend.
