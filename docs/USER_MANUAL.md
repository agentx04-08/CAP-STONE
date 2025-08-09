# User Manual

Logins
- Admin: admin@unick.local / password
- Customer: customer@unick.local / password

Access
- Visit the frontend at http://localhost:5173
- Login; you will be redirected to the shared dashboard

Admin Portal
- Inventory: View materials/products, check forecast and replenishment schedule
- Production: View production orders, advance stages, see forecast and bottlenecks
- Orders: View orders, allocate inventory, schedule shipment
- Reports: Use endpoints to download PDF/Excel (integrate into UI as needed)

Customer Portal
- My Orders: Track order statuses linked to production and inventory
- New Order: Place orders; receive status updates
- Inquiries & Feedback: Send via portal (API endpoints available)

Notifications & Logistics
- Email/SMS/Push can be integrated with Laravel notifications and queue workers
- Logistics integration placeholders provided at shipping endpoint; connect to providers (e.g., Lalamove) via API

MRP/JIT/Lean
- Material consumption occurs at preparation stage
- Finished goods are added to stock at completion
- Forecasting uses a moving average and consumption rates for replenishment planning