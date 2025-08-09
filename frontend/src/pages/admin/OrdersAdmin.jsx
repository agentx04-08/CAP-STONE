import React, { useEffect, useState } from 'react'
import api from '../../api'

export default function OrdersAdmin() {
  const [orders, setOrders] = useState([])
  function load() { api.get('/admin/orders').then(r=>setOrders(r.data.data || r.data)) }
  useEffect(()=>{ load() }, [])

  async function allocate(id) { await api.post(`/admin/orders/${id}/allocate`); load() }
  async function ship(id) { await api.post(`/admin/orders/${id}/ship`, { carrier: 'Lalamove' }); load() }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Orders</h1>
      <table className="w-full text-sm">
        <thead><tr><th>Order No</th><th>Customer</th><th>Status</th><th>Total</th><th>Actions</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-b">
              <td>{o.order_no}</td>
              <td>{o.customer?.name}</td>
              <td>{o.status}</td>
              <td>{o.total_amount}</td>
              <td className="space-x-2">
                <button onClick={()=>allocate(o.id)} className="px-2 py-1 bg-blue-600 text-white rounded text-xs">Allocate</button>
                <button onClick={()=>ship(o.id)} className="px-2 py-1 bg-green-600 text-white rounded text-xs">Ship</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}