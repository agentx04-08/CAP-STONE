import React, { useEffect, useState } from 'react'
import api from '../../api'

export default function Production() {
  const [orders, setOrders] = useState([])
  const [forecast, setForecast] = useState(null)

  function load() {
    api.get('/admin/production/orders').then(r=>setOrders(r.data.data || r.data))
    api.get('/admin/production/predict').then(r=>setForecast(r.data))
  }

  useEffect(() => { load() }, [])

  async function advance(id, next_stage) {
    await api.put(`/admin/production/orders/${id}/stage`, { next_stage })
    load()
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Production</h1>
      <section>
        <table className="w-full text-sm">
          <thead><tr><th>ID</th><th>Product</th><th>Qty</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {orders.map(o=> (
              <tr key={o.id} className="border-b">
                <td>{o.id}</td>
                <td>{o.product?.name}</td>
                <td>{o.quantity}</td>
                <td>{o.status}</td>
                <td className="space-x-2">
                  {['preparation','assembly','finishing','quality_control','completed'].map(s => (
                    <button key={s} onClick={()=>advance(o.id, s)} className="px-2 py-1 bg-blue-600 text-white rounded text-xs">{s}</button>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {forecast && (
        <section>
          <h2 className="font-semibold">Forecast</h2>
          <div className="text-sm">Expected completed (14d): {forecast.expected_orders_completed}</div>
          <div className="text-sm">Bottlenecks: {forecast.bottlenecks.map(b=>`${b.stage} (${b.count})`).join(', ') || 'None'}</div>
        </section>
      )}
    </div>
  )
}