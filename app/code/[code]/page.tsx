import { cookies } from 'next/headers'

type Params = { params: { code: string } }

async function getLink(code: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/links/${code}`, { cache: 'no-store' })
  if (!res.ok) throw new Error('Not found')
  return res.json()
}

export default async function Page({ params }: Params) {
  const code = params.code
  try {
    const link = await getLink(code)
    return (
      <div>
        <h2 className="text-2xl font-semibold mb-4">Stats: {link.code}</h2>
        <dl className="bg-white p-4 rounded shadow">
          <div className="mb-2"><strong>Target:</strong> <a className="text-indigo-600" href={link.target}>{link.target}</a></div>
          <div className="mb-2"><strong>Clicks:</strong> {link.clicks}</div>
          <div className="mb-2"><strong>Created:</strong> {new Date(link.createdAt).toLocaleString()}</div>
          <div className="mb-2"><strong>Last clicked:</strong> {link.lastClicked ? new Date(link.lastClicked).toLocaleString() : '-'}</div>
        </dl>
      </div>
    )
  } catch (e) {
    return <div>Link not found</div>
  }
}
