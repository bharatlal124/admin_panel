import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import './Layout.css'

const tabs = [
  { to: '/', label: 'Overview' },
  { to: '/products', label: 'Products' },
  { to: '/categories', label: 'Categories' },
  { to: '/enquiries', label: 'Enquiries' },
]

export default function Layout() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user'))

  const logout = () => {
    localStorage.removeItem('user')
    toast.success('Logged out')
    navigate('/login')
  }

  return (
    <div className="layout">
      <header className="topbar d-flex justify-content-between align-items-center px-4">
        <h5 className="m-0 fw-bold">MyLogo</h5>
        <div className="d-flex align-items-center gap-3">
          <div className="text-end lh-sm">
            <div className="fw-semibold">{user.name}</div>
            <small className="text-muted">{user.email}</small>
          </div>
          <button className="btn btn-outline-danger btn-sm" onClick={logout}>Logout</button>
        </div>
      </header>

      <div className="body">
        <aside className="sidebar">
          {tabs.map((t) => (
            <NavLink key={t.to} to={t.to} end={t.to === '/'} className="side-link">
              {t.label}
            </NavLink>
          ))}
        </aside>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  )
}