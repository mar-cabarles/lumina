# eZBai — Online Order (Vanilla JavaScript PWA)

A mobile-first Progressive Web App built with **HTML, CSS and plain JavaScript**. It does not use React, JSX, a bundler, or a JavaScript framework.

## Files

```text
ezbai_vanilla_pwa/
├── README.md
├── app.js
├── icon.png
├── index.html
├── manifest.json
├── service-worker.js
└── styles.css
```

## Run locally

A service worker requires HTTPS or localhost. From this folder, run a local static server, for example:

```bash
python -m http.server 8000
```

Open `http://localhost:8000`.

## Publish to GitHub Pages

1. Upload the seven files to the root of your GitHub Pages repository.
2. In **Settings → Pages**, select the branch and `/ (root)` folder.
3. Open the published HTTPS URL on a phone.
4. Use the browser's **Install app** / **Add to Home Screen** option.

## Included front-end workflows

- English, Tagalog and Bisaya language selector.
- Buyer, Supplier and Admin demo roles.
- Account registration and remembered local session.
- City and subdivision selection; product list is filtered to the selected subdivision.
- Product options/variations, stock and quantity controls.
- Shopping bag, order summary and checkout.
- Cash exact amount / cash change calculation / GCash reference field.
- Supplier product submission with sizes, weights, parts/options, stock and price.
- Admin product approval and availability controls.
- Admin order status updates and admin-only new-order alerts.
- Ride booking, help/bill request and customer order history.
- Local PWA shell caching.

## Demo access

The app seeds demo accounts on first launch. Select **Demo accounts** on the sign-in screen to view the sample IDs and PINs. Demo credentials are only for testing.

## Important production limitations

This is a front-end prototype. Browser `localStorage` is device-specific and is **not** a secure database or shared multi-user system. A customer submitting an order on their phone will not automatically send it to an administrator's phone until a backend/API and authenticated admin notification channel are connected.

Before real public launch, add:
- Secure server-side authentication and password/PIN hashing.
- Shared database and API for users, products, orders, bookings and notifications.
- Image upload/storage for supplier photos.
- Server-side order totals, stock validation and payment verification.
- Push notifications (with permission) or an admin messaging integration.
- Privacy policy, terms, backups, audit logs and production security review.

The sample GCash value and demo accounts are placeholders. Replace them with verified production settings only after backend integration.
