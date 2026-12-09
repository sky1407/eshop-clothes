# Eshop Clothes

A clothing e-commerce app built with **React 19 + TypeScript**. Users can browse categories, manage a persistent shopping cart, sign in with Google or email/password, and pay with a card through **Stripe** (test mode).

**Live demo:** https://eshop-clothes.vercel.app

## Features

- Product catalog loaded from **Cloud Firestore**, with category previews and category pages
- Authentication with **Firebase Auth** (Google popup and email/password) and a user profile document in Firestore
- Shopping cart with add, remove and quantity controls, persisted to `localStorage` with **redux-persist**
- Checkout with **Stripe Elements** and a serverless function that creates the PaymentIntent
- Payment amount is **calculated on the server** from product IDs, so the client cannot change the price
- Route-based code splitting with `React.lazy` and `Suspense`
- Installable **PWA** with offline caching of the app shell and product images
- Responsive layout and accessible, keyboard-friendly controls

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, TypeScript, styled-components, React Router |
| State | Redux Toolkit, redux-saga, reselect selectors, redux-persist |
| Backend | Firebase Auth, Cloud Firestore (Lite SDK), Vercel serverless function |
| Payments | Stripe (Payment Intents, Card Element) |
| Tooling | Vite, Vitest, Testing Library, oxlint, vite-plugin-pwa |

## Architecture

```
api/                  Vercel serverless function (Stripe PaymentIntent)
shared/               Product catalog and payment validation shared by the API and seed script
scripts/              Firestore seed script
src/
  components/         Reusable UI components (button, cart, product card, forms, ...)
  routes/             Pages (home, shop, category, auth, checkout, navigation layout)
  store/              Redux slices, sagas and memoized selectors per feature (user, categories, cart)
  utils/              Firebase, Stripe and error helpers, test utilities
```

Async side effects (authentication, loading categories) run in **sagas**. Components read state through memoized **selectors** and dispatch typed actions created by `createSlice`.

## Getting started

Requirements: Node.js 22+

```bash
npm install
cp .env.example .env.local   # fill in your Firebase and Stripe keys
npm run seed                 # load the product catalog into Firestore
npm run dev
```

### Environment variables

| Variable | Where it is used |
| --- | --- |
| `VITE_FIREBASE_*` | Firebase web app config (Firebase console → Project settings) |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key (`pk_test_...`) |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_...`), used only by the serverless function |

To test payments locally, run the app with `vercel dev` so the `/api` function is available. Use the Stripe test card `4242 4242 4242 4242` with any future date and any CVC.

### Firestore security rules

`firestore.rules` makes the catalog read-only and lets each user read and write only their own profile document. Publish it in the Firebase console (Firestore → Rules) after seeding.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run the test suite |
| `npm run lint` | Lint with oxlint |
| `npm run seed` | Seed Firestore with the product catalog |

## Credits

Built while following the *Complete React Developer* course by Zero To Mastery, then migrated to Vite, Redux Toolkit and the latest library versions. Product images come from the course materials.
