import React, { useEffect, useState } from 'react'
import api from '../../api'

export default function Inventory() {
  const [materials, setMaterials] = useState([])
  const [products, setProducts] = useState([])
  const [forecast, setForecast] = useState([])

  useEffect(() => {
    api.get('/admin/inventory').then(r=>{
      setMaterials(r.data.materials)
      setProducts(r.data.products)
    })
    api.get('/admin/inventory/forecast').then(r=>setForecast(r.data))
  }, [])

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Inventory</h1>
      <section>
        <h2 className="font-semibold mb-2">Materials</h2>
        <table className="w-full text-sm">
          <thead><tr><th className="text-left">SKU</th><th>Name</th><th>Stock</th><th>ROP</th></tr></thead>
          <tbody>
          {materials.map(m=> (
            <tr key={m.id} className="border-b"><td>{m.sku}</td><td>{m.name}</td><td>{m.current_stock}</td><td>{m.reorder_point}</td></tr>
          ))}
          </tbody>
        </table>
      </section>
      <section>
        <h2 className="font-semibold mb-2">Products</h2>
        <table className="w-full text-sm">
          <thead><tr><th className="text-left">SKU</th><th>Name</th><th>Stock</th></tr></thead>
          <tbody>
          {products.map(p=> (
            <tr key={p.id} className="border-b"><td>{p.sku}</td><td>{p.name}</td><td>{p.current_stock}</td></tr>
          ))}
          </tbody>
        </table>
      </section>
      <section>
        <h2 className="font-semibold mb-2">Forecast</h2>
        <table className="w-full text-sm">
          <thead><tr><th>SKU</th><th>Name</th><th>Avg Daily</th><th>Forecast Req</th><th>Suggested Reorder</th></tr></thead>
          <tbody>
          {forecast.map(f=> (
            <tr key={f.material_id} className="border-b"><td>{f.sku}</td><td>{f.name}</td><td>{f.avg_daily_usage}</td><td>{f.forecast_required}</td><td>{f.suggested_reorder_qty}</td></tr>
          ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}