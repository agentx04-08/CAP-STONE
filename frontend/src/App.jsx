import React from 'react'
import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/admin/Inventory'
import Production from './pages/admin/Production'
import OrdersAdmin from './pages/admin/OrdersAdmin'
import OrdersCustomer from './pages/customer/OrdersCustomer'
import NewOrder from './pages/customer/NewOrder'

function Layout({ children }) {
  const role = localStorage.getItem('role')
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between">
          <div className="font-bold">Unick ERP</div>
          <nav className="space-x-4">
            <Link to="/">Dashboard</Link>
            {role === 'admin' && (<>
              <Link to="/admin/inventory">Inventory</Link>
              <Link to="/admin/production">Production</Link>
              <Link to="/admin/orders">Orders</Link>
            </>)}
            {role === 'customer' && (<>
              <Link to="/customer/orders">My Orders</Link>
              <Link to="/customer/orders/new">New Order</Link>
            </>)}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-4">{children}</main>
    </div>
  )
}

function RequireAuth({ children }) {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<RequireAuth><Layout><Dashboard /></Layout></RequireAuth>} />
      <Route path="/admin/inventory" element={<RequireAuth><Layout><Inventory /></Layout></RequireAuth>} />
      <Route path="/admin/production" element={<RequireAuth><Layout><Production /></Layout></RequireAuth>} />
      <Route path="/admin/orders" element={<RequireAuth><Layout><OrdersAdmin /></Layout></RequireAuth>} />
      <Route path="/customer/orders" element={<RequireAuth><Layout><OrdersCustomer /></Layout></RequireAuth>} />
      <Route path="/customer/orders/new" element={<RequireAuth><Layout><NewOrder /></Layout></RequireAuth>} />
    </Routes>
  )
}