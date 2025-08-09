import React, { useEffect, useState } from 'react'
import api from '../../api'

export default function OrdersCustomer() {
  const [orders, setOrders] = useState([])
  useEffect(()=>{ api.get('/customer/orders').then(r=>setOrders(r.data.data || r.data)) }, [])
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">My Orders</h1>
      <table className="w-full text-sm">
        <thead><tr><th>Order No</th><th>Status</th><th>Total</th></tr></thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-b">
              <td>{o.order_no}</td>
              <td>{o.status}</td>
              <td>{o.total_amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}