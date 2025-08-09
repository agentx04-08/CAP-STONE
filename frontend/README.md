# Unick ERP Frontend (React + Vite + Tailwind)

Setup

```
cd frontend
npm i
npm run dev
```

The app proxies API requests to `http://localhost:8000` via Vite config. Ensure the backend is running.

Auth
- Login at /login with seeded users:
  - admin@unick.local / password
  - customer@unick.local / password

Role-based UI
- Both roles land on the same dashboard, with role-specific nav:
  - Admin: Inventory, Production, Orders
  - Customer: My Orders, New Order