# BookHaven — Online Bookstore

A full-stack e-commerce web application for an online bookstore, built for the
UKI Kilinochchi Full-Stack Web Development assignment.

Customers can browse books, search and filter the catalogue, save books to a
wishlist, add them to a cart, and request books from the admin. The admin can
manage the book catalogue and accept or reject customer requests from a
dashboard with live statistics.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | React.js (Vite), React Router DOM, Axios, React Icons, React Toastify |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT (jsonwebtoken) + bcryptjs password hashing |
| Validation | express-validator (backend) + custom checks (frontend) |

## Project structure

```
bookhaven/
├── backend/
│   ├── config/db.js            # MongoDB connection
│   ├── models/                 # User, Book, CartItem, WishlistItem, Request
│   ├── middleware/              # JWT auth (protect/isAdmin), validators
│   ├── controllers/             # business logic for each feature
│   ├── routes/                  # Express routers, mounted in server.js
│   ├── seed.js                  # creates an admin account + sample books
│   └── server.js                # app entry point
└── frontend/
    └── src/
        ├── api/axios.js          # shared Axios instance + JWT interceptor
        ├── context/AuthContext.jsx
        ├── components/           # Navbar, BookCard, Pagination, route guards
        ├── pages/                # customer-facing pages
        └── pages/admin/          # admin dashboard, book & request management
```

## How the pieces connect (read this before your review)

1. **Frontend → Backend**: every page calls the shared `api` Axios instance
   (`frontend/src/api/axios.js`). A request interceptor automatically attaches
   the JWT token from `localStorage` to the `Authorization` header.
2. **Backend → Database**: `server.js` calls `connectDB()` once on startup.
   Each controller uses a Mongoose model to read/write MongoDB — there is no
   in-memory array anywhere; every piece of data survives a server restart.
3. **Auth flow**: `POST /api/auth/register` hashes the password with bcrypt
   and returns a JWT. `POST /api/auth/login` checks the hash with
   `bcrypt.compare`. The frontend stores the token and decodes the user's
   role from the response (not from the token itself) to decide whether to
   show the admin dashboard or the customer pages.
4. **Route protection**: `middleware/authMiddleware.js` exports `protect`
   (verifies the JWT, attaches `req.user`) and `isAdmin` (must run after
   `protect`, blocks non-admins). On the frontend, `ProtectedRoute.jsx` and
   `AdminRoute.jsx` do the equivalent check before rendering a page.
5. **Cart / Wishlist**: each is its own Mongoose collection linking a `user`
   to a `book`, with a unique index on `(user, book)` so the same book can't
   be added twice — adding a duplicate updates the quantity instead.
6. **Request workflow**: a customer creates a `Request` document
   (`pending`). The admin's `/admin/requests` page lists them and calls
   `PUT /api/requests/:id/status` to set `accepted` or `rejected`. The
   customer sees the live status on `/my-requests`.

## Setup instructions

### 1. Backend

```bash
cd backend
npm install

```

Open `.env` and fill in:
- `MONGO_URI` — your MongoDB Atlas connection string
- `JWT_SECRET` — any long random string

Then seed the database with sample books and one admin account:

```bash
node seed.js
```

Start the backend:

```bash
npm run dev
```

The API runs at `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
npm install



`.env` should contain `VITE_API_URL=http://localhost:5000/api` (default is
already correct for local development).

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## Login details

| Role | Email | Password |
|---|---|---|
| Admin | `admin@bookhaven.com` | `Admin@123` |
| Customer | Register your own via the Sign Up page | — |

> Change the admin password after seeding if you deploy this publicly.

## Environment variables (no secret values)

**Backend** (`backend/.env`): `PORT`, `MONGO_URI`, `JWT_SECRET`,
`JWT_EXPIRES_IN`, `CLIENT_URL`.

**Frontend** (`frontend/.env`): `VITE_API_URL`.

## Main workflow

- **Customer**: register/login → browse catalogue (search, filter by
  category, paginated) → view book details → add to cart or wishlist →
  request a book (or request everything in the cart at once) → track
  request status on "My Requests".
- **Admin**: login with the admin account → dashboard shows live counts
  (users, books, requests, accepted, rejected, banned) → "Manage Books" for
  full CRUD on the catalogue → "Manage Requests" to accept or reject pending
  customer requests, filterable by status.

## Validation implemented

**Frontend**: required-field checks, email format, password length +
confirm-match, phone format, price/stock checks, empty-cart check before
requesting.

**Backend**: required-field validation (express-validator), duplicate email
on registration, invalid login credentials, invalid/expired JWT, role-based
access control, duplicate cart/wishlist prevention, and consistent
`{ success, message }` JSON responses on every endpoint.

## Features implemented for extra marks

- Search and category filter on the book catalogue
- Pagination on the catalogue, admin books table, and admin requests table
- Toastify notifications for every user action
- React Icons used consistently across the UI
- Responsive layout (CSS grid, flex-wrap)
- Admin dashboard with live statistics

**Not implemented (left as hooks for you to add):** Nodemailer email
notifications and Cloudinary image uploads were intentionally left out
because they require your own email/Cloudinary credentials. Currently book
covers are just image URLs — swapping that for a real upload only requires
adding an upload route and pointing `coverImage` at the returned URL.

## Challenges faced

- Preventing duplicate cart/wishlist entries was solved with a unique
  compound MongoDB index on `(user, book)`, with the controller catching the
  case and updating quantity instead of failing silently.
- Keeping the admin and customer login on a 
single form while still
  enforcing role-based access required trusting only the *database's* stored
  role, never anything the client sends.

## Future improvements

- Wire up Nodemailer for request-status emails and the contact form
- Move book cover images to Cloudinary instead of plain URLs
- Add order history / checkout flow once a request is accepted
- Add unit tests for controllers
# Full-Stack-E-Commerce-Web-Application
