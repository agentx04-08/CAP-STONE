# API Documentation (Summary)

Base URL: /api
Auth: Bearer token via Laravel Sanctum

Auth
- POST /auth/register
- POST /auth/login
- POST /auth/logout

Shared
- GET /dashboard/overview

Admin (requires role=admin)
- Inventory
  - GET /admin/materials
  - POST /admin/materials
  - PUT /admin/materials/{id}
  - DELETE /admin/materials/{id}
  - GET /admin/products
  - POST /admin/products
  - PUT /admin/products/{id}
  - DELETE /admin/products/{id}
  - GET /admin/inventory
  - POST /admin/inventory/adjust
  - GET /admin/inventory/forecast?window=14
  - GET /admin/inventory/replenishment
- Production
  - GET /admin/production/dashboard
  - POST /admin/production/orders
  - GET /admin/production/orders
  - PUT /admin/production/orders/{id}/stage
  - GET /admin/production/predict?horizon=14
- Orders
  - GET /admin/orders
  - POST /admin/orders
  - GET /admin/orders/{id}
  - PUT /admin/orders/{id}/status
  - POST /admin/orders/{id}/allocate
  - POST /admin/orders/{id}/ship
- Reports
  - GET /admin/reports/inventory/pdf
  - GET /admin/reports/inventory/excel
  - GET /admin/reports/production/pdf
  - GET /admin/reports/production/excel
  - GET /admin/reports/orders/pdf
  - GET /admin/reports/orders/excel

Customer
- GET /customer/profile
- GET /customer/orders
- POST /customer/orders
- GET /customer/orders/{id}
- POST /customer/inquiries
- POST /customer/feedback