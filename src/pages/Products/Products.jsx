import { useState } from 'react'
import { toast } from 'sonner'
import DataTable from '../../components/DataTable/DataTable'
import ProductForm from './ProductForm'
import { products as seed } from '../../data/dummy'
import './Products.css'

export default function Products() {
  const [rows, setRows] = useState(seed)
  const [editing, setEditing] = useState(null) // null = closed, {} = add, row = edit

  const save = (values) => {
    // values.id ? await api.put(`/products/${values.id}`, values) : await api.post('/products', values)
    setRows(values.id
      ? rows.map((r) => (r.id === values.id ? values : r))
      : [...rows, { ...values, id: Date.now() }])
    toast.success(values.id ? 'Product updated' : 'Product added')
    setEditing(null)
  }

  const remove = (id) => {
    if (!window.confirm('Delete this product?')) return
    // await api.delete(`/products/${id}`)
    setRows(rows.filter((r) => r.id !== id))
    toast.success('Product deleted')
  }

  const columns = [
    { header: 'ID', accessorKey: 'id' },
    { header: 'Name', accessorKey: 'name' },
    { header: 'Category', accessorKey: 'category' },
    { header: 'Price', accessorKey: 'price' },
    { header: 'Stock', accessorKey: 'stock' },
    {
      header: 'Actions',
      cell: ({ row }) => (
        <div className="d-flex gap-2">
          <button className="btn btn-sm btn-outline-primary" onClick={() => setEditing(row.original)}>Edit</button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => remove(row.original.id)}>Delete</button>
        </div>
      ),
    },
  ]

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h4 className="m-0">Products</h4>
        <button className="btn btn-primary" onClick={() => setEditing({})}>+ Add Product</button>
      </div>
      <DataTable data={rows} columns={columns} />
      {editing && <ProductForm initial={editing} onSave={save} onClose={() => setEditing(null)} />}
    </>
  )
}