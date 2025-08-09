import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Dashboard() {
  const [data, setData] = useState(null)

  useEffect(() => {
    api.get('/dashboard/overview').then(r => setData(r.data))
  }, [])

  if (!data) return <div>Loading...</div>

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <Card title="Inventory">
        <p>Materials: {data.inventory.materials}</p>
        <p>Products: {data.inventory.products}</p>
      </Card>
      <Card title="Production">
        <p>Open: {data.production.open_orders}</p>
        <p>Completed: {data.production.completed}</p>
      </Card>
      <Card title="Orders">
        <p>Pending: {data.orders.pending}</p>
        <p>Shipped: {data.orders.shipped}</p>
        <p>Delivered: {data.orders.delivered}</p>
      </Card>
    </div>
  )
}

function Card({ title, children }) {
  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="font-semibold mb-2">{title}</h2>
      <div className="text-sm space-y-1">{children}</div>
    </div>
  )
}