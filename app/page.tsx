'use client'
import { useEffect, useState } from 'react'
import toast from "react-hot-toast"

export default function Dashboard() {
  const [links, setLinks] = useState([])
  const [loading, setLoading] = useState(true)
  const [target, setTarget] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('/api/links').then(r => r.json()).then(data => {
      setLinks(data)
      setLoading(false)
    })
  }, [])

  async function createLink(e) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/links', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ target, code: code || undefined })
    })
    if (res.status === 201) {
      const created = await res.json()
      setLinks(prev => [created, ...prev])
      setTarget('')
      setCode('')
      toast.success("Link created!")
    } else {
      const err = await res.json()
      setError(err?.message || 'Error')
      toast.error(err?.message || "Error creating link")
    }
  }

  async function deleteLink(c) {
    const res = await fetch('/api/links/' + c, { method: 'DELETE' })
    if (res.ok) {
      setLinks(prev => prev.filter(l => l.code !== c))
      toast.success("Link deleted")
    } else {
      toast.error("Delete failed")
    }
  }

  const filtered = links.filter(l =>
    l.code.toLowerCase().includes(search.toLowerCase()) ||
    l.target.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>

      <input
        placeholder="Search by code or URL…"
        className="p-2 border rounded w-full mb-4"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <form onSubmit={createLink} className="mb-6 space-y-2 bg-white p-4 rounded shadow">
        <div>
          <label className="block text-sm font-medium">Target URL</label>
          <input
            value={target}
            onChange={e => setTarget(e.target.value)}
            className="w-full p-2 border rounded"
            placeholder="https://example.com"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Custom Code (optional)</label>
          <input
            value={code}
            onChange={e => setCode(e.target.value)}
            className="w-64 p-2 border rounded"
            placeholder="6-8 characters"
          />
        </div>

        {error && <div className="text-red-600 text-sm">{error}</div>}

        <button className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
          Create
        </button>
      </form>

      <div className="bg-white shadow rounded overflow-hidden">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-2 text-left">Code</th>
              <th className="p-2 text-left">Target</th>
              <th className="p-2 text-left">Clicks</th>
              <th className="p-2 text-left">Last clicked</th>
              <th className="p-2 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="p-4 text-center">
                <div className="animate-spin h-6 w-6 border-4 border-indigo-600 border-t-transparent rounded-full mx-auto"></div>
              </td></tr>
            ) : filtered.length === 0 ? (
              <tr><td colSpan={5} className="p-4 text-center">No links found.</td></tr>
            ) : filtered.map(l => (
              <tr key={l.code} className="border-t">
                <td className="p-2">
                  <a className="text-indigo-600 hover:underline" href={`/${l.code}`} target="_blank">
                    {l.code}
                  </a>
                </td>
                <td className="p-2 max-w-xs truncate" title={l.target}>{l.target}</td>
                <td className="p-2">{l.clicks}</td>
                <td className="p-2">{l.lastClicked ? new Date(l.lastClicked).toLocaleString() : '-'}</td>
                <td className="p-2 space-x-2">
                  <button
                    className="text-sm text-blue-600 underline"
                    onClick={() => navigator.clipboard.writeText(`${window.location.origin}/${l.code}`)}
                  >
                    Copy
                  </button>
                  <a className="text-sm text-indigo-600 underline" href={`/code/${l.code}`}>Stats</a>
                  <button className="text-sm text-red-600 underline" onClick={() => deleteLink(l.code)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
