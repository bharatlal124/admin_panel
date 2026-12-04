import { products, categories, enquiries } from '../../data/dummy'
import './Overview.css'

export default function Overview() {
  const stats = [
    ['Products', products.length],
    ['Categories', categories.length],
    ['Enquiries', enquiries.length],
  ]
  return (
    <>
      <h4 className="mb-4">Overview</h4>
      <div className="d-flex flex-wrap gap-3">
        {stats.map(([label, count]) => (
          <div key={label} className="stat-card">
            <small className="text-muted">{label}</small>
            <h2 className="m-0">{count}</h2>
          </div>
        ))}
      </div>
    </>
  )
}