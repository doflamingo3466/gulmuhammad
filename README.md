# Gul Muhammad Atelier — React Storefront

A multi-page footwear storefront and browser-based admin demo built with React and Vite. The project is organized by responsibility so individual components, pages, layouts and admin modules can be reused or moved without copying the whole application.

## 1. Requirements

- Node.js 20 or newer
- npm
- A modern browser

## 2. Install and run

Open this project folder in VS Code, then run:

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal (normally `http://localhost:5173`).

Create a production build with:

```bash
npm run build
npm run preview
```

## 3. Demo admin account

- URL: `/admin/login`
- Email: `admin@gulmuhammad.pk`
- Password: `admin123`

Change these demo credentials before any real deployment. This LocalStorage demo is not secure authentication.

## 4. Main customer routes

| Route | Purpose |
| --- | --- |
| `/` | Long-form storefront homepage with an automatic hero slider |
| `/collections/men` | Men's footwear |
| `/collections/women` | Women's footwear |
| `/collections/kids` | Kids' footwear |
| `/collections/all` | Full catalogue |
| `/sale` | Products currently marked as on sale by the admin |
| `/product/:id` | Product details and size selection |
| `/bag` | Shopping bag, coupon entry and discounted total |
| `/checkout` | Demo checkout |
| `/account` | Customer sign-in, registration and order history |
| `/contact` | Contact form; messages are saved locally |

## 5. Admin features

- **Overview:** basic store metrics.
- **Catalog & Stock:** create, edit and delete products; set department, subcategory, style, regular price, sale price and sale visibility; set an image URL.
- **Orders & Status:** review demo orders and update their status.
- **Customers:** view registered demo customers.
- **Coupons & Ribbon:** create, pause and remove percentage coupons; configure the storefront announcement ribbon.
- **Contact Messages:** review and delete messages submitted through the contact page.

### How to put an item on sale

1. Sign in to `/admin/login`.
2. Open **Catalog & Stock**.
3. Add a new product or edit an existing product.
4. Enter a **Regular Price**.
5. Enter a lower **Sale Price**.
6. Tick **Show this product on the Sale page**.
7. Publish or save the product.

The product will appear on `/sale` and show the sale price alongside the crossed-out regular price. If the sale price is blank, equal to or greater than the regular price, the product is not treated as a sale item.

### How coupons work

1. Open **Coupons & Ribbon** in the admin dashboard.
2. Create a unique coupon code and set its percentage discount.
3. The customer adds products to the bag and enters the code in **Discount code**.
4. The bag displays the discount amount and the reduced total.
5. Checkout carries the discounted total into the saved demo order.

The seeded demo coupon is `ATELIER15` (15% off).

## 6. Project structure

```text
gul-muhammad-atelier/
├── public/
│   └── assets/                 # Brand logo and static assets
├── design-reference/           # Original Stitch HTML and design notes
├── src/
│   ├── admin/                  # Admin screens and dashboard modules
│   ├── components/             # Reusable UI components and icons
│   ├── context/                # Shared store, cart and session state
│   ├── data/                   # Seed products, categories and hero slides
│   ├── layouts/                # Header, footer and page shell
│   ├── pages/                  # Customer-facing routes
│   ├── services/               # LocalStorage persistence helpers
│   ├── styles/                 # Global and responsive styles
│   └── main.jsx                # App entry point and route registration
├── index.html
├── package.json
└── README.md
```

## 7. Change product and banner images

- Seed products: `src/data/products.js`
- Homepage automatic slider: `src/data/homeSlides.js`
- Department tiles and their image URLs: `src/data/products.js`
- Admin-added products: edit the **Product Image URL** field in Catalog & Stock.

Use a direct, publicly accessible image URL. For a long-term production store, host images in your own media storage rather than relying on third-party image URLs.

## 8. Reusing a component in another React project

For example, to reuse the storefront header:

1. Copy `src/layouts/Header.jsx` into the target project's `src/layouts/` folder.
2. Copy `src/components/Icons.jsx` and `src/data/categories.js` if the target project does not already have equivalents.
3. The header reads cart count, ribbon settings and store data from `useStore`, so either copy `src/context/StoreContext.jsx` and its storage/data dependencies, or replace the `useStore()` calls with props from the target app.
4. Install the dependencies used by this project: `react`, `react-router-dom` and `lucide-react`.
5. Keep the logo file at `public/assets/gul-muhammad-logo.png`, or update the image path in `Header.jsx`.

This separation is intentional: layouts should not contain product-management logic, pages should not duplicate shared cart logic, and admin forms should update the shared store instead of directly manipulating unrelated UI components.

## 9. Local demo limitations

- Users, sessions, products, coupons, contact messages, cart and orders are stored in browser LocalStorage.
- LocalStorage is specific to the browser and device. Clearing site data removes the demo records.
- Demo authentication is not secure. Passwords are stored locally in readable browser storage.
- Checkout does not charge a card, calculate live shipping, or send an order to a server.
- Contact form submissions are saved locally; they are not emailed to the store.
- A real store requires a backend, secure authentication, database, image storage, email service and payment gateway.
