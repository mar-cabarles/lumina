# eZBai Online Order

React + Vite application for the eZBai community ordering and services experience.

## Requirements

- Node.js 20 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## GitHub setup

1. Create a **private** GitHub repository first.
2. Extract this project ZIP.
3. Open a terminal in the extracted project folder.
4. Run:

   ```bash
   git init
   git add .
   git commit -m "Prepare eZBai React app"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

5. In GitHub, open **Settings → Pages**.
6. Set the build/deployment source to **GitHub Actions**.
7. Push to `main`; the included workflow builds and deploys the app.

## Important: current prototype limitations

- The existing app code is preserved in `src/App.jsx`; this setup does not convert it into a production backend.
- Current accounts, orders, products, and other records are stored in the visitor's browser using `localStorage`. They are not shared between different phones or users.
- The current client-side PIN/login flow is suitable only for a prototype. It is not secure authentication. Do not use real customer accounts or sensitive information until a backend with server-side authentication and authorization is added.
- Sample account records and payment/contact details are present in the app source. Review and replace/remove any test or private details before making the repository public.
- Never commit real passwords, API secrets, private keys, or payment credentials.

## Suggested next production steps

1. Add a secure backend/database (for example, Supabase or Firebase).
2. Move authentication, role permissions, order creation, and payment verification to trusted server-side functions.
3. Add image storage and upload validation.
4. Add order notifications and audit logs.
5. Configure production payment handling only after the business process is finalized.
