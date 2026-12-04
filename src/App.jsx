import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import Layout from './components/Layout/Layout';
import Login from './pages/Login/Login';
import Overview from './pages/Overview/Overview';
import Products from './pages/Products/Products';
import Categories from './pages/Categories/Categories';
import Enquiries from './pages/Enquiries/Enquiries';
import './App.css'

const Protected = ({ children }) =>
  localStorage.getItem('user') ? children : <Navigate to="/login" replace />

export default function App() {
  return (
    <>
      <Toaster richColors position="top-right" />
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Protected><Layout /></Protected>}>
          <Route index element={<Overview />} />
          <Route path="products" element={<Products />} />
          <Route path="categories" element={<Categories />} />
          <Route path="enquiries" element={<Enquiries />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}