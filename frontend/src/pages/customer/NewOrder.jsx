import React, { useEffect, useState } from 'react'
import api from '../../api'

export default function NewOrder() {
  const [products, setProducts] = useState([])
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('')

  useEffect(()=>{ api.get('/admin/products').then(r=>setProducts(r.data.data || r.data)) }, [])

  function addItem(product_id) {
    const exists = items.find(i=>i.product_id===product_id)
    if (exists) setItems(items.map(i=> i.product_id===product_id ? {...i, quantity: i.quantity+1} : i))
    else setItems([...items, { product_id, quantity: 1 }])
  }

  async function submit() {
    await api.post('/customer/orders', { items })
    setItems([])
    setMessage('Order submitted!')
  }

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">New Order</h1>
      {message && <div className="text-green-700">{message}</div>}
      <section>
        <h2 className="font-semibold mb-2">Products</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {products.map(p => (
            <div key={p.id} className="bg-white rounded shadow p-3">
              <div className="font-semibold">{p.name}</div>
              <div className="text-sm">Stock: {p.current_stock}</div>
              <div className="text-sm">Price: ₱{p.price}</div>
              <button onClick={()=>addItem(p.id)} className="mt-2 px-3 py-1 bg-blue-600 text-white rounded text-sm">Add</button>
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className="font-semibold mb-2">Cart</h2>
        <table className="w-full text-sm">
          <thead><tr><th>Product</th><th>Qty</th></tr></thead>
          <tbody>
            {items.map((i,idx)=> (
              <tr key={idx} className="border-b">
                <td>{products.find(p=>p.id===i.product_id)?.name}</td>
                <td>
                  <input type="number" min="1" value={i.quantity} onChange={e=>{
                    const qty = parseInt(e.target.value||'1',10)
                    setItems(items.map((x,j)=> j===idx?{...x,quantity:qty}:x))
                  }} className="w-20 border rounded px-2 py-1" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length>0 && <button onClick={submit} className="mt-3 px-4 py-2 bg-green-600 text-white rounded">Submit Order</button>}
      </section>
    </div>
  )
}