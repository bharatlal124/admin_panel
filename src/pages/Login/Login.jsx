import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import './Login.css'

export default function Login() {
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Email is required'),
      password: Yup.string().min(6, 'Min 6 characters').required('Password is required'),
    }),
    onSubmit: (values) => {
      // const { data } = await api.post('/login', values)
      localStorage.setItem('user', JSON.stringify({ name: 'Admin', email: values.email }))
      toast.success('Login successful')
      navigate('/')
    },
  })

  const field = (name, type, label) => (
    <div className="mb-3">
      <label className="form-label">{label}</label>
      <input type={type} className={`form-control ${formik.touched[name] && formik.errors[name] ? 'is-invalid' : ''}`}
        {...formik.getFieldProps(name)} />
      <div className="invalid-feedback">{formik.errors[name]}</div>
    </div>
  )

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={formik.handleSubmit}>
        <h4 className="text-center mb-4">Admin Login</h4>
        {field('email', 'email', 'Email')}
        {field('password', 'password', 'Password')}
        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  )
}