# Rasoii – Food Delivery Web Application

Rasoii is a complete MERN food-delivery project with three independent applications:

- `frontend` – customer storefront built with React and Vite
- `admin` – protected administration dashboard built with React and Vite
- `backend` – Express, MongoDB, JWT, Multer, and optional Stripe API

## Completed functionality

### Customer application

- Registration, login, persistent sessions, and logout
- Responsive menu with category filters and dish search
- Guest cart and authenticated server-side cart
- Add, decrease, remove, and set item quantities
- Promo code support (`RASOII10` gives 10% off)
- Validated delivery-address form
- Cash on Delivery checkout
- Optional Stripe Checkout for online payments
- Payment verification page
- Order history, order status, and eligible order cancellation
- Loading, empty, success, and error states

### Admin application

- Dedicated administrator login
- Protected food and order APIs
- Add food with image validation and upload
- List, search, edit, hide/show, and delete food items
- View full customer order and delivery details
- View payment method and payment status
- Update fulfilment status from Food Processing to Delivered

### Backend

- Versioned REST-style routes under `/api`
- JWT Bearer authentication and role-based authorization
- Request validation and consistent status codes
- Secure user ownership for cart and order operations
- Server-calculated prices, discount, delivery fee, and total
- Image type/size validation and cleanup on replacement/deletion
- Environment-based CORS, database, client, and payment configuration
- Health endpoint and automated helper tests

## Final folder structure

```text
Rasoii-Completed/
├── admin/
│   ├── src/
│   ├── public/
│   ├── .env.example
│   └── package.json
├── backend/
│   ├── Controller/
│   ├── Routes/
│   ├── config/
│   ├── middleware/
│   ├── model/
│   ├── scripts/
│   ├── tests/
│   ├── uploads/
│   ├── utils/
│   ├── .env.example
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   ├── public/
│   ├── .env.example
│   └── package.json
└── README.md
```

## Prerequisites

- Node.js 20.19 or newer
- npm
- MongoDB Atlas or a local MongoDB server
- A Stripe test account only if online payments are required

## 1. Configure and start the backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`, then configure at least:

```env
PORT=9000
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-long-random-secret
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:3000
```

For optional online payments, also configure:

```env
STRIPE_SECRET_KEY=your-stripe-test-secret-key
STRIPE_CURRENCY=inr
```

Start the backend:

```bash
npm run dev
```

The health check is available at `http://localhost:9000/api/health`.

## 2. Create the administrator account

In `backend/.env`, set:

```env
ADMIN_NAME=Rasoii Admin
ADMIN_EMAIL=your-admin-email@example.com
ADMIN_PASSWORD=your-strong-admin-password
```

Then run once from the backend folder:

```bash
npm run seed:admin
```

This command safely creates the admin account or updates the matching account to the admin role.

## 3. Start the customer frontend

```bash
cd frontend
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:9000
```

Start it:

```bash
npm run dev
```

Open `http://localhost:5173`.

## 4. Start the admin dashboard

```bash
cd admin
npm install
```

Copy `.env.example` to `.env`:

```env
VITE_API_URL=http://localhost:9000
VITE_STOREFRONT_URL=http://localhost:5173
```

Start it:

```bash
npm run dev
```

Open `http://localhost:3000` and sign in with the seeded administrator account.

## Verification commands

Backend:

```bash
npm test
npm run check
```

Customer frontend and admin dashboard:

```bash
npm run lint
npm run build
```

## Main API routes

| Area | Method and path | Access |
| --- | --- | --- |
| Health | `GET /api/health` | Public |
| Authentication | `POST /api/auth/register` | Public |
| Authentication | `POST /api/auth/login` | Public |
| Food | `GET /api/foods` | Public |
| Food management | `POST/PATCH/DELETE /api/foods` | Admin |
| Cart | `/api/cart` | Logged-in user |
| Place order | `POST /api/orders` | Logged-in user |
| My orders | `GET /api/orders/mine` | Logged-in user |
| All orders/status | `/api/orders/all`, `/api/orders/:id/status` | Admin |

## Important security notes

- Real `.env` files are intentionally excluded. Never commit or share database passwords, JWT secrets, or Stripe secret keys.
- Public registration always creates a normal user. Administrator access is created only through the seed command.
- Product prices and order totals are calculated again on the backend; totals sent by a browser are not trusted.
- Uploaded images are stored on local disk. For production hosting with temporary filesystems, replace Multer disk storage with Cloudinary, Amazon S3, or another persistent object store.
