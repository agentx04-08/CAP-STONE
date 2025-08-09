# Unick Enterprises ERP (Monorepo)

Modules
- Backend: Laravel 10 API in `backend`
- Frontend: React + Vite + Tailwind in `frontend`

Setup (Docker Sail recommended)
- See `backend/README.md` and `frontend/README.md`

Key Features
- Inventory Management: SKUs, real-time stock, forecasting, replenishment
- Production Tracking: stages, dashboard, bottleneck detection, MRP-II, JIT, Lean-inspired flows
- Order Processing & Customer Portal: online ordering, status tracking, notifications-ready, inquiries/feedback, logistics placeholder
- Reporting: PDF and Excel for inventory, production, and orders

Auth & Roles
- API uses Laravel Sanctum
- Roles: admin, customer
- Both roles share the same dashboard, with role-based navigation

API Docs
- See `backend/README.md` for endpoints summary

Database
- See Laravel migrations in `backend/database/migrations`
- Seed users and sample data via `php artisan migrate --seed`