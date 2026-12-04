import { useFormik } from 'formik'
import * as Yup from 'yup'
import { Modal } from 'react-bootstrap'
import ReactQuill from 'react-quill-new'
import { categories } from '../../data/dummy'
import './ProductForm.css'

export default function ProductForm({ initial, onSave, onClose }) {
  const formik = useFormik({
    initialValues: {
      name: '', category: '', price: '', stock: '', description: '', ...initial,
    },
    validationSchema: Yup.object({
      name: Yup.string().required('Name is required'),
      category: Yup.string().required('Select a category'),
      price: Yup.number().typeError('Enter a number').positive().required('Price is required'),
      stock: Yup.number().typeError('Enter a number').min(0).required('Stock is required'),
    }),
    onSubmit: onSave,
  })

  const error = (n) => formik.touched[n] && formik.errors[n]

  return (
    <Modal show onHide={onClose} size="lg" centered>
      <form onSubmit={formik.handleSubmit}>
        <Modal.Header closeButton>
          <Modal.Title>{initial.id ? 'Edit' : 'Add'} Product</Modal.Title>
        </Modal.Header>

        <Modal.Body className="d-flex flex-wrap gap-3">
          <div className="field">
            <label className="form-label">Name</label>
            <input className={`form-control ${error('name') ? 'is-invalid' : ''}`} {...formik.getFieldProps('name')} />
            <div className="invalid-feedback">{formik.errors.name}</div>
          </div>

          <div className="field">
            <label className="form-label">Category</label>
            <select className={`form-select ${error('category') ? 'is-invalid' : ''}`} {...formik.getFieldProps('category')}>
              <option value="">Select</option>
              {categories.map((c) => <option key={c.id}>{c.name}</option>)}
            </select>
            <div className="invalid-feedback">{formik.errors.category}</div>
          </div>

          <div className="field">
            <label className="form-label">Price</label>
            <input className={`form-control ${error('price') ? 'is-invalid' : ''}`} {...formik.getFieldProps('price')} />
            <div className="invalid-feedback">{formik.errors.price}</div>
          </div>

          <div className="field">
            <label className="form-label">Stock</label>
            <input className={`form-control ${error('stock') ? 'is-invalid' : ''}`} {...formik.getFieldProps('stock')} />
            <div className="invalid-feedback">{formik.errors.stock}</div>
          </div>

          <div className="field-full">
            <label className="form-label">Description</label>
            <ReactQuill theme="snow" value={formik.values.description}
              onChange={(v) => formik.setFieldValue('description', v)} />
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