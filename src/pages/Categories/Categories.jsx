import { useState } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Modal } from 'react-bootstrap'
import { toast } from 'sonner'
import DataTable from '../../components/DataTable/DataTable'
import { categories as seed } from '../../data/dummy'
import './Categories.css'

function CategoryForm({ initial, onSave, onClose }) {
  const formik = useFormik({
    initialValues: { name: '', status: 'Active', ...initial },
    validationSchema: Yup.object({ name: Yup.string().required('Name is required') }),
    onSubmit: onSave,
  })
  return (
    <Modal show onHide={onClose} centered>
      <form onSubmit={formik.handleSubmit}>
        <Modal.Header closeButton><Modal.Title>{initial.id ? 'Edit' : 'Add'} Category</Modal.Title></Modal.Header>
        <Modal.Body className="d-flex flex-wrap gap-3">
          <div className="cat-field">
            <label className="form-label">Name</label>
            <input className={`form-control ${formik.touched.name && formik.errors.name ? 'is-invalid' : ''}`} {...formik.getFieldProps('name')} />
            <div className="invalid-feedback">{formik.errors.name}</div>
          </div>
          <div className="cat-field">
            <label className="form-label">Status</label>
            <select className="form-select" {...formik.getFieldProps('status')}>
              <option>Active</option><option>Inactive</option>
            </select>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button type="button" className="btn btn-light" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn btn-primary">Save</button>
        </Modal.Footer>
      </form>
    </Modal>
  )
}

export default function Categories() {
  const [rows, setRows] = useState(seed)
  const [editing, setEditing] = useState(null)

  const save = (v) => {
    setRows(v.id ? rows.map((r) => (r.id === v.id ? v : r)) : [...rows, { ...v, id: Date.now() }])
    toast.success(v.id ? 'Category updated' : 'Category added')
    setEditing(null)
  }
  const remove = (id) => {
    if (!window.confirm('Delete this category?')) return
    setRows(rows.filter((r) => r.id !== id))
    toast.success('Category deleted')
  }

  const columns = [
    { header: 'ID', accessorKey: 'id' },
    { header: 'Name', accessorKey: 'name' },
    { header: 'Status', accessorKey: 'status' },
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
        <h4 className="m-0">Categories</h4>
        <button className="btn btn-primary" onClick={() => setEditing({})}>+ Add Category</button>
      </div>
      <DataTable data={rows} columns={columns} />
      {editing && <CategoryForm initial={editing} onSave={save} onClose={() => setEditing(null)} />}
    </>
  )
}