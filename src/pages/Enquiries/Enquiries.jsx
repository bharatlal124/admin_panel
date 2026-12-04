import { useState } from 'react'
import { toast } from 'sonner'
import DataTable from '../../components/DataTable/DataTable'
import { enquiries as seed } from '../../data/dummy'
import './Enquiries.css'

export default function Enquiries() {
  const [rows, setRows] = useState(seed)

  const remove = (id) => {
    if (!window.confirm('Delete this enquiry?')) return
    setRows(rows.filter((r) => r.id !== id))
    toast.success('Enquiry deleted')
  }

  const columns = [
    { header: 'ID', accessorKey: 'id' },
    { header: 'Name', accessorKey: 'name' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Message', accessorKey: 'message' },
    {
      header: 'Actions',
      cell: ({ row }) => (
        <button className="btn btn-sm btn-outline-danger" onClick={() => remove(row.original.id)}>Delete</button>
      ),
    },
  ]

  return (
    <>
      <h4 className="mb-3">Enquiries</h4>
      <DataTable data={rows} columns={columns} />
    </>
  )
}